// Sing & Watch: local video sing-along with categorized pages for 28 songs.

const VIDEO_CATEGORIES = {
  move: { label: '🕺 Move & Dance', emoji: '🕺' },
  nursery: { label: '📖 Nursery Rhymes', emoji: '📖' },
  counting: { label: '🔢 Counting & ABCs', emoji: '🔢' },
  action: { label: '👏 Action & Play', emoji: '👏' },
  calm: { label: '🌙 Calm & Bedtime', emoji: '🌙' }
};

const VIDEO_SONGS = {
  // --- Move & Dance ---
  hokey: {
    title: 'Hokey Pokey', channel: 'The Learning Station',
    id: 'iZinb6rVozc', emoji: '🤠', category: 'move'
  },
  shake: {
    title: 'Shake Your Sillies Out', channel: 'The Learning Station',
    id: 'NwT5oX_mqS0', emoji: '🌟', category: 'move'
  },
  hotpotato: {
    title: 'Hot Potato', channel: 'The Wiggles',
    id: 'GvHgU5k47ig', emoji: '🥔', category: 'move'
  },
  babyshark: {
    title: 'Baby Shark Dance', channel: 'The Learning Station',
    id: 'FyamCXEqa5g', emoji: '🦈', category: 'move'
  },
  ringrosie: {
    title: 'Ring Around the Rosie', channel: 'The Kiboomers',
    id: 'xMeNgpDqm38', emoji: '🌸', category: 'move'
  },
  teapot: {
    title: "I'm a Little Teapot", channel: 'Doggyland',
    id: 'Ef6wI4cXHTk', emoji: '🫖', category: 'move'
  },

  // --- Nursery Rhymes ---
  itsybitsy: {
    title: 'Itsy Bitsy Spider', channel: 'Twinkle Little Songs',
    id: 'w_lCi8U49mY', emoji: '🕷️', category: 'nursery'
  },
  bingo: {
    title: 'BINGO', channel: 'Super Simple Songs',
    id: '9mmF8zOlh_g', emoji: '🐶', category: 'nursery'
  },
  humpty: {
    title: 'Humpty Dumpty', channel: 'Super Simple Songs',
    id: 'nrv495corBc', emoji: '🥚', category: 'nursery'
  },
  baasheep: {
    title: 'Baa Baa Black Sheep', channel: 'CoComelon',
    id: 'MR5XSOdjKMA', emoji: '🐑', category: 'nursery'
  },
  jackjill: {
    title: 'Jack & Jill', channel: 'Super Simple Songs',
    id: 'EFj0K38sPmA', emoji: '🪣', category: 'nursery'
  },
  patcake: {
    title: 'Pat-a-Cake', channel: 'CoComelon',
    id: 'yQhg82lrkxo', emoji: '🎂', category: 'nursery'
  },
  heydiddle: {
    title: 'Hey Diddle Diddle', channel: 'CoComelon',
    id: 'E437dFS63xg', emoji: '🎻', category: 'nursery'
  },

  // --- Counting & ABCs ---
  abc: {
    title: 'The ABC Song', channel: 'The Learning Station',
    id: 'g5SIAfvrrV0', emoji: '🔤', category: 'counting'
  },
  monkeys: {
    title: 'Five Little Monkeys', channel: 'Super Simple Songs',
    id: 'ZhODBFQ2-bQ', emoji: '🐒', category: 'counting'
  },
  teninbed: {
    title: 'Ten in the Bed', channel: 'Super Simple Songs',
    id: 'TdDypyS_5zE', emoji: '🛏️', category: 'counting'
  },
  onefinger: {
    title: 'One Little Finger', channel: 'Super Simple Songs',
    id: 'eBVqcTEC3zQ', emoji: '☝️', category: 'counting'
  },
  thisoldman: {
    title: 'This Old Man', channel: 'Mother Goose Club',
    id: 'KqugjUzgpFY', emoji: '👴', category: 'counting'
  },
  hickory: {
    title: 'Hickory Dickory Dock', channel: 'Super Simple Songs',
    id: 'HGgsklW-mtg', emoji: '🐭', category: 'counting'
  },
  openshut: {
    title: 'Open Shut Them', channel: 'Super Simple Songs',
    id: 'RNUZBHlRH4Y', emoji: '✋', category: 'counting'
  },

  // --- Action & Play ---
  farmerdell: {
    title: 'The Farmer in the Dell', channel: 'Super Simple Songs',
    id: 'E-krsNziXEw', emoji: '🚜', category: 'action'
  },
  popweasel: {
    title: 'Pop Goes the Weasel', channel: 'Mother Goose Club',
    id: 'jHNJU4NNn0I', emoji: '🎉', category: 'action'
  },
  muffman: {
    title: 'The Muffin Man', channel: 'Super Simple Songs',
    id: 'fXFg5QsTcLQ', emoji: '🧁', category: 'action'
  },
  misspolly: {
    title: 'Miss Polly Had a Dolly', channel: 'MGC Playhouse',
    id: 'sIlE8-Vu4_Y', emoji: '🎀', category: 'action'
  },
  kittens: {
    title: 'Three Little Kittens', channel: 'Super Simple Songs',
    id: 'bebLde5kcqo', emoji: '🐱', category: 'action'
  },

  // --- Calm & Bedtime ---
  rainrain: {
    title: 'Rain Rain Go Away', channel: 'CoComelon',
    id: 'SrDTSB5bVS4', emoji: '🌧️', category: 'calm'
  },
  rockabye: {
    title: 'Rock-a-Bye Baby', channel: 'Turtle Interactive',
    id: 'xRWhZBskkDs', emoji: '😴', category: 'calm'
  },
  hushbaby: {
    title: 'Hush Little Baby', channel: 'Super Simple Songs',
    id: 'f_raDpgx_3M', emoji: '🤫', category: 'calm'
  }
};

