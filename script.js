const form = document.querySelector('.waitlist-form');
const message = document.querySelector('.form-message');
const year = document.querySelector('#year');

year.textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = new FormData(form).get('email') || document.querySelector('#email').value;

  if (!email || !String(email).includes('@')) {
    message.textContent = 'Please enter a valid email address.';
    return;
  }

  message.textContent = 'You are on the list. Welcome to HUSTL3RS 🚀';
  form.reset();
});
