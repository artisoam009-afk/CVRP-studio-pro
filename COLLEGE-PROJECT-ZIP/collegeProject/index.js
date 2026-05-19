// index.js - Landing Page Functionality

// ==================== GLOBAL APP STATE ====================
const AppState = {
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    userEmail: localStorage.getItem('userEmail') || null,
    userName: localStorage.getItem('userName') || null
};

// ==================== AUTHENTICATION MODAL ====================
const Auth = {
    showLoginModal: function() {
        // Create modal if not exists
        if (!document.getElementById('loginModal')) {
            this.createModal();
        }
        document.getElementById('loginModal').style.display = 'flex';
    },

    createModal: function() {
        const modalHTML = `
            <div class="modal-overlay" id="loginModal" style="display: none;">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2>Sign In to My CV Studio Pro</h2>
                        <button class="modal-close" onclick="Auth.hideModal()">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="social-login">
                            <button class="social-btn google" onclick="Auth.socialLogin('Google')">
                                <i class="fab fa-google"></i> Continue with Google
                            </button>
                            <button class="social-btn linkedin" onclick="Auth.socialLogin('LinkedIn')">
                                <i class="fab fa-linkedin-in"></i> Continue with LinkedIn
                            </button>
                            <button class="social-btn github" onclick="Auth.socialLogin('GitHub')">
                                <i class="fab fa-github"></i> Continue with GitHub
                            </button>
                        </div>
                        <div class="divider">
                            <span>or continue with email</span>
                        </div>
                        <form id="modalLoginForm" onsubmit="Auth.handleLogin(event)">
                            <div class="form-group">
                                <label>Email Address</label>
                                <input type="email" id="modalEmail" placeholder="Enter your email" required>
                            </div>
                            <div class="form-group">
                                <label>Password</label>
                                <input type="password" id="modalPassword" placeholder="Enter your password" required>
                                <small>Password must be at least 6 characters</small>
                            </div>
                            <div class="form-options">
                                <label class="checkbox">
                                    <input type="checkbox" id="modalRemember"> Remember me
                                </label>
                                <a href="#" onclick="Auth.forgotPassword()">Forgot Password?</a>
                            </div>
                            <button type="submit" class="modal-login-btn">Sign In</button>
                        </form>
                        <p class="modal-footer-text">
                            Don't have an account? <a href="#" onclick="Auth.showSignup()">Create free account</a>
                        </p>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    hideModal: function() {
        document.getElementById('loginModal').style.display = 'none';
    },

    handleLogin: function(event) {
        event.preventDefault();
        
        const email = document.getElementById('modalEmail').value;
        const password = document.getElementById('modalPassword').value;
        const remember = document.getElementById('modalRemember').checked;

        // Validation
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }

        // Show loading
        const btn = event.target.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Signing in...';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Save to localStorage
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', email.split('@')[0]);
            
            if (remember) {
                localStorage.setItem('savedEmail', email);
            }

            // Update app state
            AppState.isLoggedIn = true;
            AppState.userEmail = email;
            AppState.userName = email.split('@')[0];

            // Update UI
            this.updateUIAfterLogin();
            
            // Hide modal
            this.hideModal();

            // Show success message
            alert(`Welcome back, ${email.split('@')[0]}! 🎉`);

            // Reset button
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    },

    socialLogin: function(provider) {
        alert(`Signing in with ${provider}...`);
        
        setTimeout(() => {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', provider + 'User');
            localStorage.setItem('userEmail', `user@${provider.toLowerCase()}.com`);
            
            AppState.isLoggedIn = true;
            this.updateUIAfterLogin();
            this.hideModal();
            
            alert(`Successfully signed in with ${provider}!`);
        }, 1000);
    },

    forgotPassword: function() {
        alert('Password reset link will be sent to your email!');
    },

    showSignup: function() {
        alert('Sign up form will open here!');
    },

    logout: function() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            // Keep saved email if exists
            AppState.isLoggedIn = false;
            this.updateUIForLogout();
            
            // Refresh page
            window.location.reload();
        }
    },

    updateUIAfterLogin: function() {
        // Update navigation
        const navLinks = document.getElementById('navLinks');
        const loginBtn = navLinks.querySelector('.login-btn');
        
        if (loginBtn) {
            loginBtn.innerHTML = `<i class="fas fa-user"></i> ${AppState.userName}`;
            loginBtn.href = 'dashboard.html';
            loginBtn.onclick = null;
        }

        // Add logout button if not exists
        if (!document.getElementById('logoutBtn')) {
            const logoutBtn = document.createElement('a');
            logoutBtn.href = '#';
            logoutBtn.id = 'logoutBtn';
            logoutBtn.className = 'nav-btn btn';
            logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                this.logout();
            };
            navLinks.appendChild(logoutBtn);
        }
    },

    updateUIForLogout: function() {
        const navLinks = document.getElementById('navLinks');
        const loginBtn = navLinks.querySelector('.login-btn');
        
        if (loginBtn) {
            loginBtn.innerHTML = 'Sign In';
            loginBtn.href = '#';
            loginBtn.onclick = (e) => {
                e.preventDefault();
                this.showLoginModal();
            };
        }

        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.remove();
        }
    }
};

// ==================== NAVIGATION ====================
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
    
    const icon = document.querySelector('.menu-toggle i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// ==================== SMOOTH SCROLLING ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#" or empty
        if (href === '#' || href === '') return;
        
        // Skip if it's a modal trigger or special link
        if (this.classList.contains('login-btn') || this.classList.contains('nav-btn')) return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                toggleMenu();
            }
        }
    });
});

// ==================== STICKY NAVIGATION ====================
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==================== TESTIMONIALS SLIDER ====================
const Testimonials = {
    currentIndex: 0,
    testimonials: [
        {
            text: "My CV Studio Pro helped me create a professional resume in minutes. Within two weeks, I got three interview calls and landed my dream job!",
            author: "Sarah Johnson",
            position: "Software Engineer at Google",
            icon: "fas fa-user-tie"
        },
        {
            text: "The AI suggestions are amazing! It helped me optimize my resume for ATS and I got responses from top companies within a week.",
            author: "Michael Chen",
            position: "Product Manager at Microsoft",
            icon: "fas fa-user-astronaut"
        },
        {
            text: "Best resume builder I've ever used. The templates are beautiful and the live preview feature saved me so much time.",
            author: "Priya Patel",
            position: "UX Designer at Adobe",
            icon: "fas fa-user-ninja"
        }
    ],

    init: function() {
        this.render();
        // Auto slide every 5 seconds
        setInterval(() => this.next(), 5000);
    },

    render: function() {
        const slider = document.querySelector('.testimonials-slider');
        if (!slider) return;

        const t = this.testimonials[this.currentIndex];
        slider.innerHTML = `
            <div class="testimonial-card fade-in">
                <div class="testimonial-image">
                    <i class="${t.icon}"></i>
                </div>
                <p class="testimonial-text">"${t.text}"</p>
                <div class="testimonial-author">${t.author}</div>
                <div class="testimonial-position">${t.position}</div>
                <div class="testimonial-dots">
                    ${this.testimonials.map((_, i) => 
                        `<span class="dot ${i === this.currentIndex ? 'active' : ''}" onclick="Testimonials.goTo(${i})"></span>`
                    ).join('')}
                </div>
            </div>
        `;
    },

    next: function() {
        this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
        this.render();
    },

    prev: function() {
        this.currentIndex = (this.currentIndex - 1 + this.testimonials.length) % this.testimonials.length;
        this.render();
    },

    goTo: function(index) {
        this.currentIndex = index;
        this.render();
    }
};

// ==================== PRICING BUTTONS ====================
document.querySelectorAll('.pricing-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.pricing-card');
        const plan = card.querySelector('h3').textContent;
        
        if (!AppState.isLoggedIn) {
            Auth.showLoginModal();
            setTimeout(() => {
                alert(`Please sign in to subscribe to ${plan} plan!`);
            }, 100);
        } else {
            alert(`Redirecting to ${plan} plan checkout...`);
        }
    });
});

// ==================== TEMPLATE BUTTONS ====================
document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (!AppState.isLoggedIn) {
            Auth.showLoginModal();
            setTimeout(() => {
                alert('Please sign in to use templates!');
            }, 100);
        } else {
            const url = this.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
            if (url) {
                window.location.href = url;
            }
        }
    });
});

// ==================== "Build CV & Resume" BUTTON ====================
document.querySelectorAll('[onclick*="Auth.showLoginModal"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        if (!AppState.isLoggedIn) {
            Auth.showLoginModal();
        } else {
            window.location.href = 'builder.html';
        }
    });
});

// ==================== SIGN IN BUTTON ====================
document.querySelectorAll('.login-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        if (!AppState.isLoggedIn) {
            Auth.showLoginModal();
        } else {
            window.location.href = 'login.html';
        }
    });
});

// ==================== SCROLL REVEAL ANIMATIONS ====================
const revealElements = document.querySelectorAll('.feature-card, .template-card, .step, .pricing-card');

const revealOnScroll = function() {
    for (let el of revealElements) {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('revealed');
        }
    }
};

window.addEventListener('scroll', revealOnScroll);

// ==================== LOADER / PAGE TRANSITION ====================
window.addEventListener('load', function() {
    // Remove any loader if exists
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
    
    // Initialize components
    Testimonials.init();
    revealOnScroll();
    
    // Check if user is already logged in
    if (AppState.isLoggedIn) {
        Auth.updateUIAfterLogin();
    }
    
    // Animate stats numbers
    animateStats();
});

// ==================== ANIMATE STATS ====================
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = stat.textContent;
        const num = parseInt(target);
        
        if (!isNaN(num)) {
            let current = 0;
            const increment = num / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= num) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + (target.includes('K') ? 'K+' : target.includes('★') ? '★' : '%');
                }
            }, 30);
        }
    });
}

// ==================== BACK TO TOP BUTTON ====================
const backToTop = document.createElement('button');
backToTop.id = 'backToTop';
backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
document.body.appendChild(backToTop);

window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

// ==================== ADDITIONAL CSS FOR MODAL ====================
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s;
    }

    .modal-container {
        background: white;
        border-radius: 20px;
        width: 90%;
        max-width: 450px;
        max-height: 90vh;
        overflow-y: auto;
        animation: slideUp 0.3s;
    }

    .modal-header {
        padding: 20px 24px;
        border-bottom: 1px solid #e5e7eb;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .modal-header h2 {
        font-size: 20px;
        color: #1f2937;
        margin: 0;
    }

    .modal-close {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #6b7280;
        transition: all 0.3s;
    }

    .modal-close:hover {
        color: #ef4444;
        transform: scale(1.1);
    }

    .modal-body {
        padding: 24px;
    }

    .social-login {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-bottom: 20px;
    }

    .social-btn {
        padding: 12px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        background: white;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        transition: all 0.3s;
    }

    .social-btn.google:hover {
        background: #f1f5f9;
        border-color: #ea4335;
        color: #ea4335;
    }

    .social-btn.linkedin:hover {
        background: #f1f5f9;
        border-color: #0077b5;
        color: #0077b5;
    }

    .social-btn.github:hover {
        background: #f1f5f9;
        border-color: #333;
        color: #333;
    }

    .divider {
        position: relative;
        text-align: center;
        margin: 24px 0;
    }

    .divider::before,
    .divider::after {
        content: '';
        position: absolute;
        top: 50%;
        width: calc(50% - 80px);
        height: 1px;
        background: #e5e7eb;
    }

    .divider::before {
        left: 0;
    }

    .divider::after {
        right: 0;
    }

    .divider span {
        background: white;
        padding: 0 12px;
        color: #6b7280;
        font-size: 13px;
    }

    .modal-body .form-group {
        margin-bottom: 16px;
    }

    .modal-body .form-group label {
        display: block;
        font-size: 13px;
        font-weight: 500;
        color: #374151;
        margin-bottom: 4px;
    }

    .modal-body .form-group input {
        width: 100%;
        padding: 10px 12px;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        font-size: 14px;
    }

    .modal-body .form-group input:focus {
        outline: none;
        border-color: #4f46e5;
        box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
    }

    .modal-body .form-group small {
        display: block;
        font-size: 11px;
        color: #9ca3af;
        margin-top: 4px;
    }

    .form-options {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 16px 0;
    }

    .checkbox {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: #4b5563;
        cursor: pointer;
    }

    .modal-login-btn {
        width: 100%;
        padding: 12px;
        background: linear-gradient(135deg, #4f46e5, #7c3aed);
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.3s;
    }

    .modal-login-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 16px rgba(79, 70, 229, 0.3);
    }

    .modal-login-btn:disabled {
        opacity: 0.7;
        cursor: not-allowed;
        transform: none;
    }

    .modal-footer-text {
        text-align: center;
        font-size: 13px;
        color: #6b7280;
        margin-top: 20px;
    }

    .modal-footer-text a {
        color: #4f46e5;
        text-decoration: none;
        font-weight: 500;
    }

    .modal-footer-text a:hover {
        text-decoration: underline;
    }

    .testimonial-dots {
        display: flex;
        justify-content: center;
        gap: 8px;
        margin-top: 16px;
    }

    .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #d1d5db;
        cursor: pointer;
        transition: all 0.3s;
    }

    .dot.active {
        width: 24px;
        border-radius: 4px;
        background: #4f46e5;
    }

    #backToTop {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 45px;
        height: 45px;
        background: linear-gradient(135deg, #4f46e5, #7c3aed);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s;
        z-index: 99;
        box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
    }

    #backToTop.show {
        opacity: 1;
        visibility: visible;
    }

    #backToTop:hover {
        transform: translateY(-5px);
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes slideUp {
        from {
            transform: translateY(50px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
`;

document.head.appendChild(modalStyles);

console.log('✅ Landing page JS loaded successfully!');