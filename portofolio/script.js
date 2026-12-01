// === MENU GARIS TIGA (HAMBURGER MENU) ===
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinksContainer = document.getElementById('navLinks');

function closeMobileMenu() {
  if (!navLinksContainer || !hamburgerBtn) return;
  navLinksContainer.classList.remove('open');
  hamburgerBtn.classList.remove('active-menu');
  hamburgerBtn.textContent = '☰';
  hamburgerBtn.setAttribute('aria-expanded', 'false');
}

if (hamburgerBtn && navLinksContainer) {
  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinksContainer.classList.toggle('open');
    hamburgerBtn.classList.toggle('active-menu', isOpen);
    hamburgerBtn.textContent = isOpen ? '✕' : '☰';
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#mainNav')) {
      closeMobileMenu();
    }
  });
}

// === HELPER KUNCI SCROLL SAAT MODAL TERBUKA ===
function setModalState(modalEl, isOpen) {
  if (!modalEl) return;
  modalEl.style.display = isOpen ? 'flex' : 'none';
  modalEl.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

// === TOGGLE MODE TERANG / GELAP ===
const lampButton = document.getElementById('lampToggle');
if (lampButton) {
  lampButton.addEventListener('click', () => {
    document.body.classList.toggle('light');
    lampButton.textContent = document.body.classList.contains('light') ? '🌙' : '💡';
  });
}

// === SCROLL PROGRESS BAR ===
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = percent + '%';
}, { passive: true });

// === CYBER SCRAMBLE TEXT EFFECT ===
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/[]{}#$@%';
function scrambleText(el) {
  if (!el) return;
  if (!el.dataset.originalText) {
    el.dataset.originalText = el.textContent;
  }
  const original = el.dataset.originalText;
  if (el._scrambleTimer) clearInterval(el._scrambleTimer);

  let iteration = 0;
  el._scrambleTimer = setInterval(() => {
    el.textContent = original
      .split('')
      .map((char, idx) => {
        if (char === ' ') return ' ';
        if (idx < iteration) return original[idx];
        return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      })
      .join('');

    iteration += 0.65;
    if (iteration >= original.length) {
      clearInterval(el._scrambleTimer);
      el.textContent = original;
    }
  }, 24);
}

document.querySelectorAll('.scramble-hover').forEach(el => {
  el.dataset.originalText = el.textContent;
  el.addEventListener('mouseenter', () => scrambleText(el));
});

// === TOMBOL MAGNETIK (MAGNETIC UI) ===
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate(${relX * 0.24}px, ${relY * 0.24}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px)';
  });
});

// === TYPING EFFECT DI HERO ===
(function setupTypingEffect() {
  const typingEl = document.getElementById('typingText');
  if (!typingEl) return;

  const roles = [
    'Frontend Web Developer',
    'UI/UX Design Enthusiast',
    'AI & Interactive Web Explorer',
    'Informatics Student • Medan'
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeLoop() {
    const current = roles[roleIdx];
    if (!isDeleting) {
      charIdx++;
      typingEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 65);
    } else {
      charIdx--;
      typingEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeLoop, 350);
        return;
      }
      setTimeout(typeLoop, 35);
    }
  }
  typeLoop();
})();

