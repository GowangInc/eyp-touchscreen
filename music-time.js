// Whole-class sing-along: familiar public-domain songs with a simple melody and beat guide.
const SING_NOTES = { C4:261.63, D4:293.66, E4:329.63, F4:349.23, G4:392.00, A4:440.00, B4:493.88, C5:523.25, D5:587.33, E5:659.25, F5:698.46, G5:783.99, A5:880.00 };
const SING_SONGS = {
  twinkle: {
    title: 'Twinkle, Twinkle, Little Star', prompt: 'Choose this song, press START SONG, then sing with Star!', actor: '⭐', character: 'STAR', scene: 'twinkle', youtubeId: 'yCjJyiqpAuU',
    lyrics: ['Twinkle, twinkle, little star,', 'How I wonder what you are.', 'Up above the world so high,', 'Like a diamond in the sky.'],
    melody: ['C4','C4','G4','G4','A4','A4','G4',null,'F4','F4','E4','E4','D4','D4','C4',null,'G4','G4','F4','F4','E4','E4','D4',null,'G4','G4','F4','F4','E4','E4','D4'],
    lineAt: [0,8,16,24]
  },
  row: {
    title: 'Row, Row, Row Your Boat', prompt: 'Choose this song, press START SONG, then row and sing with Boat!', actor: '🚣‍♀️ 🚣‍♂️', character: 'BOAT CREW', scene: 'row', youtubeId: 'Q49deJyiiLk',
    lyrics: ['Row, row, row your boat,', 'Gently down the stream.', 'Merrily, merrily, merrily, merrily,', 'Life is but a dream.'],
    melody: ['C4','C4','C4','D4','E4',null,'E4','D4','E4','F4','G4',null,'C5','C5','C5','G4','G4','G4','E4','E4','E4','C4','C4','C4','G4','F4','E4','D4','C4'],
    lineAt: [0,6,12,24]
  },
  mary: {
    title: 'Mary Had a Little Lamb', prompt: 'Choose this song, press START SONG, then sing with Lamb!', actor: '👧 🐑', character: 'MARY & LAMB', scene: 'mary', youtubeId: 'YE7PiTwhTQk',
    lyrics: ['Mary had a little lamb,', 'Little lamb, little lamb,', 'Mary had a little lamb,', 'Its fleece was white as snow.'],
    melody: ['E4','D4','C4','D4','E4','E4','E4',null,'D4','D4','D4',null,'E4','G4','G4',null,'E4','D4','C4','D4','E4','E4','E4','E4','D4','D4','E4','D4','C4'],
    lineAt: [0,8,12,16]
  },
  happy: {
    title: 'If You’re Happy and You Know It', prompt: 'Press START SONG, clap, stomp, and sing along!', actor: '👏 😄', character: 'HAPPY FRIENDS', scene: 'happy', youtubeId: 'M6LoRZsHMSs',
    lyrics: ['If you’re happy and you know it, clap your hands!', 'If you’re happy and you know it, clap your hands!', 'If you’re happy and you know it, then your face will surely show it.', 'If you’re happy and you know it, clap your hands!'],
    melody: ['C4','C4','D4','E4','E4','D4','E4','F4','G4',null,'C4','C4','D4','E4','E4','D4','E4','F4','G4',null,'G4','A4','G4','F4','E4','D4','C4','D4','E4','F4','G4',null,'C4','C4','D4','E4','E4','D4','E4','F4','G4'], lineAt: [0,10,20,32]
  },
  bus: {
    title: 'The Wheels on the Bus', prompt: 'Press START SONG and do the actions with Bus!', actor: '🚌 👋', character: 'THE BUS CREW', scene: 'bus', youtubeId: 'yWirdnSDsV4',
    lyrics: ['The wheels on the bus go round and round,', 'Round and round, round and round.', 'The wheels on the bus go round and round,', 'All through the town.'],
    melody: ['C4','F4','F4','F4','F4','A4','C5','A4','F4',null,'C5','A4','F4',null,'C5','A4','F4',null,'C4','F4','F4','F4','F4','A4','C5','A4','F4',null,'G4','E4','C4'], lineAt: [0,10,14,18]
  },
  farm: {
    title: 'Old MacDonald Had a Farm', prompt: 'Press START SONG and sing the animal sounds with Farmer!', actor: '👩‍🌾 🐮', character: 'FARMER & FRIENDS', scene: 'farm', youtubeId: '_6HzoUcx3eo',
    lyrics: ['Old MacDonald had a farm, E-I-E-I-O.', 'And on that farm he had a cow, E-I-E-I-O.', 'With a moo moo here and a moo moo there,', 'Old MacDonald had a farm, E-I-E-I-O.'],
    melody: ['C4','C4','C4','G4','A4','A4','G4',null,'E4','E4','D4','D4','C4',null,'G4','G4','F4','F4','E4','E4','D4',null,'C4','C4','C4','G4','A4','A4','G4',null,'E4','E4','D4','D4','C4'], lineAt: [0,8,14,22]
  },
  ducks: {
    title: 'Five Little Ducks', prompt: 'Press START SONG and count the ducks together!', actor: '🦆 🦆 🦆', character: 'FIVE LITTLE DUCKS', scene: 'ducks', youtubeId: 'pZw9veQ76fo',
    lyrics: ['Five little ducks went out one day,', 'Over the hills and far away.', 'Mama duck said, “Quack, quack, quack, quack,”', 'But only four little ducks came back.'],
    melody: ['G4','G4','G4','A4','B4','B4','A4',null,'G4','G4','A4','B4','C5','B4','A4',null,'D5','D5','D5','B4','B4','A4','G4',null,'G4','A4','B4','A4','G4','F4','E4','D4','C4'], lineAt: [0,8,16,24]
  },
  body: {
    title: 'Head, Shoulders, Knees and Toes', prompt: 'Press START SONG and touch each body part as you sing!', actor: '🧍 🎵', character: 'MOVE-ALONG FRIEND', scene: 'body', youtubeId: 'RuqvGiZi0qg',
    lyrics: ['Head, shoulders, knees and toes, knees and toes.', 'Head, shoulders, knees and toes, knees and toes.', 'And eyes and ears and mouth and nose.', 'Head, shoulders, knees and toes, knees and toes.'],
    melody: ['C4','C4','C4','C4','D4','E4','E4','D4','E4','F4','G4',null,'C4','C4','C4','C4','D4','E4','E4','D4','E4','F4','G4',null,'G4','G4','F4','F4','E4','E4','D4','D4','C4',null,'C4','C4','C4','C4','D4','E4','E4','D4','E4','F4','G4'], lineAt: [0,12,24,34]
  }
};
let singSongKey = 'twinkle';
let singTempo = 100;
let singPlaying = false;
let singTimeouts = [];
let singVocalMode = false;

