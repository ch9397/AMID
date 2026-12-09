// Native Light-Dismiss <dialog> with mandatory Safari fallback for closedby="any"
function setupLightDismiss(dialog) {
  if (!dialog) return;
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside = (
        rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX && event.clientX <= rect.left + rect.width
      );
      if (!inside) dialog.close();
    });
  }
}

// Dark Video Lightbox Modal (SCAN-Planner interactive video grid behavior)
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const modalTitle = document.getElementById('modalTitle');
const modalBadge = document.getElementById('modalBadge');
setupLightDismiss(videoModal);

document.querySelectorAll('[data-video-src]').forEach((card) => {
  card.addEventListener('click', () => {
    const src = card.dataset.videoSrc;
    const poster = card.dataset.videoPoster || '';
    modalTitle.textContent = card.dataset.videoTitle || 'Demonstration';
    modalBadge.textContent = card.dataset.videoBadge || '';
    modalBadge.hidden = !modalBadge.textContent;

    modalVideo.pause();
    modalVideo.poster = poster;
    modalVideo.src = src;
    modalVideo.currentTime = 0;
    videoModal.showModal();
    modalVideo.play().catch(() => {});
  });
});

if (videoModal) {
  videoModal.addEventListener('close', () => {
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
  });
}

// Disable right-click context menu on videos & video cards
document.querySelectorAll('video, .video-card').forEach((el) => {
  el.addEventListener('contextmenu', (e) => e.preventDefault());
});

// Info modal for Paper (pre-arXiv placeholder) and Code (Coming Soon)
const infoModal = document.getElementById('infoModal');
const infoModalTitle = document.getElementById('infoModalTitle');
const infoModalBody = document.getElementById('infoModalBody');
setupLightDismiss(infoModal);

document.querySelectorAll('[data-modal-title]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const href = btn.getAttribute('href');
    // When replaced with a real https://arxiv.org/... or https://github.com/... link, navigate normally
    if (href && href.startsWith('http')) return;
    e.preventDefault();
    infoModalTitle.textContent = btn.dataset.modalTitle;
    infoModalBody.textContent = btn.dataset.modalText;
    infoModal.showModal();
  });
});

// Pause offscreen looping grid videos to save battery & CPU
if ('IntersectionObserver' in window) {
  const loopVids = document.querySelectorAll('video[data-autoplay]');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const vid = entry.target;
      if (entry.isIntersecting) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    }
  }, { threshold: 0.15 });
  loopVids.forEach((vid) => observer.observe(vid));
}

// BibTeX one-click copy
const copyBtn = document.getElementById('copyBibBtn');
const bibCode = document.getElementById('bibtexCode');
if (copyBtn && bibCode) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(bibCode.textContent.trim());
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = 'Copy BibTeX'; }, 1800);
    } catch {
      copyBtn.textContent = 'Select & Copy';
    }
  });
}
