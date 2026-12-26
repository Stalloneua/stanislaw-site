// A video link plays in place after a click. Until then nothing is loaded from YouTube,
// and without scripts the link simply opens the video on YouTube.
export function initVideo() {
  document.querySelectorAll<HTMLAnchorElement>('a[data-video]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      if (link.classList.contains('is-playing')) return;
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.video ?? '')}?autoplay=1&rel=0`;
      frame.title = link.dataset.title ?? '';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      link.classList.add('is-playing');
      link.removeAttribute('href');
      link.append(frame);
      frame.focus();
    });
  });
}
