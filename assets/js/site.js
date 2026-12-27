(() => {
  'use strict';

  // Mobile navigation toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  // Accessible figure lightbox for dense plots/UI screenshots
  const triggers = document.querySelectorAll('[data-lightbox-src]');
  if (!triggers.length || typeof HTMLDialogElement === 'undefined') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox-dialog';
  dialog.setAttribute('aria-label', 'Full resolution figure inspection');
  dialog.innerHTML =
    '<div class="lightbox-bar">' +
    '  <p class="lightbox-caption" id="lightbox-caption"></p>' +
    '  <button type="button" class="lightbox-close">Close</button>' +
    '</div>' +
    '<div class="lightbox-body"><img id="lightbox-img" alt="" /></div>';
  document.body.appendChild(dialog);

  const lbImg = dialog.querySelector('#lightbox-img');
  const lbCaption = dialog.querySelector('#lightbox-caption');
  const lbClose = dialog.querySelector('.lightbox-close');
  let lastTrigger = null;

  const closeDialog = () => {
    if (dialog.open) dialog.close();
    if (lastTrigger) lastTrigger.focus();
  };

  lbClose.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });
  dialog.addEventListener('cancel', () => {
    if (lastTrigger) setTimeout(() => lastTrigger.focus(), 0);
  });

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      lastTrigger = btn;
      lbImg.src = btn.getAttribute('data-lightbox-src') || '';
      lbImg.alt = btn.getAttribute('data-lightbox-alt') || '';
      lbCaption.textContent = btn.getAttribute('data-lightbox-caption') || '';
      dialog.showModal();
      lbClose.focus();
    });
  });
})();