function initMusicTime() { renderSingAlong(); }
function renderSingAlong() {
  const song = SING_SONGS[singSongKey];
  const title = document.getElementById('sing-song-title'); const prompt = document.getElementById('sing-prompt'); const lyrics = document.getElementById('sing-lyrics');
  if (!title || !prompt || !lyrics) return;
  title.textContent = song.title; prompt.textContent = song.prompt;
  const stage = document.querySelector('.sing-stage');
  if (stage) stage.dataset.scene = song.scene;
  const character = document.getElementById('sing-character');
  if (character) character.innerHTML = `<span class="sing-character-art">${song.actor}</span><span class="sing-character-label">SING WITH ${song.character}</span>`;
  lyrics.innerHTML = song.lyrics.map((line, i) => `<div class="sing-line${i === 0 ? ' current' : ''}" data-line="${i}">${line}</div>`).join('');
  document.getElementById('sing-tempo-label').textContent = `♩ ${singTempo}`;
  document.getElementById('sing-beats').innerHTML = '<span class="sing-beat active"></span><span class="sing-beat"></span><span class="sing-beat"></span><span class="sing-beat"></span>';
  const play = document.getElementById('sing-play-button'); if (play) play.textContent = '▶ START SONG';
}
function selectSingSong(key) { stopSingAlong(); stopSingVocalVideo(); singSongKey = key; renderSingAlong(); if (window.sfx) window.sfx.playChime(); }
function cycleSingTempo() { singTempo = singTempo === 80 ? 100 : singTempo === 100 ? 120 : 80; renderSingAlong(); if (window.sfx) window.sfx.playTick(); }
function setSingStep(index) {
  const song = SING_SONGS[singSongKey]; const line = song.lineAt.reduce((last, start, i) => index >= start ? i : last, 0);
  document.querySelectorAll('.sing-line').forEach((el, i) => el.classList.toggle('current', i === line));
  document.querySelectorAll('.sing-beat').forEach((el, i) => el.classList.toggle('active', i === index % 4));
}
function toggleSingAlong() { if (singPlaying) stopSingAlong(); else startSingAlong(); }
function startSingAlong() {
  const song = SING_SONGS[singSongKey]; const beatMs = 60000 / singTempo; singPlaying = true;
  const melody = song.melody;
  const lineAt = song.lineAt;
  const play = document.getElementById('sing-play-button'); if (play) play.textContent = '■ STOP SONG';
  document.getElementById('sing-character')?.classList.add('singing');
  melody.forEach((note, i) => { singTimeouts.push(setTimeout(() => {
    if (!singPlaying) return; setSingStepWithMap(i, lineAt);
    if (note && window.sfx) window.sfx.playTone(SING_NOTES[note], Math.min(.42, beatMs / 1200));
    else if (!note && window.sfx) window.sfx.playTick();
  }, i * beatMs)); });
  singTimeouts.push(setTimeout(() => { if (singPlaying) { stopSingAlong(); if (window.sfx) window.sfx.playCelebration(); } }, melody.length * beatMs + 150));
}
function setSingStepWithMap(index, lineAt) {
  const line = lineAt.reduce((last, start, i) => index >= start ? i : last, 0);
  document.querySelectorAll('.sing-line').forEach((el, i) => el.classList.toggle('current', i === line));
  document.querySelectorAll('.sing-beat').forEach((el, i) => el.classList.toggle('active', i === index % 4));
}
function stopSingAlong() {
  singTimeouts.forEach(clearTimeout); singTimeouts = []; singPlaying = false;
  const play = document.getElementById('sing-play-button'); if (play) play.textContent = '▶ START SONG';
  document.getElementById('sing-character')?.classList.remove('singing');
  document.querySelectorAll('.sing-line').forEach((el, i) => el.classList.toggle('current', i === 0));
  document.querySelectorAll('.sing-beat').forEach((el, i) => el.classList.toggle('active', i === 0));
}
function showSingGuide() {
  stopSingVocalVideo();
  singVocalMode = false;
  const stage = document.querySelector('.sing-stage');
  if (stage) stage.classList.remove('vocal-mode');
  renderSingAlong();
}
function playSingVocalVideo() {
  stopSingAlong();
  singVocalMode = true;
  const song = SING_SONGS[singSongKey];
  const stage = document.querySelector('.sing-stage');
  const video = document.getElementById('sing-vocal-video');
  const embed = document.getElementById('sing-youtube-video');
  const wrap = document.getElementById('sing-video-wrap');
  if (!video || !embed || !wrap) return;
  const hosted = window.isGitHubPages;
  if (stage) stage.classList.add('vocal-mode');
  document.getElementById('sing-prompt').textContent = `Sing along with ${hosted ? 'the video' : 'the local vocal video'} — ${song.title}!`;
  video.hidden = hosted;
  embed.hidden = !hosted;
  wrap.hidden = false;
  if (hosted) {
    video.pause();
    video.removeAttribute('src');
    video.load();
    embed.src = `https://www.youtube-nocookie.com/embed/${song.youtubeId}?autoplay=1&rel=0`;
  } else {
    embed.removeAttribute('src');
    video.src = `assets/videos/${singSongKey}-vocal.mp4`;
    video.load();
    video.play().catch(() => {});
  }
}
function stopSingVocalVideo() {
  const video = document.getElementById('sing-vocal-video');
  const embed = document.getElementById('sing-youtube-video');
  const wrap = document.getElementById('sing-video-wrap');
  if (video) { video.pause(); video.currentTime = 0; video.hidden = true; }
  if (embed) { embed.removeAttribute('src'); embed.hidden = true; }
  if (wrap) wrap.hidden = true;
  singVocalMode = false;
  const stage = document.querySelector('.sing-stage');
  if (stage) stage.classList.remove('vocal-mode');
}
function stopAllSingMedia() { stopSingAlong(); stopSingVocalVideo(); renderSingAlong(); }
function singInstrument(key) {
  if (window.sfx) { window.sfx.init(); window.sfx.playInstrument(key); }
  const button = document.querySelector(`.sing-instrument.${key}`); if (!button) return;
  button.classList.add('playing'); setTimeout(() => button.classList.remove('playing'), 180);
}
window.initMusicTime = initMusicTime; window.selectSingSong = selectSingSong; window.cycleSingTempo = cycleSingTempo; window.toggleSingAlong = toggleSingAlong; window.stopSingAlong = stopSingAlong; window.showSingGuide = showSingGuide; window.playSingVocalVideo = playSingVocalVideo; window.stopSingVocalVideo = stopSingVocalVideo; window.stopAllSingMedia = stopAllSingMedia; window.singInstrument = singInstrument;
const previousMusicTimeOnload = window.onload;
window.onload = () => { if (typeof previousMusicTimeOnload === 'function') previousMusicTimeOnload(); initMusicTime(); };
