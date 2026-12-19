const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

document.querySelectorAll('.filter-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((item) => item.classList.toggle('active', item === button));
    document.querySelectorAll('.work-card').forEach((card) => {
      card.hidden = filter !== 'All' && card.dataset.category !== filter;
    });
  });
});

const copyButton = document.querySelector('.copy-email');
const copyFeedback = document.querySelector('.copy-feedback');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const email = copyButton.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = 'Copied!';
    } catch (error) {
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.position = 'absolute';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      copyFeedback.textContent = copied ? 'Copied!' : 'Please copy the email manually.';
    }
    window.setTimeout(() => { copyFeedback.textContent = ''; }, 2500);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
