document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.belle-stack').forEach(stack => {
    const sheets = [...stack.children];
    let index = 0;
    const count = document.createElement('span');
    count.className = 'stack-count';
    count.setAttribute('aria-live', 'polite');
    stack.append(count);
    function show(step) {
      index = (index + step + sheets.length) % sheets.length;
      sheets.forEach((sheet, i) => {
        sheet.classList.add('belle-sheet');
        sheet.classList.toggle('is-active', i === index);
        sheet.inert = i !== index;
        sheet.setAttribute('aria-hidden', String(i !== index));
      });
      count.textContent = `${index + 1}/${sheets.length}`;
    }
    stack.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      const bounds = stack.getBoundingClientRect();
      show(event.clientX < bounds.left + bounds.width / 2 ? -1 : 1);
    }, true);
    stack.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        show(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    show(0);
  });
});
