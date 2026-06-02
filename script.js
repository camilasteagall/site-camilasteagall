const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

navLinks?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }
});

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

const modal = document.querySelector('.gallery-modal');
const modalTitle = document.querySelector('#modal-title');
const modalCopy = document.querySelector('#modal-copy');
const modalArt = document.querySelector('.modal-art');
const closeModal = document.querySelector('.modal-close');

const gradients = {
  copper: 'linear-gradient(140deg, #6d321f, #c47552, #d8a65f)',
  blonde: 'linear-gradient(140deg, #8d6031, #d8a65f, #fff8ee)',
  brunette: 'linear-gradient(140deg, #2c211d, #6d321f, #c47552)',
  styling: 'linear-gradient(140deg, #9a4b2f, #e3b48e, #f0ddc8)',
};

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    if (!(modal instanceof HTMLDialogElement)) return;

    modalTitle.textContent = item.dataset.title ?? '';
    modalCopy.textContent = item.dataset.copy ?? '';
    const gradientKey = [...item.classList].find((className) => gradients[className]);
    modalArt.style.background = gradients[gradientKey] ?? gradients.copper;
    modal.showModal();
  });
});

closeModal?.addEventListener('click', () => {
  if (modal instanceof HTMLDialogElement) {
    modal.close();
  }
});

modal?.addEventListener('click', (event) => {
  if (event.target === modal && modal instanceof HTMLDialogElement) {
    modal.close();
  }
});
