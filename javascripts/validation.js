function emailValidation() {
  const form = document.getElementById('form');
  const emailConfirm = document.getElementById('email_confirm');
  const email = document.getElementById('email');

  emailConfirm.addEventListener('input', () => {
    if (email.value !== emailConfirm.value) {
      if (!document.getElementById('email_error')) {
        const element = document.createElement('p');
        element.id = 'email_error';
        element.innerText = "Emails do not match";
        element.style.color = '#d14539';
        emailConfirm.parentNode.appendChild(element);
        emailConfirm.style.backgroundColor = 'rgba(230,169,171,.5)';
      }
    } else {
      const element = document.getElementById('email_error');
      if (element) {
        element.parentNode.removeChild(element);
        emailConfirm.style.backgroundColor = '';
      }
    }
  });

  form.addEventListener('submit', e => {
    if (email.value !== emailConfirm.value) {
      e.preventDefault();
    }
  });
};

window.onload = emailValidation;