// === 3D TILT PADA FOTO PROFIL + MUTIARA NAGA MENGORBIT ===
(function setupProfileAndPearl() {
  const avatarBox = document.getElementById('heroAvatarBox');
  const profileImg = document.getElementById('heroProfileImg');
  const pearl = document.getElementById('dragonPearl');
  if (!avatarBox || !profileImg) return;

  avatarBox.addEventListener('mousemove', (e) => {
    const rect = avatarBox.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 18;
    const rotateX = -y * 18;
    profileImg.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px) scale(1.03)`;
  });

  avatarBox.addEventListener('mouseleave', () => {
    profileImg.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
  });

  if (pearl) {
    let orbitAngle = 0;
    function animatePearl() {
      orbitAngle += 0.026;
      const isMobile = window.innerWidth <= 820;
      const rx = isMobile ? 105 : 138;
      const ry = isMobile ? 34 : 44;
      const ox = Math.cos(orbitAngle) * rx;
      const oy = Math.sin(orbitAngle) * ry;
      const scale = 0.72 + ((Math.sin(orbitAngle) + 1) / 2) * 0.45;

      pearl.style.zIndex = Math.sin(orbitAngle) >= 0 ? '4' : '1';
      pearl.style.transform = `translate(${ox}px, ${oy}px) scale(${scale})`;
      requestAnimationFrame(animatePearl);
    }
    animatePearl();
  }
})();

// === SPOTLIGHT GLOW MENGIKUTI KURSOR PADA KARTU ===
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

// === POPUP GLOBAL & MODAL CV ===
const popup = document.getElementById('popup');
const popupImg = document.getElementById('popupImg');
const popupDesc = document.getElementById('popupDesc');
const closePopup = document.getElementById('closePopup');

const openCvModalBtn = document.getElementById('openCvModal');
const cvModal = document.getElementById('cvModal');
const cvModalIframe = document.getElementById('cvModalIframe');
const cvIframe = document.getElementById('cvIframe');
const closeCvModalBtn = document.getElementById('closeCvModal');
const printCvBtn = document.getElementById('printCvBtn');

function openGlobalPopup(src, desc) {
  popupImg.src = src;
  popupDesc.textContent = desc || '';
  setModalState(popup, true);
}

closePopup.addEventListener('click', () => setModalState(popup, false));
popup.addEventListener('click', (e) => {
  if (e.target === popup) setModalState(popup, false);
});

document.querySelectorAll('.about-card img').forEach(img => {
  img.addEventListener('click', () => openGlobalPopup(img.src, img.dataset.desc || img.alt));
});
document.querySelectorAll('.album-item').forEach(item => {
  item.addEventListener('click', () => openGlobalPopup(item.dataset.src, item.dataset.desc));
});

if (openCvModalBtn && cvModal && closeCvModalBtn) {
  openCvModalBtn.addEventListener('click', () => {
    if (cvModalIframe && cvIframe) {
      cvModalIframe.src = cvIframe.getAttribute('src');
    }
    setModalState(cvModal, true);
  });
  closeCvModalBtn.addEventListener('click', () => setModalState(cvModal, false));
  cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) setModalState(cvModal, false);
  });
}
if (printCvBtn) {
  printCvBtn.addEventListener('click', () => window.print());
}

// === REVEAL ON SCROLL & STORY ROW ===
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal-on-scroll').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('visible'));
}

document.querySelectorAll('.story-row').forEach(row => {
  const media = row.querySelector('.story-media');
  const img = media && media.querySelector('img');
  const btnOpen = row.querySelector('.btn-open-photo');
  const btnRead = row.querySelector('.btn-read-more');
  const excerpt = row.querySelector('.excerpt');
  const fullText = excerpt ? excerpt.textContent.trim() : '';

  const onOpen = () => { if (img) openGlobalPopup(img.src, fullText); };
  if (media) media.addEventListener('click', onOpen);
  if (btnOpen) btnOpen.addEventListener('click', onOpen);

  if (btnRead && excerpt) {
    const shortText = fullText.length > 95 ? fullText.slice(0, 95) + '…' : fullText;
    excerpt.dataset.full = fullText;
    excerpt.dataset.short = shortText;
    excerpt.textContent = shortText;

    btnRead.addEventListener('click', () => {
      const isExpanded = excerpt.dataset.expanded === 'true';
      excerpt.textContent = isExpanded ? excerpt.dataset.short : excerpt.dataset.full;
      excerpt.dataset.expanded = String(!isExpanded);
      btnRead.textContent = isExpanded ? 'Baca Selengkapnya' : 'Tutup';
    });
  }
});

// === WEB AUDIO API: SINTESIS SUARA HUJAN & GUNTUR ===
const WeatherAudio = (function initWeatherAudio() {
  let audioCtx = null;
  let rainGain = null;
  let isEnabled = false;
  const soundBtn = document.getElementById('soundToggle');

  function setupAudioGraph() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();

    const sampleRate = audioCtx.sampleRate;
    const bufferSize = sampleRate * 3;
    const buffer = audioCtx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
      b6 = white * 0.115926;
    }

    const rainSource = audioCtx.createBufferSource();
    rainSource.buffer = buffer;
    rainSource.loop = true;

    const rainFilter = audioCtx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = 680;

    rainGain = audioCtx.createGain();
    rainGain.gain.value = 0.0001;

    rainSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(audioCtx.destination);
    rainSource.start();
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      if (!audioCtx) setupAudioGraph();
      if (!audioCtx) return;

      if (audioCtx.state === 'suspended') audioCtx.resume();
      isEnabled = !isEnabled;

      const now = audioCtx.currentTime;
      rainGain.gain.cancelScheduledValues(now);
      rainGain.gain.setTargetAtTime(isEnabled ? 0.28 : 0.0001, now, 0.25);

      soundBtn.textContent = isEnabled ? '🔊' : '🔇';
      soundBtn.classList.toggle('active-audio', isEnabled);
    });
  }

  return {
    playThunder() {
      if (!isEnabled || !audioCtx) return;
      const now = audioCtx.currentTime;
      const duration = 2.1;
      const bufferSize = Math.floor(audioCtx.sampleRate * duration);
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        const env = Math.pow(1 - i / bufferSize, 1.8);
        output[i] = (Math.random() * 2 - 1) * env;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(160, now);
      filter.frequency.exponentialRampToValueAtTime(42, now + duration);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.55, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start(now);
    }
  };
})();

// === ANIMASI BACKGROUND: HUJAN, CIPRATAN AIR, PETIR, BARA API, ANGIN, & NAGA ===
const canvas = document.getElementById("weatherCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const raindrops = [];
const splashes = [];
const ripples = [];
const embers = [];
const fireSparks = [];
const shockwaves = [];
let lightningBolts = [];
let skyDragons = [];
let flashAlpha = 0;

let currentWind = -1.6;
let targetWind = -1.6;

let parallaxX = 0;
let parallaxY = 0;
let targetParallaxX = 0;
let targetParallaxY = 0;
const lottieBg = document.getElementById('lottieBg');

let isPointerDown = false;
let pointerDownTime = 0;
let pointerX = window.innerWidth * 0.5;
let pointerY = window.innerHeight * 0.5;

class Raindrop {
  constructor(randomY = false) {
    this.reset(randomY);
  }
  reset(randomY = false) {
    this.x = Math.random() * (canvas.width + 260) - 130;
    this.y = randomY ? Math.random() * canvas.height : -Math.random() * 120;
    this.length = Math.random() * 16 + 10;
    this.speedY = Math.random() * 6 + 9;
    this.opacity = Math.random() * 0.3 + 0.15;
    this.groundY = canvas.height - (Math.random() * 75 + 10);
  }
  update() {
    this.x += currentWind;
    this.y += this.speedY;
    if (this.y >= this.groundY) {
      createWaterSplash(this.x + parallaxX * 0.3, this.groundY, 3);
      this.reset(false);
    }
  }
  draw(isLight) {
    const px = this.x + parallaxX * 0.3;
    ctx.strokeStyle = isLight
      ? `rgba(71, 85, 105, ${this.opacity})`
      : `rgba(165, 220, 255, ${this.opacity})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(px, this.y);
    ctx.lineTo(px + currentWind * 1.4, this.y + this.length);
    ctx.stroke();
  }
}

class SplashDroplet {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 4.2 + currentWind * 0.25;
    this.vy = -(Math.random() * 3.8 + 1.8);
    this.gravity = 0.22;
    this.radius = Math.random() * 1.6 + 0.8;
    this.alpha = 0.85;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.alpha -= 0.032;
  }
  draw(isLight) {
    ctx.fillStyle = isLight
      ? `rgba(56, 130, 196, ${Math.max(0, this.alpha)})`
      : `rgba(180, 230, 255, ${Math.max(0, this.alpha)})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

class WaterRipple {
  constructor(x, y, maxR = 26) {
    this.x = x;
    this.y = y;
    this.radius = 2;
    this.maxRadius = maxR + Math.random() * 14;
    this.alpha = 0.5;
  }
  update() {
    this.radius += 1.15;
    this.alpha -= 0.02;
  }
  draw(isLight) {
    ctx.strokeStyle = isLight
      ? `rgba(56, 130, 196, ${Math.max(0, this.alpha)})`
      : `rgba(165, 225, 255, ${Math.max(0, this.alpha)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(this.x, this.y, this.radius, this.radius * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function createWaterSplash(x, y, count = 4, rippleSize = 22) {
  if (splashes.length < 180) {
    for (let i = 0; i < count; i++) {
      splashes.push(new SplashDroplet(x, y));
    }
  }
  if (ripples.length < 55) {
    ripples.push(new WaterRipple(x, y, rippleSize));
  }
}

class TabShockwave {
  constructor(x, y, colorType = 'gold') {
    this.x = x;
    this.y = y;
    this.radius = 8;
    this.maxRadius = Math.max(canvas.width, canvas.height) * 0.42;
    this.alpha = 0.55;
    this.colorType = colorType;
  }
  update() {
    this.radius += (this.maxRadius - this.radius) * 0.065 + 3;
    this.alpha -= 0.018;
  }
  draw(isLight) {
    const a = Math.max(0, this.alpha);
    ctx.save();
    ctx.lineWidth = 2;
    if (this.colorType === 'cyan') {
      ctx.strokeStyle = isLight ? `rgba(2, 132, 199, ${a})` : `rgba(56, 189, 248, ${a})`;
    } else {
      ctx.strokeStyle = isLight ? `rgba(217, 119, 6, ${a})` : `rgba(245, 183, 0, ${a})`;
    }
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function spawnShockwave(x, y, colorType = 'gold') {
  if (shockwaves.length < 12) {
    shockwaves.push(new TabShockwave(x, y, colorType));
  }
}

class FloatingEmber {
  constructor(randomY = false) {
    this.reset(randomY);
  }
  reset(randomY = false) {
    this.x = Math.random() * canvas.width;
    this.y = randomY ? Math.random() * canvas.height : canvas.height + Math.random() * 40;
    this.vy = -(Math.random() * 0.85 + 0.35);
    this.swaySpeed = Math.random() * 0.03 + 0.015;
    this.swayPhase = Math.random() * Math.PI * 2;
    this.radius = Math.random() * 1.9 + 0.9;
    this.alpha = Math.random() * 0.55 + 0.25;
  }
  update() {
    this.swayPhase += this.swaySpeed;
    this.x += Math.sin(this.swayPhase) * 0.65 + (currentWind + 1.6) * 0.35;
    this.y += this.vy;
    if (this.x < -30) this.x = canvas.width + 20;
    if (this.x > canvas.width + 30) this.x = -20;
    if (this.y < -20) this.reset(false);
  }
  draw(isLight) {
    ctx.save();
    ctx.shadowBlur = 8;
    ctx.shadowColor = isLight ? "rgba(217, 119, 6, 0.7)" : "rgba(245, 183, 0, 0.85)";
    ctx.fillStyle = isLight
      ? `rgba(217, 119, 6, ${this.alpha})`
      : `rgba(255, 200, 55, ${this.alpha})`;
    ctx.beginPath();
    ctx.arc(this.x + parallaxX * 0.55, this.y + parallaxY * 0.55, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

class FireSpark {
  constructor(x, y, mode = 'burst', baseAngle = 0) {
    this.x = x;
    this.y = y;
    this.mode = mode;

    if (mode === 'breath') {
      const spread = (Math.random() - 0.5) * 0.55;
      const speed = Math.random() * 5.5 + 3.2;
      this.vx = Math.cos(baseAngle + spread) * speed;
      this.vy = Math.sin(baseAngle + spread) * speed;
      this.gravity = -0.02;
      this.drag = 0.96;
      this.radius = Math.random() * 2.8 + 1.2;
      this.alpha = 0.95;
      this.decay = Math.random() * 0.025 + 0.028;
    } else if (mode === 'trail') {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.6 + 0.4;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 0.3;
      this.gravity = 0.03;
      this.drag = 0.97;
      this.radius = Math.random() * 1.5 + 0.6;
      this.alpha = 0.75;
      this.decay = 0.035;
    } else {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5.2 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 1.0;
      this.gravity = 0.11;
      this.drag = 0.97;
      this.radius = Math.random() * 2.3 + 1.0;
      this.alpha = 1;
      this.decay = Math.random() * 0.02 + 0.022;
    }
  }
  update() {
    this.vx *= this.drag;
    this.vy = this.vy * this.drag + this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  }
  draw(isLight) {
    const a = Math.max(0, this.alpha);
    ctx.save();
    ctx.shadowBlur = 10;
    if (this.mode === 'electric') {
      ctx.shadowColor = "rgba(56, 189, 248, 0.95)";
      ctx.fillStyle = isLight ? `rgba(2, 132, 199, ${a})` : `rgba(125, 211, 252, ${a})`;
    } else {
      ctx.shadowColor = isLight ? "rgba(217, 119, 6, 0.85)" : "rgba(255, 195, 45, 0.95)";
      ctx.fillStyle = isLight ? `rgba(217, 119, 6, ${a})` : `rgba(255, 215, 90, ${a})`;
    }
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function createFireBurst(x, y, count = 22, mode = 'burst') {
  if (fireSparks.length < 260) {
    for (let i = 0; i < count; i++) {
      fireSparks.push(new FireSpark(x, y, mode));
    }
  }
}

window.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return;
  if (e.target.closest("button, a, input, textarea, .popup, .cert-item, .album-item, .story-media, .dragon-pearl")) return;
  isPointerDown = true;
  pointerDownTime = performance.now();
  pointerX = e.clientX;
  pointerY = e.clientY;
});

window.addEventListener("mouseup", () => { isPointerDown = false; });
window.addEventListener("mouseleave", () => { isPointerDown = false; });

window.addEventListener("click", (e) => {
  if (e.target.closest("button, a, input, textarea, .popup, .cert-item, .album-item, .story-media, .dragon-pearl")) return;
  createWaterSplash(e.clientX, e.clientY, 8, 36);
});

window.addEventListener("dblclick", (e) => {
  if (e.target.closest("button, a, input, textarea, .popup, .cert-item, .album-item, .story-media, .dragon-pearl")) return;
  createFireBurst(e.clientX, e.clientY, 24, 'burst');
});

const dragonPearlEl = document.getElementById('dragonPearl');
if (dragonPearlEl) {
  dragonPearlEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = dragonPearlEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    createFireBurst(cx, cy, 22, 'electric');
    spawnShockwave(cx, cy, 'cyan');
    flashAlpha = 0.14;
  });
}

function renderSerpentineDragon(points, options) {
  if (points.length < 4) return;
  const { baseRadius, primaryColor, glowColor, alpha, wavePhase } = options;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.shadowBlur = 18;
  ctx.shadowColor = glowColor;
  ctx.strokeStyle = primaryColor;
  ctx.fillStyle = primaryColor;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let i = points.length - 1; i >= 1; i--) {
    const t = i / (points.length - 1);
    const p1 = points[i];
    const p2 = points[i - 1];
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);

    const wave = Math.sin(wavePhase - i * 0.5) * baseRadius * 0.55 * (0.3 + t * 0.9);
    const wx = p1.x - Math.sin(angle) * wave;
    const wy = p1.y + Math.cos(angle) * wave;

    const r = Math.max(1.2, baseRadius * Math.sin(Math.PI * (0.14 + (1 - t) * 0.72)));

    ctx.beginPath();
    ctx.arc(wx, wy, r, 0, Math.PI * 2);
    ctx.fill();

    if (i % 2 === 1 && i < points.length - 2) {
      const finLen = r * 1.45;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(
        wx - Math.cos(angle) * (r * 0.6) + Math.sin(angle) * finLen,
        wy - Math.sin(angle) * (r * 0.6) - Math.cos(angle) * finLen
      );
      ctx.lineTo(wx - Math.cos(angle) * (r * 1.2), wy - Math.sin(angle) * (r * 1.2));
      ctx.closePath();
      ctx.fill();
    }

    if (i === 5 || i === Math.floor(points.length * 0.55)) {
      const legLen = baseRadius * 2.1;
      const legAngle = angle + Math.PI * 0.68;
      const kneeX = wx + Math.cos(legAngle) * (legLen * 0.6);
      const kneeY = wy + Math.sin(legAngle) * (legLen * 0.6);
      const footX = kneeX - Math.cos(angle) * (legLen * 0.55);
      const footY = kneeY - Math.sin(angle) * (legLen * 0.55);

      ctx.lineWidth = Math.max(1.4, baseRadius * 0.35);
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(footX, footY);
      ctx.stroke();
    }
  }

  const head = points[0];
  const neck = points[1];
  const headAngle = Math.atan2(head.y - neck.y, head.x - neck.x);

  ctx.save();
  ctx.translate(head.x, head.y);
  ctx.rotate(headAngle);

  ctx.beginPath();
  ctx.moveTo(baseRadius * 2.1, 0);
  ctx.quadraticCurveTo(baseRadius * 0.6, -baseRadius * 1.35, -baseRadius * 0.9, -baseRadius * 1.0);
  ctx.lineTo(-baseRadius * 0.7, baseRadius * 0.95);
  ctx.quadraticCurveTo(baseRadius * 0.6, baseRadius * 1.25, baseRadius * 2.1, 0);
  ctx.fill();

  ctx.lineWidth = Math.max(1.5, baseRadius * 0.32);
  ctx.beginPath();
  ctx.moveTo(-baseRadius * 0.3, -baseRadius * 0.8);
  ctx.quadraticCurveTo(-baseRadius * 1.8, -baseRadius * 2.2, -baseRadius * 3.1, -baseRadius * 1.8);
  ctx.moveTo(-baseRadius * 1.5, -baseRadius * 1.55);
  ctx.lineTo(-baseRadius * 2.3, -baseRadius * 2.45);
  ctx.stroke();

  const whiskerWave = Math.sin(wavePhase * 1.3) * baseRadius * 0.8;
  ctx.lineWidth = Math.max(1.1, baseRadius * 0.22);
  ctx.beginPath();
  ctx.moveTo(baseRadius * 1.6, -baseRadius * 0.35);
  ctx.bezierCurveTo(
    baseRadius * 0.2, -baseRadius * 1.8 + whiskerWave,
    -baseRadius * 2.2, -baseRadius * 2.4 - whiskerWave,
    -baseRadius * 4.2, -baseRadius * 1.5 + whiskerWave
  );
  ctx.moveTo(baseRadius * 1.5, baseRadius * 0.35);
  ctx.bezierCurveTo(
    baseRadius * 0.1, baseRadius * 1.7 - whiskerWave,
    -baseRadius * 2.0, baseRadius * 2.2 + whiskerWave,
    -baseRadius * 3.8, baseRadius * 1.4 - whiskerWave
  );
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(baseRadius * 0.55, -baseRadius * 0.35, Math.max(1.3, baseRadius * 0.28), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

class SkyDragon {
  constructor(variant = 'storm') {
    this.variant = variant;
    const fromLeft = Math.random() < 0.5;
    this.dir = fromLeft ? 1 : -1;
    this.x = fromLeft ? -140 : canvas.width + 140;
    this.baseY = canvas.height * (0.2 + Math.random() * 0.42);
    this.speedX = (5.2 + Math.random() * 2.2) * this.dir;
    this.wavePhase = Math.random() * Math.PI * 2;
    this.segCount = 28;
    this.segDist = 13;
    this.points = [];
    for (let i = 0; i < this.segCount; i++) {
      this.points.push({ x: this.x - i * this.segDist * this.dir, y: this.baseY });
    }
  }
  update() {
    this.wavePhase += 0.12;
    this.x += this.speedX;
    const headY = this.baseY + Math.sin(this.wavePhase * 0.65) * 48;

    this.points[0].x = this.x;
    this.points[0].y = headY;

    for (let i = 1; i < this.points.length; i++) {
      const prev = this.points[i - 1];
      const curr = this.points[i];
      const dx = prev.x - curr.x;
      const dy = prev.y - curr.y;
      const angle = Math.atan2(dy, dx);
      curr.x = prev.x - Math.cos(angle) * this.segDist;
      curr.y = prev.y - Math.sin(angle) * this.segDist;
    }

    if (Math.random() < 0.48 && fireSparks.length < 260) {
      const tail = this.points[this.points.length - 1];
      fireSparks.push(new FireSpark(tail.x, tail.y, this.variant === 'gold' ? 'trail' : 'electric'));
    }
  }
  isOffScreen() {
    return this.dir === 1
      ? this.x - this.segCount * this.segDist > canvas.width + 120
      : this.x + this.segCount * this.segDist < -120;
  }
  draw(isLight) {
    const isGold = this.variant === 'gold';
    renderSerpentineDragon(this.points, {
      baseRadius: 9.5,
      primaryColor: isGold
        ? (isLight ? "rgba(217, 119, 6, 0.68)" : "rgba(245, 183, 0, 0.68)")
        : (isLight ? "rgba(2, 132, 199, 0.55)" : "rgba(195, 232, 255, 0.55)"),
      glowColor: isGold
        ? "rgba(255, 205, 55, 0.95)"
        : (isLight ? "rgba(56, 189, 248, 0.85)" : "rgba(125, 211, 252, 0.95)"),
      alpha: 0.82,
      wavePhase: this.wavePhase
    });
  }
}

function spawnSkyDragon(variant = 'storm') {
  if (skyDragons.length < 3) {
    skyDragons.push(new SkyDragon(variant));
  }
}

const cursorDragon = (function initCursorDragon() {
  const segCount = 18;
  const segDist = 7.5;
  const points = [];
  let targetX = window.innerWidth * 0.72;
  let targetY = window.innerHeight * 0.32;
  let headX = targetX;
  let headY = targetY;
  let lastMoveTime = 0;
  let lastRippleTime = 0;
  let wavePhase = 0;

  for (let i = 0; i < segCount; i++) {
    points.push({ x: headX - i * segDist, y: headY });
  }

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    pointerX = e.clientX;
    pointerY = e.clientY;
    lastMoveTime = performance.now();

    targetParallaxX = ((e.clientX / window.innerWidth) - 0.5) * -28;
    targetParallaxY = ((e.clientY / window.innerHeight) - 0.5) * -28;
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
      pointerX = targetX;
      pointerY = targetY;
      lastMoveTime = performance.now();
    }
  }, { passive: true });

  return {
    updateAndDraw(isLight) {
      wavePhase += 0.14;
      const now = performance.now();
      const isBreathingFire = isPointerDown && (now - pointerDownTime > 140);
      const isIdle = !isBreathingFire && (now - lastMoveTime > 900);

      let goalX = targetX;
      let goalY = targetY;

      if (isBreathingFire) {
        goalX = pointerX - 58;
        goalY = pointerY - 26;
      } else if (isIdle) {
        const orbitR = 38;
        goalX = targetX + Math.cos(wavePhase * 0.45) * orbitR;
        goalY = targetY + Math.sin(wavePhase * 0.45) * orbitR;
      }

      const prevHeadX = headX;
      const prevHeadY = headY;
      headX += (goalX - headX) * 0.095;
      headY += (goalY - headY) * 0.095;

      const moveSpeed = Math.hypot(headX - prevHeadX, headY - prevHeadY);

      points[0].x = headX;
      points[0].y = headY;

      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const dx = prev.x - curr.x;
        const dy = prev.y - curr.y;
        const angle = Math.atan2(dy, dx);
        curr.x = prev.x - Math.cos(angle) * segDist;
        curr.y = prev.y - Math.sin(angle) * segDist;
      }

      if (moveSpeed > 5.5 && now - lastRippleTime > 110 && ripples.length < 55) {
        const tail = points[points.length - 1];
        ripples.push(new WaterRipple(tail.x, tail.y, 16));
        lastRippleTime = now;
      }

      if (isBreathingFire && fireSparks.length < 260) {
        const breathAngle = Math.atan2(pointerY - headY, pointerX - headX);
        for (let i = 0; i < 3; i++) {
          fireSparks.push(new FireSpark(headX + Math.cos(breathAngle) * 10, headY + Math.sin(breathAngle) * 10, 'breath', breathAngle));
        }
      }

      renderSerpentineDragon(points, {
        baseRadius: 4.6,
        primaryColor: isLight ? "rgba(217, 119, 6, 0.72)" : "rgba(245, 183, 0, 0.75)",
        glowColor: isLight ? "rgba(217, 119, 6, 0.8)" : "rgba(255, 210, 65, 0.9)",
        alpha: 0.85,
        wavePhase
      });
    }
  };
})();

function buildLightningSegments(startX, startY, endY, depth = 0) {
  const segments = [];
  let currX = startX;
  let currY = startY;
  const stepY = depth === 0 ? 28 : 20;

  while (currY < endY) {
    const nextX = currX + (Math.random() - 0.5) * (depth === 0 ? 48 : 34);
    const nextY = currY + stepY + Math.random() * 16;
    segments.push({ x1: currX, y1: currY, x2: nextX, y2: nextY, width: depth === 0 ? 2.4 : 1.1 });

    if (depth === 0 && Math.random() < 0.28) {
      const branchEnd = nextY + Math.random() * 140 + 60;
      segments.push(...buildLightningSegments(nextX, nextY, Math.min(branchEnd, canvas.height * 0.85), 1));
    }
    currX = nextX;
    currY = nextY;
  }
  return segments;
}

function triggerLightning(scheduleNext = true, spawnDragonOnStrike = true) {
  const startX = Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
  const endY = canvas.height * (0.45 + Math.random() * 0.35);
  lightningBolts.push({
    segments: buildLightningSegments(startX, 0, endY, 0),
    alpha: 1
  });
  flashAlpha = 0.22;
  WeatherAudio.playThunder();

  if (spawnDragonOnStrike && skyDragons.length === 0) {
    spawnSkyDragon('storm');
  }

  if (scheduleNext) {
    setTimeout(() => triggerLightning(true, true), 4500 + Math.random() * 4500);
  }
}

function triggerWindGust() {
  targetWind = -4.8 - Math.random() * 2.2;
  setTimeout(() => { targetWind = -1.6; }, 2800 + Math.random() * 1500);
  setTimeout(triggerWindGust, 9500 + Math.random() * 7500);
}
setTimeout(triggerWindGust, 5500);

const dragonBtn = document.getElementById("dragonBtn");
let dragonClickCount = 0;
let dragonClickResetTimer = null;
let isStormOverdrive = false;

function activateStormOverdrive() {
  if (isStormOverdrive) return;
  isStormOverdrive = true;
  if (dragonBtn) dragonBtn.classList.add("storm-overdrive");

  spawnSkyDragon('gold');
  spawnSkyDragon('storm');
  targetWind = -5.8;

  let strikes = 0;
  const stormInterval = setInterval(() => {
    triggerLightning(false, false);
    strikes++;
    if (strikes >= 5) clearInterval(stormInterval);
  }, 850);

  setTimeout(() => {
    isStormOverdrive = false;
    targetWind = -1.6;
    if (dragonBtn) dragonBtn.classList.remove("storm-overdrive");
  }, 5000);
}

if (dragonBtn) {
  dragonBtn.addEventListener("click", () => {
    dragonBtn.classList.remove("summoning");
    void dragonBtn.offsetWidth;
    dragonBtn.classList.add("summoning");

    dragonClickCount++;
    clearTimeout(dragonClickResetTimer);
    dragonClickResetTimer = setTimeout(() => { dragonClickCount = 0; }, 1600);

    if (dragonClickCount >= 3) {
      dragonClickCount = 0;
      activateStormOverdrive();
    } else {
      spawnSkyDragon('storm');
      triggerLightning(false, false);
    }
  });
}

// === NAVIGASI TAB + STAGGERED REVEAL + TAB SHOCKWAVE + CYBER SCRAMBLE ===
const navButtons = document.querySelectorAll('nav button.tab-btn');
const tabs = document.querySelectorAll('section.tab');

function triggerStagger(tabEl) {
  if (!tabEl) return;
  const items = tabEl.querySelectorAll('.album-item, .skill-card, .cert-item, .cv-card, .cv-preview, .contact-wrapper');
  items.forEach((item, index) => {
    item.classList.remove('stagger-animate');
    void item.offsetWidth;
    item.style.animationDelay = `${Math.min(index * 45, 450)}ms`;
    item.classList.add('stagger-animate');
  });

  tabEl.querySelectorAll('h2.section-title').forEach(title => scrambleText(title));
}

function switchTab(tabId, sourceBtn = null) {
  navButtons.forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  tabs.forEach(tab => {
    const isTarget = tab.id === tabId;
    tab.classList.toggle('active', isTarget);
    if (isTarget) triggerStagger(tab);
  });

  // Tutup menu dropdown setelah tab dipilih
  closeMobileMenu();

  if (sourceBtn) {
    const rect = sourceBtn.getBoundingClientRect();
    spawnShockwave(rect.left + rect.width / 2, rect.top + rect.height / 2, 'gold');
  }
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab, btn));
});

const btnExplore = document.getElementById('btnExplore');
if (btnExplore) {
  btnExplore.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('beranda', btnExplore);
    document.getElementById('proyek').scrollIntoView({ behavior: 'smooth' });
  });
}

