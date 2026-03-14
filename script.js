const toast = document.getElementById('toast');
const signInBtn = document.getElementById('signInBtn');
const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');
const faqItems = document.querySelectorAll('.faq-item');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

signInBtn.addEventListener('click', () => {
  showToast('Вход будет доступен после подключения бэкенда.');
});

emailForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  if (!email) {
    showToast('Введите email.');
    return;
  }

  showToast(`Отлично! ${email} добавлен для старта подписки.`);
  emailForm.reset();
});

faqItems.forEach((item) => {
  item.addEventListener('click', () => {
    const content = item.nextElementSibling;
    const opened = content.classList.contains('open');

    document.querySelectorAll('.faq-content').forEach((block) => block.classList.remove('open'));
    document.querySelectorAll('.faq-item span:last-child').forEach((icon) => {
      icon.textContent = '+';
    });

    if (!opened) {
      content.classList.add('open');
      item.querySelector('span:last-child').textContent = '×';
    }
  });
});
