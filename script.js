const body = document.body;

const reserveModal = document.getElementById('reserveModal');
const reserveForm = document.querySelector('.reserve-form');
const successState = document.querySelector('.success-state');
const lightbox = document.getElementById('galleryLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');

function openModal() {
  reserveModal.classList.add('is-open');
  reserveModal.setAttribute('aria-hidden', 'false');
  body.classList.add('no-scroll');
}

function closeModal() {
  reserveModal.classList.remove('is-open');
  reserveModal.setAttribute('aria-hidden', 'true');
  body.classList.remove('no-scroll');
  successState.hidden = true;
  reserveForm.hidden = false;
  reserveForm.reset();
}

function openLightbox(src, title) {
  lightboxImage.src = src;
  lightboxCaption.textContent = title || '';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  body.classList.add('no-scroll');
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  body.classList.remove('no-scroll');
}

document.querySelectorAll('[data-open-reserve], [data-open-event]').forEach((button) => {
  button.addEventListener('click', openModal);
});

document.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', closeModal);
});

document.querySelectorAll('.gallery-trigger').forEach((button) => {
  button.addEventListener('click', () => {
    openLightbox(button.dataset.gallerySrc, button.dataset.galleryTitle);
  });
});

document.querySelectorAll('[data-close-lightbox]').forEach((button) => {
  button.addEventListener('click', closeLightbox);
});

reserveForm.addEventListener('submit', (event) => {
  event.preventDefault();
  reserveForm.hidden = true;
  successState.hidden = false;
});

document.querySelectorAll('.pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const filter = pill.dataset.filter;

    document.querySelectorAll('.pill').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });

    pill.classList.add('active');
    pill.setAttribute('aria-selected', 'true');

    document.querySelectorAll('.menu-panel').forEach((panel) => {
      const categories = panel.dataset.category.split(' ');
      const visible = filter === 'all' || categories.includes(filter);
      panel.hidden = !visible;
    });
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (reserveModal.classList.contains('is-open')) closeModal();
    if (lightbox.classList.contains('is-open')) closeLightbox();
  }
});