const rainCount = window.innerWidth < 768 ? 38 : 65;
for (let i = 0; i < rainCount; i++) {
  raindrops.push(new Raindrop(true));
}
const emberCount = window.innerWidth < 768 ? 16 : 28;
for (let i = 0; i < emberCount; i++) {
  embers.push(new FloatingEmber(true));
}
setTimeout(() => triggerLightning(true, true), 2200);

function animateWeather() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isLight = document.body.classList.contains("light");

  currentWind += (targetWind - currentWind) * 0.035;
  parallaxX += (targetParallaxX - parallaxX) * 0.06;
  parallaxY += (targetParallaxY - parallaxY) * 0.06;
  if (lottieBg) {
    lottieBg.style.transform = `translate(calc(-50% + ${parallaxX}px), calc(-50% + ${parallaxY}px))`;
  }

  if (flashAlpha > 0.005) {
    ctx.fillStyle = isLight
      ? `rgba(245, 183, 0, ${flashAlpha * 0.45})`
      : `rgba(210, 235, 255, ${flashAlpha})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    flashAlpha *= 0.84;
  }

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    shockwaves[i].update();
    shockwaves[i].draw(isLight);
    if (shockwaves[i].alpha <= 0) shockwaves.splice(i, 1);
  }

  for (let i = 0; i < embers.length; i++) {
    embers[i].update();
    embers[i].draw(isLight);
  }

  for (let i = 0; i < raindrops.length; i++) {
    raindrops[i].update();
    raindrops[i].draw(isLight);
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].update();
    ripples[i].draw(isLight);
    if (ripples[i].alpha <= 0 || ripples[i].radius >= ripples[i].maxRadius) {
      ripples.splice(i, 1);
    }
  }

  for (let i = splashes.length - 1; i >= 0; i--) {
    splashes[i].update();
    splashes[i].draw(isLight);
    if (splashes[i].alpha <= 0) splashes.splice(i, 1);
  }

  for (let i = lightningBolts.length - 1; i >= 0; i--) {
    const bolt = lightningBolts[i];
    ctx.save();
    ctx.shadowBlur = 16;
    ctx.shadowColor = isLight ? "rgba(217, 119, 6, 0.8)" : "rgba(180, 225, 255, 0.95)";
    ctx.strokeStyle = isLight
      ? `rgba(217, 119, 6, ${bolt.alpha})`
      : `rgba(240, 248, 255, ${bolt.alpha})`;
    ctx.lineCap = "round";

    bolt.segments.forEach(seg => {
      ctx.lineWidth = seg.width;
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();
    });
    ctx.restore();

    bolt.alpha -= 0.055;
    if (bolt.alpha <= 0) lightningBolts.splice(i, 1);
  }

  for (let i = skyDragons.length - 1; i >= 0; i--) {
    skyDragons[i].update();
    skyDragons[i].draw(isLight);
    if (skyDragons[i].isOffScreen()) skyDragons.splice(i, 1);
  }

  for (let i = fireSparks.length - 1; i >= 0; i--) {
    fireSparks[i].update();
    fireSparks[i].draw(isLight);
    if (fireSparks[i].alpha <= 0) fireSparks.splice(i, 1);
  }

  cursorDragon.updateAndDraw(isLight);

  requestAnimationFrame(animateWeather);
}
animateWeather();

// === SERTIFIKAT SELECTION ===
(function setupCertificateSelection() {
  const certItems = document.querySelectorAll('.cert-item');
  const showSelectedBtn = document.getElementById('showSelectedBtn');
  const clearSelectionBtn = document.getElementById('clearSelection');
  const certPopup = document.getElementById('certPopup');
  const certPopupImg = document.getElementById('certPopupImg');
  const certPopupDesc = document.getElementById('certPopupDesc');
  const prevCertBtn = document.getElementById('prevCert');
  const nextCertBtn = document.getElementById('nextCert');
  const closeCertPopup = document.getElementById('closeCertPopup');

  let selectedList = [];
  let currentIndex = 0;

  function updateSelectionState() {
    const selectedItems = document.querySelectorAll('.cert-item.selected');
    selectedList = Array.from(selectedItems).map(item => {
      const img = item.querySelector('img');
      return { src: img.src, desc: img.dataset.desc || img.alt };
    });
    showSelectedBtn.textContent = `Lihat Terpilih (${selectedList.length})`;
  }

  certItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('selected');
      updateSelectionState();
    });
  });

  showSelectedBtn.addEventListener('click', () => {
    if (selectedList.length === 0) {
      alert('Klik salah satu gambar sertifikat terlebih dahulu untuk menandainya.');
      return;
    }
    currentIndex = 0;
    openCertPopup(currentIndex);
  });

  clearSelectionBtn.addEventListener('click', () => {
    certItems.forEach(i => i.classList.remove('selected'));
    updateSelectionState();
  });

  function openCertPopup(index) {
    const item = selectedList[index];
    if (!item) return;
    certPopupImg.src = item.src;
    certPopupDesc.textContent = item.desc;
    setModalState(certPopup, true);
  }

  prevCertBtn.addEventListener('click', () => {
    if (!selectedList.length) return;
    currentIndex = (currentIndex - 1 + selectedList.length) % selectedList.length;
    openCertPopup(currentIndex);
  });
  nextCertBtn.addEventListener('click', () => {
    if (!selectedList.length) return;
    currentIndex = (currentIndex + 1) % selectedList.length;
    openCertPopup(currentIndex);
  });
  closeCertPopup.addEventListener('click', () => setModalState(certPopup, false));
  certPopup.addEventListener('click', (e) => {
    if (e.target === certPopup) setModalState(certPopup, false);
  });

  // Navigasi Keyboard (Esc, Panah Kiri/Kanan)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
      setModalState(popup, false);
      setModalState(certPopup, false);
      setModalState(cvModal, false);
    } else if (certPopup.style.display === 'flex' && selectedList.length > 0) {
      if (e.key === 'ArrowLeft') prevCertBtn.click();
      if (e.key === 'ArrowRight') nextCertBtn.click();
    }
  });
})();

// === FORM KONTAK ===
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('contactName').value;
    alert(`Terima kasih ${nama}, pesan kamu sudah terkirim!`);
    contactForm.reset();
  });
}