from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import socket
import subprocess

ROOT = Path(__file__).resolve().parent
PORT = int(os.environ.get("TOUCHSCREEN_PORT", "8899"))


class TouchscreenHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript",
        ".css": "text/css",
        ".wav": "audio/wav",
        ".oga": "audio/ogg",
        ".png": "image/png",
        ".mp4": "video/mp4",
        ".webm": "video/webm",
        ".ttf": "font/ttf",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def do_GET(self):
        if self.path.rstrip("/") == "/healthz":
            body = b"touchscreen server ready\n"
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()


class ClassroomHTTPServer(ThreadingHTTPServer):
    # A room full of browsers can open many media and asset connections at once.
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128


def lan_addresses():
    """Return usable IPv4 addresses to display when the server starts."""
    addresses = set()
    # macOS exposes the classroom Wi-Fi address through ipconfig. Prefer it so
    # virtual adapters (VPNs, Docker, etc.) are never shown to students.
    for interface in ("en0", "en1"):
        try:
            result = subprocess.run(
                ["ipconfig", "getifaddr", interface],
                capture_output=True,
                text=True,
                check=False,
            )
            address = result.stdout.strip()
            if address:
                addresses.add(address)
        except OSError:
            pass

    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            address = info[4][0]
            if address.startswith(("10.", "192.168.")) or address.startswith(tuple(f"172.{part}." for part in range(16, 32))):
                addresses.add(address)
    except socket.gaierror:
        pass
    return sorted(addresses)

def main():
    handler = partial(TouchscreenHandler, directory=str(ROOT))
    server = ClassroomHTTPServer(("0.0.0.0", PORT), handler)
    server.socket.setsockopt(socket.SOL_SOCKET, socket.SO_KEEPALIVE, 1)
    print(f"Serving touchscreen app from {ROOT}")
    print(f"This Mac:      http://127.0.0.1:{PORT}/")
    for address in lan_addresses():
        print(f"Classroom PCs: http://{address}:{PORT}/")
    print(f"Health check:  http://<server-ip>:{PORT}/healthz")
    try:
        server.serve_forever(poll_interval=0.25)
    except KeyboardInterrupt:
        print("\nStopping touchscreen server.")
    finally:
        server.server_close()

if __name__ == "__main__":
    main()
