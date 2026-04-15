// Authentication Module
const AuthSession = {
  login(email, name) {
    localStorage.setItem('authEmail', email);
    localStorage.setItem('authName', name);
    localStorage.setItem('authToken', 'session-' + Date.now());
  },
  
  logout() {
    localStorage.removeItem('authEmail');
    localStorage.removeItem('authName');
    localStorage.removeItem('authToken');
  },
  
  isLoggedIn() {
    return !!localStorage.getItem('authToken');
  },
  
  getEmail() {
    return localStorage.getItem('authEmail');
  },
  
  getName() {
    return localStorage.getItem('authName') || 'User';
  }
};

// Form Validation
const Validation = {
  isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },
  
  isStrongPassword(password) {
    return password.length >= 6;
  },
  
  passwordsMatch(pass1, pass2) {
    return pass1 === pass2 && pass1.length > 0;
  }
};

// Auth UI Functions
function switchTab(tab) {
  document.getElementById('formLogin').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('formSignup').style.display = tab === 'signup' ? 'block' : 'none';
  document.getElementById('tabLogin').className = tab === 'login' ? 'active' : '';
  document.getElementById('tabSignup').className = tab === 'signup' ? 'active' : '';
  document.getElementById('loginMsg').innerHTML = '';
  document.getElementById('signupMsg').innerHTML = '';
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPass').value;
  const msgDiv = document.getElementById('loginMsg');
  
  msgDiv.innerHTML = '';
  
  if (!email) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Please enter your email</div>';
    return;
  }
  if (!Validation.isValidEmail(email)) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Invalid email format</div>';
    return;
  }
  
  if (!password) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Please enter your password</div>';
    return;
  }
  
  if (email && password.length >= 1) {
    const name = email.split('@')[0];
    AuthSession.login(email, name);
    document.getElementById('greetingName').textContent = name;
    msgDiv.innerHTML = '<div class="success-msg">✅ Logging in...</div>';
    setTimeout(() => {
      showMainApp();
      loadDashboard();
    }, 800);
  }
}

function doSignup() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass = document.getElementById('signupPass').value;
  const passConfirm = document.getElementById('signupPassConfirm').value;
  const thalType = document.getElementById('thalType').value;
  const msgDiv = document.getElementById('signupMsg');
  
  msgDiv.innerHTML = '';
  
  if (!name) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Please enter your full name</div>';
    return;
  }
  if (name.length < 3) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Name must be at least 3 characters</div>';
    return;
  }
  
  if (!email) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Please enter your email</div>';
    return;
  }
  if (!Validation.isValidEmail(email)) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Invalid email format</div>';
    return;
  }
  
  if (!pass) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Please create a password</div>';
    return;
  }
  if (!Validation.isStrongPassword(pass)) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Password must be at least 6 characters</div>';
    return;
  }
  
  if (!passConfirm) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Please confirm your password</div>';
    return;
  }
  if (!Validation.passwordsMatch(pass, passConfirm)) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Passwords do not match</div>';
    return;
  }
  
  if (!thalType) {
    msgDiv.innerHTML = '<div class="error-msg">❌ Please select your thalassemia type</div>';
    return;
  }
  
  AuthSession.login(email, name);
  msgDiv.innerHTML = '<div class="success-msg">✅ Account created! Logging in...</div>';
  
  document.getElementById('signupName').value = '';
  document.getElementById('signupEmail').value = '';
  document.getElementById('signupPass').value = '';
  document.getElementById('signupPassConfirm').value = '';
  document.getElementById('thalType').value = '';
  
  setTimeout(() => {
    document.getElementById('pName').value = name;
    document.getElementById('pEmail').value = email;
    document.getElementById('pThalType').value = thalType;
    document.getElementById('greetingName').textContent = name;
    showMainApp();
    loadDashboard();
  }, 800);
}

function doLogout() {
  if (confirm('Are you sure you want to log out?')) {
    AuthSession.logout();
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPass').value = '';
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPass').value = '';
    document.getElementById('signupPassConfirm').value = '';
    document.getElementById('thalType').value = '';
    switchTab('login');
    document.getElementById('loginMsg').innerHTML = '<div class="success-msg">✅ Logged out successfully</div>';
    setTimeout(() => {
      document.getElementById('loginMsg').innerHTML = '';
    }, 2000);
  }
}

function showMainApp() {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'flex';
}
