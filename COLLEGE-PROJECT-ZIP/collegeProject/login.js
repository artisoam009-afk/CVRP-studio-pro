// script.js - Login Page wala
document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('signinForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const rememberMe = document.getElementById('rememberMe');
    const signinBtn = document.getElementById('signinBtn');
    const togglePassword = document.getElementById('togglePassword');

    // Toggle Password
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
    });

    // Form Submit - Login
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isEmailValid = validateEmail(emailInput.value);
        const isPasswordValid = validatePassword(passwordInput.value);
        
        if (isEmailValid && isPasswordValid) {
            signinBtn.textContent = 'Signing in...';
            signinBtn.disabled = true;
            
            setTimeout(function() {
                // Login state save karo
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', emailInput.value);
                localStorage.setItem('userName', emailInput.value.split('@')[0]);
                
                // Remember me
                if (rememberMe.checked) {
                    localStorage.setItem('savedEmail', emailInput.value);
                } else {
                    localStorage.removeItem('savedEmail');
                }
                
                // Dashboard par jao
                window.location.href = 'dashboard.html';
            }, 1500);
        }
    });

    // Validation Functions
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            emailError.textContent = 'Email is required';
            emailInput.style.borderColor = '#ef4444';
            return false;
        } else if (!emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email';
            emailInput.style.borderColor = '#ef4444';
            return false;
        } else {
            emailError.textContent = '';
            emailInput.style.borderColor = '#10b981';
            return true;
        }
    }

    function validatePassword(password) {
        if (!password) {
            passwordError.textContent = 'Password is required';
            passwordInput.style.borderColor = '#ef4444';
            return false;
        } else if (password.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters';
            passwordInput.style.borderColor = '#ef4444';
            return false;
        } else {
            passwordError.textContent = '';
            passwordInput.style.borderColor = '#10b981';
            return true;
        }
    }

    // Social Login
    document.getElementById('googleBtn')?.addEventListener('click', () => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', 'GoogleUser');
        window.location.href = 'dashboard.html';
    });
    
    document.getElementById('linkedinBtn')?.addEventListener('click', () => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', 'LinkedInUser');
        window.location.href = 'dashboard.html';
    });
    
    document.getElementById('githubBtn')?.addEventListener('click', () => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', 'GitHubUser');
        window.location.href = 'dashboard.html';
    });

    // Forgot Password
    document.querySelector('.forgot-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Password reset link sent! (Demo)');
    });

    // Create Account
    document.querySelector('.subtitle a')?.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Sign up page - Demo');
    });

    // Load saved email
    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }

    // Update time
    function updateTime() {
        const now = new Date();
        const timeElements = document.querySelectorAll('.status-bar span');
        if (timeElements.length >= 3) {
            timeElements[1].textContent = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
            timeElements[2].textContent = now.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' });
        }
    }
    updateTime();
    setInterval(updateTime, 60000);

    // ❌ YAHAN SE HATAYA - Auto redirect wala code
    // Ab login page pe hi rahega jab tak login na kare
});