const canvas = document.getElementById('sequenceCanvas');
const context = canvas.getContext('2d', { alpha: false });
const experience = document.getElementById('experience');
const gate = document.getElementById('loadingGate');
const enterButton = document.getElementById('enterButton');
const loadingNumber = document.getElementById('loadingNumber');
const loadingBar = document.getElementById('loadingBar');
const loadingDetail = document.getElementById('loadingDetail');
const progressChapter = document.getElementById('progressChapter');
const progressPercent = document.getElementById('progressPercent');
const progressRule = document.getElementById('progressRule');
const nav = document.getElementById('siteNav');
const heroCopy = document.getElementById('heroCopy');
const heroTag = document.getElementById('heroTag');
const scrollPrompt = document.getElementById('scrollPrompt');
const chapters = [...document.querySelectorAll('[data-chapter-content]')];
const chapterLinks = [...document.querySelectorAll('[data-chapter]')];

let frames = [];
let currentFrame = 0;
let targetFrame = 0;
let displayedFrame = -1;
let sourceWidth = 1920;
let sourceHeight = 1080;
let frameBackground = '#101012';
let experienceStarted = false;
let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function getFramePath(index, extension = 'jpg') {
  return `frames/ezgif-frame-${String(index).padStart(3, '0')}.${extension}`;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

const TOTAL_FRAMES = 300;
const CONCURRENCY = 6;

function sampleBackground(image) {
  const sample = document.createElement('canvas');
  sample.width = 2; sample.height = 2;
  const sampleContext = sample.getContext('2d');
  sampleContext.drawImage(image, 0, 0, 2, 2);
  const [red, green, blue] = sampleContext.getImageData(0, 0, 1, 1).data;
  frameBackground = `rgb(${red}, ${green}, ${blue})`;
  document.documentElement.style.setProperty('--frame-bg', frameBackground);
}

function updateLoading(loaded, total) {
  const percent = total ? Math.round((loaded / total) * 100) : 0;
  loadingNumber.textContent = `${percent}%`;
  loadingBar.style.width = `${percent}%`;
}

async function preloadFrames() {
  try {
    /* Pre-allocate array so frames land in order */
    frames = new Array(TOTAL_FRAMES);
    let loaded = 0;

    /* Load first frame immediately to set up canvas */
    const first = await loadImage(getFramePath(1));
    frames[0] = first;
    loaded = 1;
    sourceWidth = first.naturalWidth || 1920;
    sourceHeight = first.naturalHeight || 1080;
    sampleBackground(first);
    updateLoading(loaded, TOTAL_FRAMES);
    resizeCanvas();
    drawFrame(0);

    /* Concurrent batch loader */
    let nextIndex = 2; /* frame 1 already loaded */
    async function worker() {
      while (nextIndex <= TOTAL_FRAMES) {
        const idx = nextIndex++;
        try {
          const img = await loadImage(getFramePath(idx));
          frames[idx - 1] = img;
        } catch (e) {
          frames[idx - 1] = null;
        }
        loaded++;
        updateLoading(loaded, TOTAL_FRAMES);
      }
    }

    /* Spawn concurrent workers */
    const workers = [];
    for (let w = 0; w < CONCURRENCY; w++) workers.push(worker());
    await Promise.all(workers);

    /* Filter out any failed frames and compact */
    frames = frames.filter(Boolean);
    if (!frames.length) throw new Error('No frames found');

    sourceWidth = frames[0].naturalWidth || sourceWidth;
    sourceHeight = frames[0].naturalHeight || sourceHeight;

    /* Reveal the enter button & detail text with animation */
    enterButton.disabled = false;
    enterButton.classList.add('is-revealed');
    loadingDetail.textContent = `${frames.length} frames ready · your film is loaded`;
    loadingDetail.classList.add('is-visible');
  } catch (error) {
    loadingDetail.textContent = 'Frame sequence unavailable · check the /frames folder';
    loadingDetail.classList.add('is-visible');
    loadingNumber.textContent = '—';
    loadingBar.style.background = '#d71920';
  }
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.fillStyle = frameBackground;
  context.fillRect(0, 0, window.innerWidth, window.innerHeight);
  if (frames.length) drawFrame(displayedFrame < 0 ? 0 : displayedFrame);
}

function drawFrame(index) {
  const image = frames[index];
  if (!image) return;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const scale = Math.min(viewportWidth / sourceWidth, viewportHeight / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  const x = (viewportWidth - width) / 2;
  const y = (viewportHeight - height) / 2;
  context.fillStyle = frameBackground;
  context.fillRect(0, 0, viewportWidth, viewportHeight);
  context.drawImage(image, x, y, width, height);
  displayedFrame = index;
}

function getScrollProgress() {
  const bounds = experience.getBoundingClientRect();
  const scrollable = experience.offsetHeight - window.innerHeight;
  return Math.max(0, Math.min(1, -bounds.top / scrollable));
}

function getTargetFrame(progress) {
  return progress * Math.max(0, frames.length - 1);
}

function updateSectionContent(progress) {
  const isHero = progress <= 0.06;
  heroCopy.classList.toggle('is-away', !isHero);
  if (heroTag) heroTag.classList.toggle('is-away', !isHero);
  scrollPrompt.classList.toggle('is-hidden', progress > 0.04);

  let chapterIndex = -1;
  if (progress > 0.86) {
    chapterIndex = 4;
  } else if (progress > 0.66) {
    chapterIndex = 3;
  } else if (progress > 0.44) {
    chapterIndex = 2;
  } else if (progress > 0.20) {
    chapterIndex = 1;
  } else if (progress > 0.06) {
    chapterIndex = 0;
  } else {
    chapterIndex = -1;
  }

  chapters.forEach((chapter, index) => chapter.classList.toggle('is-active', index === chapterIndex));
  
  chapterLinks.forEach((link) => {
    const linkChapter = Number(link.dataset.chapter);
    link.classList.toggle('is-active', linkChapter === chapterIndex);
  });

  const displayChap = chapterIndex < 0 ? 1 : chapterIndex + 1;
  progressChapter.textContent = String(displayChap).padStart(2, '0');
  progressPercent.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`;
  progressRule.style.width = `${progress * 100}%`;
}

/* Smooth click navigation for header chapter links */
const chapterTargetProgress = [0.08, 0.27, 0.46, 0.65];
chapterLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetIdx = Number(link.dataset.chapter);
    const progress = chapterTargetProgress[targetIdx] ?? 0;
    const scrollable = experience.offsetHeight - window.innerHeight;
    const targetY = experience.offsetTop + progress * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });
});

function animate() {
  if (experienceStarted && frames.length) {
    const nextFrame = reducedMotion ? targetFrame : currentFrame + (targetFrame - currentFrame) * .09;
    currentFrame = nextFrame;
    const integerFrame = Math.round(currentFrame);
    if (integerFrame !== displayedFrame) drawFrame(integerFrame);
  }
  requestAnimationFrame(animate);
}

function handleScroll() {
  const progress = getScrollProgress();
  targetFrame = getTargetFrame(progress);
  if (reducedMotion) currentFrame = targetFrame;
  nav.classList.toggle('is-scrolled', window.scrollY > 8);
  updateSectionContent(progress);
}

enterButton.addEventListener('click', () => {
  if (enterButton.disabled) return;
  experienceStarted = true;
  gate.classList.add('is-hidden');
  document.body.classList.add('is-ready');
});
window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('resize', resizeCanvas);
document.addEventListener('visibilitychange', () => { if (!document.hidden) handleScroll(); });
handleScroll();
preloadFrames();
animate();

