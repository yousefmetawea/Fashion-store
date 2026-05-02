// ─── AUTH HELPERS ───────────────────────────────────────────

function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}

function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function setCurrentUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'signin.html';
}

// ─── PROTECT PAGES ──────────────────────────────────────────
// Call this at the top of any page that requires login
function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'signin.html';
  }
  return user;
}

// ─── SIGNUP ─────────────────────────────────────────────────
function handleSignup(e) {
  e.preventDefault();

  const name     = document.getElementById('name').value.trim();
  const email    = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const msgEl    = document.getElementById('msg');

  // Basic validation
  if (!name || !email || !password) {
    showMsg(msgEl, 'Please fill in all fields.', 'error');
    return;
  }

  if (password.length < 6) {
    showMsg(msgEl, 'Password must be at least 6 characters.', 'error');
    return;
  }

  const users = getUsers();

  // Check if email already registered
  const exists = users.find(u => u.email === email);
  if (exists) {
    showMsg(msgEl, 'This email is already registered.', 'error');
    return;
  }

  // Save new user
  const newUser = { name, email, password };
  users.push(newUser);
  saveUsers(users);

  showMsg(msgEl, 'Account created! Redirecting...', 'success');

  setTimeout(() => {
    window.location.href = 'signin.html';
  }, 1500);
}

// ─── SIGNIN ─────────────────────────────────────────────────
function handleSignin(e) {
  e.preventDefault();

  const email    = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const msgEl    = document.getElementById('msg');

  if (!email || !password) {
    showMsg(msgEl, 'Please fill in all fields.', 'error');
    return;
  }

  const users = getUsers();
  const user  = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showMsg(msgEl, 'Invalid email or password.', 'error');
    return;
  }

  setCurrentUser(user);
  showMsg(msgEl, `Welcome back, ${user.name}! Redirecting...`, 'success');

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
}

// ─── UPDATE NAV ─────────────────────────────────────────────
function updateNav() {
  const user       = getCurrentUser();
  const authBtns   = document.getElementById('authBtns');
  const userInfo   = document.getElementById('userInfo');
  const userName   = document.getElementById('userName');

  if (!authBtns) return;

  if (user) {
    authBtns.classList.add('hidden');
    userInfo.classList.remove('hidden');
    if (userName) userName.textContent = user.name;
  } else {
    authBtns.classList.remove('hidden');
    userInfo.classList.add('hidden');
  }
}

// ─── SHOW MESSAGE ────────────────────────────────────────────
function showMsg(el, text, type) {
  el.textContent = text;
  el.className = `msg ${type} show`;
}
