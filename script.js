(() => {
  'use strict';

  const TOTAL_MEMORIES = 21;
  const grid = document.getElementById('memoryGrid');
  const overlay = document.getElementById('playerOverlay');
  const video = document.getElementById('memoryVideo');
  const seekBar = document.getElementById('seekBar');
  const closeButton = document.getElementById('closePlayer');
  const previousButton = document.getElementById('previousVideo');
  const nextButton = document.getElementById('nextVideo');
  const playButton = document.getElementById('playVideo');
  const pauseButton = document.getElementById('pauseVideo');

  const memories = Array.from({ length: TOTAL_MEMORIES }, (_, index) => {
    const number = index + 1;
    return {
      number,
      source: `assets/videos/${number}.mp4`,
      poster: `assets/posters/${number}.jpg`,
      tile: `assets/tiles/${number}.jpg`
    };
  });

  let currentIndex = -1;
  let seekWasActive = false;
  let lastFocusedElement = null;

  function buildCards() {
    const fragment = document.createDocumentFragment();
    memories.forEach((memory, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'memory-card';
      card.setAttribute('aria-label', `Play memory ${memory.number}`);
      card.style.setProperty('--card-delay', `${(index % 9) * 55}ms`);
      card.innerHTML = `
        <span class="memory-thumb">
          <img src="${memory.tile}" alt="" loading="lazy" decoding="async">
          <span class="memory-shade" aria-hidden="true"></span>
          <span class="memory-play" aria-hidden="true">▶</span>
        </span>
        <span class="memory-number">( ${memory.number} )</span>
      `;
      card.addEventListener('click', () => openMemory(index));
      fragment.appendChild(card);
    });
    grid.appendChild(fragment);
  }

  function revealElements() {
    const revealNodes = document.querySelectorAll('.reveal');
    const cardNodes = document.querySelectorAll('.memory-card');

    if (!('IntersectionObserver' in window)) {
      revealNodes.forEach(node => node.classList.add('is-visible'));
      cardNodes.forEach(node => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    revealNodes.forEach(node => observer.observe(node));
    cardNodes.forEach(node => observer.observe(node));
  }

  function updateSeekBar() {
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    const progress = Math.min(1000, Math.max(0, (video.currentTime / video.duration) * 1000));
    seekBar.value = String(progress);
    const percent = progress / 10;
    seekBar.style.background = `linear-gradient(to right, var(--red) 0%, var(--red) ${percent}%, #4b1715 ${percent}%, #4b1715 100%)`;
  }

  function openMemory(index) {
    if (index < 0 || index >= memories.length) return;
    lastFocusedElement = document.activeElement;
    currentIndex = index;
    loadMemory(index, true);
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('player-open');
    closeButton.focus({ preventScroll: true });
  }

  function loadMemory(index, shouldPlay) {
    const memory = memories[index];
    if (!memory) return;

    video.pause();
    video.removeAttribute('src');
    video.load();
    video.poster = memory.poster;
    video.src = memory.source;
    video.load();
    seekBar.value = '0';
    seekBar.style.background = 'var(--red)';

    if (shouldPlay) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    }
  }

  function closePlayer() {
    if (!overlay.classList.contains('is-open')) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('player-open');
    currentIndex = -1;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
    }
  }

  function goToMemory(direction) {
    if (currentIndex < 0) return;
    const nextIndex = (currentIndex + direction + memories.length) % memories.length;
    currentIndex = nextIndex;
    loadMemory(currentIndex, true);
  }

  function seekFromPointer() {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = (Number(seekBar.value) / 1000) * video.duration;
      updateSeekBar();
    }
  }

  playButton.addEventListener('click', () => {
    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
  });
  pauseButton.addEventListener('click', () => video.pause());
  previousButton.addEventListener('click', () => goToMemory(-1));
  nextButton.addEventListener('click', () => goToMemory(1));
  closeButton.addEventListener('click', closePlayer);

  overlay.addEventListener('click', event => {
    if (event.target === overlay) closePlayer();
  });
  seekBar.addEventListener('input', seekFromPointer);
  seekBar.addEventListener('pointerdown', () => { seekWasActive = !video.paused; });
  seekBar.addEventListener('pointerup', () => {
    if (seekWasActive) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    }
    seekWasActive = false;
  });
  video.addEventListener('timeupdate', updateSeekBar);
  video.addEventListener('loadedmetadata', updateSeekBar);
  video.addEventListener('durationchange', updateSeekBar);
  video.addEventListener('ended', () => {
    if (currentIndex < memories.length - 1) goToMemory(1);
    else video.currentTime = 0;
  });

  document.addEventListener('keydown', event => {
    if (!overlay.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closePlayer();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToMemory(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToMemory(1);
    } else if (event.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    }
  });

  buildCards();
  revealElements();
})();
