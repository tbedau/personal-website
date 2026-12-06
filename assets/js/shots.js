// Projects page: the thumbnails under a row of screenshots move the row to
// their shot, and the thumbnail of the shot in view is marked as current.
// Without this script the row still scrolls and the thumbnails are plain links.
document.addEventListener('DOMContentLoaded', () => {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-shots]').forEach((gallery) => {
    const track = gallery.querySelector('.shots-track');
    const shots = Array.from(gallery.querySelectorAll('.shot'));
    const thumbs = Array.from(gallery.querySelectorAll('.shot-thumb'));
    if (!track || thumbs.length === 0) return;

    const show = (index) => {
      const shot = shots[index];
      if (!shot) return;
      track.scrollTo({
        left: shot.offsetLeft - track.offsetLeft,
        behavior: smooth ? 'smooth' : 'auto',
      });
    };

    const current = () => {
      const centre = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      shots.forEach((shot, i) => {
        const left = shot.offsetLeft - track.offsetLeft;
        if (centre >= left) best = i;
      });
      return best;
    };

    const mark = () => {
      const index = current();
      thumbs.forEach((thumb, i) => {
        if (i === index) thumb.setAttribute('aria-current', 'true');
        else thumb.removeAttribute('aria-current');
      });
    };

    thumbs.forEach((thumb, i) => {
      thumb.addEventListener('click', (event) => {
        event.preventDefault();
        show(i);
      });
    });

    track.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      show(current() + (event.key === 'ArrowRight' ? 1 : -1));
    });

    let frame = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(mark);
    }, { passive: true });
  });
});
