const form = document.getElementById('loginForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const roleSelected = document.getElementById('Selection').value;

  const users = JSON.parse(localStorage.getItem('users')) || [];

  const user = users.find(u => u.email === email);

  if (!user) {
    alert('User not found');
    return;
  }

  localStorage.setItem('session', JSON.stringify(user));

  if (user.role === 'admin') {
    window.location.href = 'admin.html';
  } else {
    window.location.href = 'menu.html';
  }
});




const LoginView = document.getElementById('Login');
const registerView = document.getElementById('register-User');

document.getElementById('register-User').addEventListener('click', (e) => {
    e.preventDefault();

    LoginView.style.display = 'none'; 
    registerView.style.display = 'block';

});

document.getElementById('go-login').addEventListener('click', (e) => {
    e.preventDefault();

    LoginView.style.display = 'none';
    registerView.style.display = 'block';
});

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    if (!name || !email || !password) {
        alert ('complete all field');
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    const exists = users.some(user => user.email === email);
    if (exists) {
        alert('the email already exists');
        return;
    }

    const newUsers = {
        id: Date.now(),
        name,
        email,
        password,
        role: 'user'
    };

    users.push(newUsers);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Account created succesfolly');
    registerView.style.display = 'none';
    LoginView.style.display = 'block';
})