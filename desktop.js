const portfolioWindow = document.querySelector('#portfolio-window');
const windowTitle = document.querySelector('#window-title');
const windowContent = portfolioWindow.querySelector('.window-content');
const windowBar = portfolioWindow.querySelector('.window-bar');
const closeButton = portfolioWindow.querySelector('.window-close');
const movable = matchMedia('(min-width: 761px) and (pointer:fine)');
let openSection;
let sectionMarker;
let drag;

if (typeof portfolioWindow.showModal === 'function') {
  document.documentElement.classList.add('desktop-enabled');

  for (const link of document.querySelectorAll('[data-window]')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const section = document.getElementById(link.dataset.window);
      if (!section) return;
      event.preventDefault();

      openSection = section;
      sectionMarker = document.createComment('Portfolio section position');
      section.before(sectionMarker);
      windowTitle.textContent = link.classList.contains('button')
        ? 'Final Year Project'
        : link.textContent.trim();
      windowContent.append(section);
      portfolioWindow.style.removeProperty('left');
      portfolioWindow.style.removeProperty('top');
      portfolioWindow.classList.remove('positioned');
      portfolioWindow.showModal();
      windowContent.scrollTop = 0;
      closeButton.focus();
    });
  }

  closeButton.addEventListener('click', () => portfolioWindow.close());
  portfolioWindow.addEventListener('close', () => {
    sectionMarker.replaceWith(openSection);
    openSection = null;
    sectionMarker = null;
    drag = null;
  });

  windowBar.addEventListener('pointerdown', (event) => {
    if (!movable.matches || event.target.closest('button') || event.button !== 0) return;
    const bounds = portfolioWindow.getBoundingClientRect();
    drag = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    windowBar.setPointerCapture(event.pointerId);
  });

  windowBar.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const x = Math.max(0, Math.min(innerWidth - portfolioWindow.offsetWidth, event.clientX - drag.x));
    const y = Math.max(0, Math.min(innerHeight - portfolioWindow.offsetHeight, event.clientY - drag.y));
    portfolioWindow.classList.add('positioned');
    portfolioWindow.style.left = x + 'px';
    portfolioWindow.style.top = y + 'px';
  });

  windowBar.addEventListener('lostpointercapture', () => { drag = null; });
  addEventListener('resize', () => portfolioWindow.classList.remove('positioned'));
}