let videoBandCategory = 'move';
let videoBandCurrent = null;

function initVideoBand() { renderVideoBand(); }

function renderVideoBand() {
  renderVideoBandCategories();
  renderVideoBandSongs();
  renderVideoBandPlayer();
}

function renderVideoBandCategories() {
  const strip = document.getElementById('video-cat-strip');
  if (!strip) return;
  strip.innerHTML = Object.entries(VIDEO_CATEGORIES).map(([key, meta]) =>
    `<button class="video-cat-btn ${key === videoBandCategory ? 'active' : ''}"
       onclick="selectVideoCategory('${key}')">${meta.label}</button>`
  ).join('');
}

function renderVideoBandSongs() {
  const grid = document.getElementById('video-song-grid');
  if (!grid) return;
  const songs = Object.entries(VIDEO_SONGS).filter(([_, s]) => s.category === videoBandCategory);
  grid.innerHTML = songs.map(([key, song]) =>
    `<button class="video-song-card ${key === (videoBandCurrent && Object.entries(VIDEO_SONGS).find(([k,v]) => v === videoBandCurrent)?.[0]) ? 'active' : ''}"
       onclick="selectVideoBandSong('${key}')">
      <span class="video-song-emoji">${song.emoji}</span>
      <span class="video-song-title">${song.title}</span>
      <span class="video-song-chan">${song.channel}</span>
    </button>`
  ).join('');
}

function renderVideoBandPlayer() {
  const video = document.getElementById('video-band-video');
  const embed = document.getElementById('video-band-youtube');
  const title = document.getElementById('video-band-title');
  const source = document.getElementById('video-band-source');
  const placeholder = document.getElementById('video-band-placeholder');
  const player = document.getElementById('video-band-player');
  const fallback = document.getElementById('video-band-fallback');

  if (videoBandCurrent) {
    const song = videoBandCurrent;
    const hosted = window.isGitHubPages;
    if (title) title.textContent = `${song.emoji} ${song.title}`;
    if (source) source.textContent = song.channel;
    if (video) {
      video.hidden = hosted;
      if (hosted) { video.pause(); video.removeAttribute('src'); video.load(); }
      else { video.src = `assets/videos/${song.id}-local.mp4`; video.load(); video.play().catch(() => {}); }
    }
    if (embed) {
      embed.hidden = !hosted;
      if (hosted) embed.src = `https://www.youtube-nocookie.com/embed/${song.id}?autoplay=1&rel=0`;
      else embed.removeAttribute('src');
    }
    if (placeholder) placeholder.hidden = true;
    if (player) player.hidden = false;
    if (fallback) fallback.hidden = false;
  } else {
    if (title) title.textContent = '🎬 Sing & Watch';
    if (source) source.textContent = 'Pick a song below';
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); video.hidden = true; }
    if (embed) { embed.removeAttribute('src'); embed.hidden = true; }
    if (placeholder) placeholder.hidden = false;
    if (player) player.hidden = true;
    if (fallback) fallback.hidden = true;
  }
}

function selectVideoCategory(cat) {
  if (!VIDEO_CATEGORIES[cat]) return;
  videoBandCategory = cat;
  renderVideoBandCategories();
  renderVideoBandSongs();
  if (window.sfx) window.sfx.playTick();
}

function selectVideoBandSong(key) {
  const song = VIDEO_SONGS[key];
  if (!song) return;
  videoBandCurrent = song;
  videoBandCategory = song.category;
  renderVideoBandCategories();
  renderVideoBandSongs();
  renderVideoBandPlayer();
  if (window.sfx) window.sfx.playChime();
}

function stopVideoBand() {
  videoBandCurrent = null;
  renderVideoBandPlayer();
  renderVideoBandSongs();
}

window.initVideoBand = initVideoBand;
window.selectVideoCategory = selectVideoCategory;
window.selectVideoBandSong = selectVideoBandSong;
window.stopVideoBand = stopVideoBand;

const previousVBOnload = window.onload;
window.onload = () => {
  if (typeof previousVBOnload === 'function') previousVBOnload();
  initVideoBand();
};
