// dashboard.js - Complete Functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== CHECK LOGIN ====================
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'dashboard.html';
        return;
    }

    // ==================== DOM ELEMENTS ====================
    const mainContent = document.getElementById('mainContent');
    const navItems = document.querySelectorAll('.nav-item');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const logoutBtn = document.getElementById('logoutBtn');

    // ==================== USER INFO ====================
    const userEmail = localStorage.getItem('userEmail') || 'artisom009@gmail.com';
    const userName = localStorage.getItem('userName') || 'Arti Soam';
    
    document.getElementById('displayName').textContent = userName;
    document.getElementById('displayEmail').textContent = userEmail;
    
    // Avatar initials
    const avatar = document.getElementById('userAvatar');
    avatar.textContent = userName.split(' ').map(n => n[0]).join('').toUpperCase();

    // ==================== PAGES CONTENT ====================
    const pages = {
        dashboard: `
            <div class="dashboard-page">
                <div class="welcome-section">
                    <h1 class="welcome-title">Welcome back, ${userName.split(' ')[0]}! 👋</h1>
                    <p class="welcome-subtitle">Your career journey continues here. Ready to create something amazing?</p>
                    
                    <div class="quick-stats">
                        <div class="stat-card" onclick="alert('Viewing all resumes')">
                            <div class="stat-icon">📄</div>
                            <div class="stat-label">Total Resumes</div>
                            <div class="stat-value">12</div>
                        </div>
                        <div class="stat-card" onclick="alert('Analytics dashboard opening')">
                            <div class="stat-icon">👁️</div>
                            <div class="stat-label">Profile Views</div>
                            <div class="stat-value">1,234</div>
                        </div>
                        <div class="stat-card" onclick="alert('Interview scheduled')">
                            <div class="stat-icon">🎯</div>
                            <div class="stat-label">Interviews</div>
                            <div class="stat-value">8</div>
                        </div>
                    </div>
                </div>

                <div class="recent-section">
                    <div class="section-header">
                        <h2><span>📋</span> Recent Resumes</h2>
                        <span class="view-all" onclick="loadPage('resumes')">View All →</span>
                    </div>
                    
                    <div class="resume-grid">
                        ${generateResumeCards()}
                    </div>
                </div>

                <div class="recent-section">
                    <div class="section-header">
                        <h2><span>⚡</span> Quick Actions</h2>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                        <div class="stat-card" onclick="createNewResume()" style="background: linear-gradient(135deg, #667eea, #764ba2); color: white;">
                            <div style="font-size: 24px; margin-bottom: 10px;">✨</div>
                            <div style="font-weight: 600;">Create New Resume</div>
                        </div>
                        <div class="stat-card" onclick="alert('Opening templates gallery')" style="background: linear-gradient(135deg, #f093fb, #f5576c); color: white;">
                            <div style="font-size: 24px; margin-bottom: 10px;">🎨</div>
                            <div style="font-weight: 600;">Browse Templates</div>
                        </div>
                        <div class="stat-card" onclick="alert('AI Assistant is ready!')" style="background: linear-gradient(135deg, #4facfe, #00f2fe); color: white;">
                            <div style="font-size: 24px; margin-bottom: 10px;">🤖</div>
                            <div style="font-weight: 600;">AI Suggestions</div>
                        </div>
                    </div>
                </div>
            </div>
        `,

        resumes: `
            <div class="resumes-page">
                <div class="page-header">
                    <h1><span>📄</span> My Resumes</h1>
                    <button class="create-btn" onclick="createNewResume()">
                        <span>➕</span> Create New Resume
                    </button>
                </div>
                
                <div class="resumes-list">
                    ${generateFullResumeList()}
                </div>
            </div>
        `,

        analytics: `
            <div class="analytics-page">
                <div class="page-header">
                    <h1><span>📈</span> Analytics</h1>
                </div>
                
                <div class="analytics-grid">
                    <div class="analytics-card">
                        <h3>Profile Views</h3>
                        <div class="chart-placeholder">📊 Chart: 1,234 views this month</div>
                    </div>
                    <div class="analytics-card">
                        <h3>Resume Downloads</h3>
                        <div class="chart-placeholder">📊 Chart: 567 downloads</div>
                    </div>
                    <div class="analytics-card">
                        <h3>Interview Calls</h3>
                        <div class="chart-placeholder">📊 Chart: 23 interviews</div>
                    </div>
                    <div class="analytics-card">
                        <h3>Application Success</h3>
                        <div class="chart-placeholder">📊 Chart: 78% success rate</div>
                    </div>
                </div>
            </div>
        `,

        calendar: `
            <div class="calendar-page">
                <div class="page-header">
                    <h1><span>📅</span> Calendar</h1>
                </div>
                
                <div class="calendar-header">
                    <button class="create-btn" style="padding: 8px 16px;" onclick="alert('Previous month')">◀ Prev</button>
                    <h2>${new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                    <button class="create-btn" style="padding: 8px 16px;" onclick="alert('Next month')">Next ▶</button>
                </div>
                
                <div class="calendar-grid">
                    ${generateCalendar()}
                </div>
                
                <div style="margin-top: 20px;">
                    <div class="analytics-card">
                        <h3>Upcoming Events</h3>
                        <div class="message-thread" onclick="alert('Interview scheduled')">
                            <div class="message-avatar">📞</div>
                            <div class="message-info">
                                <div class="message-sender">Interview with Google</div>
                                <div class="message-preview">Tomorrow at 2:00 PM</div>
                            </div>
                        </div>
                        <div class="message-thread" onclick="alert('Resume deadline')">
                            <div class="message-avatar">📝</div>
                            <div class="message-info">
                                <div class="message-sender">Resume Review</div>
                                <div class="message-preview">Friday at 11:00 AM</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `,

        messages: `
            <div class="messages-page">
                <div class="page-header">
                    <h1><span>💬</span> Messages</h1>
                    <button class="create-btn" onclick="alert('New message composer')">
                        <span>✏️</span> New Message
                    </button>
                </div>
                
                <div class="messages-list">
                    ${generateMessages()}
                </div>
            </div>
        `,

        reports: `
            <div class="reports-page">
                <div class="page-header">
                    <h1><span>📊</span> Reports</h1>
                    <button class="create-btn" onclick="alert('Generating new report...')">
                        <span>📥</span> Generate Report
                    </button>
                </div>
                
                <div class="reports-grid">
                    <div class="report-card" onclick="alert('Monthly report downloaded')">
                        <div class="report-icon">📈</div>
                        <div class="report-title">Monthly Performance</div>
                        <div class="report-date">March 2026</div>
                    </div>
                    <div class="report-card" onclick="alert('Resume analytics report')">
                        <div class="report-icon">📊</div>
                        <div class="report-title">Resume Analytics</div>
                        <div class="report-date">Updated today</div>
                    </div>
                    <div class="report-card" onclick="alert('Application report')">
                        <div class="report-icon">🎯</div>
                        <div class="report-title">Job Applications</div>
                        <div class="report-date">Last 30 days</div>
                    </div>
                    <div class="report-card" onclick="alert('Skills report')">
                        <div class="report-icon">💡</div>
                        <div class="report-title">Skills Assessment</div>
                        <div class="report-date">Recommended</div>
                    </div>
                </div>
            </div>
        `,

        settings: `
            <div class="settings-page">
                <div class="page-header">
                    <h1><span>⚙️</span> Settings</h1>
                </div>
                
                <div class="settings-tabs">
                    <div class="settings-tab active" onclick="showSettingsTab('account')">Account</div>
                    <div class="settings-tab" onclick="showSettingsTab('privacy')">Privacy</div>
                    <div class="settings-tab" onclick="showSettingsTab('notifications')">Notifications</div>
                </div>
                
                <div class="settings-panel" id="accountSettings">
                    <div class="setting-item">
                        <div class="setting-info">
                            <h4>Email Notifications</h4>
                            <p>Receive updates about your resumes</p>
                        </div>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <h4>Dark Mode</h4>
                            <p>Toggle dark/light theme</p>
                        </div>
                        <label class="switch">
                            <input type="checkbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <h4>Language</h4>
                            <p>English (US)</p>
                        </div>
                        <button class="create-btn" style="padding: 6px 12px;" onclick="alert('Language options')">Change</button>
                    </div>
                </div>
                
                <div class="settings-panel" id="privacySettings" style="display: none;">
                    <div class="setting-item">
                        <div class="setting-info">
                            <h4>Profile Visibility</h4>
                            <p>Public</p>
                        </div>
                        <button class="create-btn" style="padding: 6px 12px;" onclick="alert('Change visibility')">Edit</button>
                    </div>
                </div>
                
                <div class="settings-panel" id="notificationsSettings" style="display: none;">
                    <div class="setting-item">
                        <div class="setting-info">
                            <h4>Push Notifications</h4>
                            <p>Get instant alerts</p>
                        </div>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
            </div>
        `
    };

    // ==================== HELPER FUNCTIONS ====================
    function generateResumeCards() {
        const resumes = [
            { name: 'Software Engineer Resume', date: 'Updated 2 days ago', icon: '💻' },
            { name: 'Product Manager CV', date: 'Updated 1 week ago', icon: '📱' },
            { name: 'UX Designer Resume', date: 'Updated 3 days ago', icon: '🎨' }
        ];
        
        return resumes.map(r => `
            <div class="resume-card" onclick="alert('Opening ${r.name}')">
                <div class="resume-icon">${r.icon}</div>
                <div class="resume-title">${r.name}</div>
                <div class="resume-date">${r.date}</div>
            </div>
        `).join('');
    }

    function generateFullResumeList() {
        const resumes = [
            { name: 'Software Engineer - Google', date: 'Mar 10, 2026', icon: '💻' },
            { name: 'Full Stack Developer', date: 'Mar 8, 2026', icon: '⚡' },
            { name: 'Product Manager - Microsoft', date: 'Mar 5, 2026', icon: '📊' },
            { name: 'UX Designer - Adobe', date: 'Mar 1, 2026', icon: '🎨' },
            { name: 'Data Scientist', date: 'Feb 28, 2026', icon: '📈' },
            { name: 'DevOps Engineer', date: 'Feb 25, 2026', icon: '🔧' }
        ];
        
        return resumes.map(r => `
            <div class="resume-item" onclick="alert('Editing ${r.name}')">
                <div class="resume-icon">${r.icon}</div>
                <div class="resume-details">
                    <div class="resume-name">${r.name}</div>
                    <div class="resume-meta">${r.date}</div>
                </div>
                <div style="color: var(--primary);">✏️</div>
            </div>
        `).join('');
    }

    function generateCalendar() {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const today = new Date().getDate();
        let html = days.map(d => `<div style="font-weight: 600; text-align: center;">${d}</div>`).join('');
        
        for (let i = 1; i <= 31; i++) {
            const isToday = i === today;
            html += `<div class="calendar-day ${isToday ? 'today' : ''}" onclick="alert('Viewing events for March ${i}')">${i}</div>`;
        }
        return html;
    }

    function generateMessages() {
        const messages = [
            { sender: 'Google Recruiter', preview: 'Interview scheduled for...', time: '2 hours ago', avatar: 'G' },
            { sender: 'Microsoft HR', preview: 'Your application status...', time: 'Yesterday', avatar: 'M' },
            { sender: 'Resume Coach', preview: 'Tips to improve your...', time: '2 days ago', avatar: 'RC' },
            { sender: 'Job Alert', preview: 'New jobs matching...', time: '3 days ago', avatar: 'JA' }
        ];
        
        return messages.map(m => `
            <div class="message-thread" onclick="alert('Opening message from ${m.sender}')">
                <div class="message-avatar">${m.avatar}</div>
                <div class="message-info">
                    <div class="message-sender">${m.sender}</div>
                    <div class="message-preview">${m.preview}</div>
                </div>
                <div class="message-time">${m.time}</div>
            </div>
        `).join('');
    }

    // ==================== LOAD PAGE FUNCTION ====================
    window.loadPage = function(pageName) {
        // Update active nav
        navItems.forEach(item => {
            item.classList.remove('active');
            if(item.dataset.page === pageName) {
                item.classList.add('active');
            }
        });
        
        // Load page content
        if(pages[pageName]) {
            mainContent.innerHTML = pages[pageName];
        }
    };

    // ==================== CREATE NEW RESUME ====================
    window.createNewResume = function() {
        alert('🚀 Opening Resume Builder...\nCreate your new professional resume!');
        // Simulate redirect to builder
        setTimeout(() => {
            if(confirm('Go to Resume Builder?')) {
                window.location.href = 'builder.html';
            }
        }, 500);
    };

    // ==================== SETTINGS TABS ====================
    window.showSettingsTab = function(tab) {
        document.querySelectorAll('.settings-panel').forEach(p => p.style.display = 'none');
        document.getElementById(tab + 'Settings').style.display = 'block';
        
        document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
        event.target.classList.add('active');
    };

    // ==================== NAVIGATION ====================
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const page = this.dataset.page;
            loadPage(page);
        });
    });

    // ==================== SIDEBAR TOGGLE ====================
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        this.textContent = sidebar.classList.contains('collapsed') ? '▶' : '◀';
    });

    // ==================== LOGOUT ====================
    logoutBtn.addEventListener('click', function() {
        if(confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            // Keep remember me email if exists
            window.location.href = 'builder.html';
        }
    });

    // ==================== LOAD DASHBOARD BY DEFAULT ====================
    loadPage('dashboard');

    // ==================== UPDATE TIME ====================
    function updateFooterTime() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const dateStr = now.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' });
        
        // Add to main content if needed
    }
    updateFooterTime();
    setInterval(updateFooterTime, 60000);

    // ==================== KEYBOARD SHORTCUTS ====================
    document.addEventListener('keydown', function(e) {
        // Alt + D for Dashboard
        if(e.altKey && e.key === 'd') {
            loadPage('dashboard');
        }
        // Alt + R for Resumes
        if(e.altKey && e.key === 'r') {
            loadPage('resumes');
        }
        // Escape for logout confirmation
        if(e.key === 'Escape') {
            if(confirm('Quick logout?')) {
                logoutBtn.click();
            }
        }
    });

    console.log('✅ Dashboard loaded successfully for', userName);
});