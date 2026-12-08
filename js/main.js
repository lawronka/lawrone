document.addEventListener('DOMContentLoaded', () => {
  //зміна стилю елементів за класом .book-card
  const bookCards = document.querySelectorAll('.book-card');
  bookCards.forEach((card) => {
    card.style.borderTop = '3px solid var(--accent-rose)';
  });

  //додавання нового елемента в кінець <main>
  const mainEl = document.querySelector('main');
  if (mainEl) {
    const infoNote = document.createElement('p');
    infoNote.className = 'dynamic-note';
    infoNote.textContent = 'Усі видання «Lawrone» друкуються лімітованим тиражем в Україні.';
    mainEl.append(infoNote);
  }

  // поточна дата у футері
  const footerEl = document.querySelector('footer');
  if (footerEl) {
    const dateEl = document.createElement('p');
    dateEl.className = 'footer-date';
    const today = new Date().toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    dateEl.textContent = `Сьогодні: ${today}`;
    footerEl.append(dateEl);
  }

  //акордеон "Показати більше"
  const moreBtn = document.getElementById('more-btn');
  const moreContent = document.getElementById('more-content');
  if (moreBtn && moreContent) {
    moreBtn.addEventListener('click', () => {
      const isHidden = moreContent.hasAttribute('hidden');
      if (isHidden) {
        moreContent.removeAttribute('hidden');
        moreBtn.textContent = 'Приховати';
      } else {
        moreContent.setAttribute('hidden', '');
        moreBtn.textContent = 'Показати більше';
      }
    });
  }

  //  переключник теми + збереження у localStorage
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('lawrone-theme');

  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    if (themeBtn) themeBtn.textContent = 'Темна тема';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light-theme');
      localStorage.setItem('lawrone-theme', isLight ? 'light' : 'dark');
      themeBtn.textContent = isLight ? 'Темна тема' : 'Світла тема';
    });
  }

  // підсвітка меню навігації при наведенні через JS-клас
  const navLinks = document.querySelectorAll('header nav a');
  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      link.classList.add('nav-hover');
    });
    link.addEventListener('mouseleave', () => {
      link.classList.remove('nav-hover');
    });
  });

  // зміна розміру шрифту клавішами ArrowUp / ArrowDown
  let baseFontSize = 16;
  document.addEventListener('keydown', (event) => {
    const tag = document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      baseFontSize = Math.min(22, baseFontSize + 1);
      document.documentElement.style.fontSize = `${baseFontSize}px`;
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      baseFontSize = Math.max(12, baseFontSize - 1);
      document.documentElement.style.fontSize = `${baseFontSize}px`;
    }
  });

  // обробка форми, клієнтська JS-валідація та збереження імені в localStorage
  const form = document.querySelector('form');
  if (form) {
    const nameInput = form.querySelector('#fullname, input[type="text"]');
    const emailInput = form.querySelector('#email, input[type="email"]');
    const phoneInput = form.querySelector('#phone, input[type="tel"]');
    const topicSelect = form.querySelector('select');
    const messageInput = form.querySelector('#message, textarea');
    const consentBox = form.querySelector('input[type="checkbox"]');

    const statusBox = document.createElement('div');
    statusBox.className = 'form-status';
    form.append(statusBox);

    const savedName = localStorage.getItem('lawrone-user-name');
    if (savedName && nameInput) {
      nameInput.value = savedName;
    }

    const getErrorNode = (field) => {
      const wrapper = field.closest('div') || field.parentElement;
      let err = wrapper.querySelector('.error-msg');
      if (!err) {
        err = document.createElement('small');
        err.className = 'error-msg';
        wrapper.append(err);
      }
      return err;
    };

    const setFieldState = (field, message) => {
      const err = getErrorNode(field);
      if (message) {
        field.classList.add('input-error');
        field.classList.remove('input-valid');
        err.textContent = message;
        err.classList.add('visible');
        return false;
      } else {
        field.classList.remove('input-error');
        field.classList.add('input-valid');
        err.classList.remove('visible');
        return true;
      }
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      statusBox.className = 'form-status';
      statusBox.textContent = '';

      let isValid = true;

      if (nameInput) {
        const val = nameInput.value.trim();
        if (val.length < 3) {
          isValid = setFieldState(nameInput, "Ім'я має містити щонайменше 3 символи.");
        } else {
          setFieldState(nameInput, '');
        }
      }

      if (emailInput) {
        const val = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val)) {
          isValid = setFieldState(emailInput, 'Введіть коректний email (має містити @ та домен).');
        } else {
          setFieldState(emailInput, '');
        }
      }

      if (phoneInput) {
        const val = phoneInput.value.trim();
        if (!/^\d{10}$/.test(val)) {
          isValid = setFieldState(phoneInput, 'Номер телефону має складатися рівно з 10 цифр.');
        } else {
          setFieldState(phoneInput, '');
        }
      }

      if (messageInput) {
        const val = messageInput.value.trim();
        if (val.length < 10) {
          isValid = setFieldState(messageInput, 'Повідомлення має містити не менше 10 символів.');
        } else {
          setFieldState(messageInput, '');
        }
      }

      if (consentBox && !consentBox.checked) {
        isValid = false;
        statusBox.className = 'form-status error';
        statusBox.textContent = 'Підтвердіть згоду на обробку персональних даних.';
      }

      if (!isValid) {
        if (!statusBox.textContent) {
          statusBox.className = 'form-status error';
          statusBox.textContent = 'Перевірте виділені поля форми та виправте помилки.';
        }
        return;
      }

      const formData = {
        name: nameInput ? nameInput.value.trim() : '',
        email: emailInput ? emailInput.value.trim() : '',
        phone: phoneInput ? phoneInput.value.trim() : '',
        topic: topicSelect ? topicSelect.value : '',
        message: messageInput ? messageInput.value.trim() : ''
      };

      console.log('Дані форми Lawrone:', formData);
      if (formData.name) {
        localStorage.setItem('lawrone-user-name', formData.name);
      }

      form.reset();
      form.querySelectorAll('.input-valid, .input-error').forEach((el) => {
        el.classList.remove('input-valid', 'input-error');
      });

      statusBox.className = 'form-status success';
      statusBox.textContent = 'Форма успішно надіслана!';
    });
  }
});