# Temporary Classroom Support USB — Concept Plan

## Purpose

Create a teacher-operated USB support kit for older, generic school Windows PCs. The goal is to reduce setup and troubleshooting friction when a computer cannot reach the classroom touchscreen server or needs direct technical support.

The kit is for short, authorised support sessions. It is **not** a general device-management fleet, a hidden persistence mechanism, or a way to bypass school IT controls.

## Desired experience

1. A teacher or authorised technician inserts the USB into a classroom PC.
2. They deliberately open one clearly named launcher, such as `START-CLASSROOM-SUPPORT`.
3. The launcher explains what will happen and identifies the support computer, **Somnambulist**.
4. It checks the PC and network, then presents a simple status result.
5. If authorised support is needed, the PC permits a limited, temporary support connection from Somnambulist only.
6. The technician resolves the issue, collects an optional log, and runs `END-CLASSROOM-SUPPORT` to revoke the temporary access.

Windows normally blocks USB autorun by design. The supported interaction is therefore a highly visible, one-click **AutoPlay-friendly launcher**, not silent execution upon insertion.

## Conceptual architecture

```text
Classroom PC
  └─ Teacher-approved support launcher from USB
       ├─ Health checks and local support log
       └─ Time-limited support access
              └─ only Somnambulist's SSH key / approved network address

Somnambulist
  └─ SSH-based administration and diagnostics
       ├─ status collection
       ├─ browser / touchscreen troubleshooting
       └─ explicit repair actions
```

The support channel is intended to feel like SSH: predictable machine identity, secure command-line access, clear logs, and repeatable checks. It does not imply a full GUI-control system.

## What the kit would contain

| Item | Role |
|---|---|
| `START-CLASSROOM-SUPPORT` | Visible consent screen and session start point. |
| `PC-HEALTH` | Reports computer name, Windows version, IP address, network gateway, browser version, and touchscreen-server reachability. |
| `SUPPORT-STATUS` | Shows whether a temporary support session is active and when it expires. |
| `END-CLASSROOM-SUPPORT` | Removes temporary access and closes the session. |
| `COLLECT-LOG` | Saves a minimal troubleshooting report to the USB for later review. |
| `README` | Plain-language instructions for teachers and IT. |

The kit should be labelled as school support media, versioned, and stored securely when not in use.

## Access boundaries

- Support access is limited to **Somnambulist**; it is not added to a broader device fleet.
- Only an approved public key or equivalent credential is accepted; no shared password is used.
- Network access is limited to the classroom LAN and the support computer's approved address range.
- Temporary access has a visible start and end state, plus a reasonable expiry.
- A local log records the computer name, date/time, technician identity if available, checks performed, and session end.
- No internet-facing port forwarding, third-party relay, hidden background task, or persistent auto-start is used.
- The process requires the school’s administrator approval and any required local admin credentials.

## Health checks

The diagnostic phase should answer the questions that matter most in class:

1. What computer is this? (name, Windows version, logged-in user)
2. Is it connected to the expected classroom network? (IP, gateway, DNS)
3. Can it reach the touchscreen server health page?
4. Can its browser open the touchscreen URL over ordinary HTTP?
5. Is a proxy, VPN, firewall policy, or outdated browser likely to be the obstacle?
6. What is the smallest next action: reconnect Wi-Fi, change browser, contact IT about network isolation, or start a temporary support session?

## Rollout approach

1. Pilot on one Windows 10 PC with school IT approval.
2. Confirm the health report and temporary-access lifecycle work as expected.
3. Confirm that only Somnambulist can connect and that access is removed cleanly.
4. Test the same workflow on a second PC with a different network condition.
5. Prepare a short staff instruction card before using it during lessons.
6. Treat Windows 7 computers as diagnostic-only until IT confirms a supported management path; do not rely on unsupported operating systems for persistent remote administration.

## Relationship to the touchscreen project

The kit's first diagnostic target is the touchscreen server:

```text
http://10.80.20.51:8899/healthz
```

When that page responds with `touchscreen server ready`, the PC-to-server network path is working. Any remaining issue is likely local browser compatibility or the application itself.

The server address may change with the school network. The final kit should either make the address easy to update in one configuration file or discover it through an approved local mechanism.

## Explicit non-goals

- Silent USB execution or bypassing Windows security features.
- Installing software without administrator or school approval.
- Capturing passwords, keystrokes, files, or screen content without the user’s knowledge.
- Controlling PCs outside the classroom support context.
- Exposing SSH or any other administrative service to the public internet.

