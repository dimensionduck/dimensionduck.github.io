(() => {
  document.querySelectorAll('.home-carousel').forEach(section => {
    const track = section.querySelector('.carousel-track');
    const cards = [...track.children].map(original => {
      if (original.tagName !== 'A') return original;
      const card = document.createElement('article');
      card.className = original.className;
      card.style.cssText = original.style.cssText;
      card.append(...original.childNodes);
      const title = card.querySelector('strong');
      if (title) {
        const link = document.createElement('a');
        link.href = original.href;
        link.className = 'stack-title-link';
        title.replaceWith(link);
        link.append(title);
      }
      original.replaceWith(card);
      return card;
    });
    if (!cards.length) return;
    let index = 0;
    const count = document.createElement('p');
    count.className = 'stack-position';
    count.setAttribute('aria-live', 'polite');
    track.append(count);
    function show(step) {
      index = (index + step + cards.length) % cards.length;
      cards.forEach((card,i) => {
        card.classList.toggle('stack-active', i === index);
        card.inert = i !== index;
        card.setAttribute('aria-hidden', String(i !== index));
      });
      count.textContent = (index + 1) + '/' + cards.length;
    }
    track.classList.add('paper-stack');
    if (cards.length > 1) {
      track.setAttribute('aria-label', 'Paper stack. Use Left and Right arrow keys to browse.');
      track.addEventListener('click', event => {
        if (event.target.closest('a')) return;
        const rect = track.getBoundingClientRect();
        show(event.clientX < rect.left + rect.width / 2 ? -1 : 1);
      });
      track.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          show(event.key === 'ArrowLeft' ? -1 : 1);
        }
      });
    }
    show(0);
  });
})();
