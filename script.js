const surpriseBtn = document.getElementById('surprise-btn');
const closeBtn = document.getElementById('close-btn');
const popup = document.getElementById('popup');
const heartsLayer = document.getElementById('hearts-layer');
const musicBtn = document.getElementById('music-btn');

let musicCtx = null;
let musicInterval = null;
let musicPlaying = false;

surpriseBtn.addEventListener('click', () => {
  showHearts();
  openPopup();
});
closeBtn.addEventListener('click', closePopup);

musicBtn.addEventListener('click', () => {
  if (musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});

function showHearts() {
  heartsLayer.innerHTML = '';
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';
    heart.style.left = `${10 + Math.random() * 80}%`;
    heart.style.animationDelay = `${(Math.random() * 0.8).toFixed(2)}s`;
    heartsLayer.appendChild(heart);
    setTimeout(() => {
      heart.remove();
    }, 3200);
  }
}

function openPopup() {
  popup.classList.add('show');
  setTimeout(() => {
    popup.classList.remove('show');
  }, 5200);
}

function closePopup() {
  popup.classList.remove('show');
}

function startMusic() {
  if (!musicCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    musicCtx = new AudioContext();
  }
  if (musicCtx.state === 'suspended') {
    musicCtx.resume();
  }

  const notes = [392, 440, 494, 523, 587, 659, 698, 784];
  let index = 0;

  musicInterval = setInterval(() => {
    playNote(notes[index % notes.length], 0.32);
    index += 1;
  }, 360);

  musicPlaying = true;
  musicBtn.textContent = '关闭背景音乐';
}

function stopMusic() {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  if (musicCtx) {
    musicCtx.close();
    musicCtx = null;
  }
  musicPlaying = false;
  musicBtn.textContent = '开启背景音乐';
}

function playNote(frequency, duration) {
  if (!musicCtx) {
    return;
  }
  const oscillator = musicCtx.createOscillator();
  const gainNode = musicCtx.createGain();
  oscillator.type = 'triangle';
  oscillator.frequency.value = frequency;
  gainNode.gain.value = 0.06;
  oscillator.connect(gainNode);
  gainNode.connect(musicCtx.destination);

  const now = musicCtx.currentTime;
  oscillator.start(now);
  gainNode.gain.setValueAtTime(0.06, now);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.stop(now + duration + 0.02);
}
