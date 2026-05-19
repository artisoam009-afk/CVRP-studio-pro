// ==================== GLOBAL VARIABLES ====================
let currentTemplate = 'modern';
let skills = [
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 75 },
    { name: 'SQL', level: 70 },
    { name: 'Node.js', level: 80 }
];

// ==================== LANGUAGE TRANSLATIONS ====================
const translations = {
    en: {
        appName: 'CV STUDIO PRO',
        appTagline: 'Create your professional CV with AI-powered tools',
        personalDetails: 'Personal Details',
        fullName: 'Full Name',
        jobTitle: 'Job Title',
        email: 'Email',
        phone: 'Phone',
        location: 'Location',
        professionalSummary: 'Professional Summary',
        aiTip: 'Use AI Generator below for better results',
        education: 'Education',
        degree: 'Degree',
        university: 'University',
        year: 'Year',
        grade: 'Grade/CGPA',
        school: 'School',
        skills: 'Skills',
        add: 'Add',
        bulkAdd: 'Bulk Add',
        reset: 'Reset',
        experience: 'Work Experience',
        addExperience: '+ Add Experience',
        socialLinks: 'Social Links',
        skillStrength: 'Skill Strength',
        aiTools: 'AI Tools',
        resumeScore: 'Resume Score',
        missingKeywords: 'Missing Keywords',
        aiSummary: 'AI Summary',
        enterJobTitle: 'Enter job title',
        generate: 'Generate',
        generatedSummary: 'AI Summary',
        certifications: 'Certifications',
        addCertification: '+ Add Certification',
        templateTheme: 'Template',
        modern: 'Modern',
        classic: 'Classic',
        minimal: 'Minimal',
        professional: 'Professional',
        executive: 'Executive',
        languages: 'Languages',
        addLanguage: '+ Add Language',
        portfolio: 'Portfolio',
        clickToUpload: 'Click to Upload',
        photoHint: 'PNG or JPG, max 2MB',
        generatePortfolio: 'Generate Portfolio',
        atsHint: 'ATS-friendly sections',
        achievements: 'Achievements',
        addAchievement: '+ Add Achievement',
        documentActions: 'Document Actions',
        createResume: 'Resume',
        createCV: 'CV',
        createPortfolio: 'Portfolio',
        downloadPDF: 'PDF',
        print: 'Print',
        save: 'Save',
        livePreview: 'Live Preview',
        lastUpdated: 'Last updated',
        projects: 'Projects',
        coreCompetencies: 'Core Competencies',
        home: 'Home',
        dashboard: 'Dashboard',
    },
    hi: {
        appName: 'सीवी स्टूडियो प्रो',
        appTagline: 'एआई टूल्स से बनाएं प्रोफेशनल सीवी',
        personalDetails: 'व्यक्तिगत जानकारी',
        fullName: 'पूरा नाम',
        jobTitle: 'पद',
        email: 'ईमेल',
        phone: 'फोन',
        location: 'स्थान',
        professionalSummary: 'व्यावसायिक सारांश',
        aiTip: 'बेहतर परिणामों के लिए एआई जेनरेटर का उपयोग करें',
        education: 'शिक्षा',
        degree: 'डिग्री',
        university: 'विश्वविद्यालय',
        year: 'वर्ष',
        grade: 'ग्रेड',
        school: 'स्कूल',
        skills: 'कौशल',
        add: 'जोड़ें',
        bulkAdd: 'एक साथ जोड़ें',
        reset: 'रीसेट',
        experience: 'अनुभव',
        addExperience: '+ अनुभव जोड़ें',
        socialLinks: 'सोशल लिंक्स',
        skillStrength: 'कौशल क्षमता',
        aiTools: 'एआई टूल्स',
        resumeScore: 'रिज्यूमे स्कोर',
        missingKeywords: 'गुम कीवर्ड',
        aiSummary: 'एआई सारांश',
        enterJobTitle: 'पद दर्ज करें',
        generate: 'बनाएं',
        generatedSummary: 'एआई सारांश',
        certifications: 'प्रमाणपत्र',
        addCertification: '+ प्रमाणपत्र जोड़ें',
        templateTheme: 'टेम्पलेट',
        modern: 'आधुनिक',
        classic: 'क्लासिक',
        minimal: 'न्यूनतम',
        professional: 'पेशेवर',
        executive: 'कार्यकारी',
        languages: 'भाषाएं',
        addLanguage: '+ भाषा जोड़ें',
        portfolio: 'पोर्टफोलियो',
        clickToUpload: 'फोटो अपलोड करें',
        photoHint: 'PNG या JPG, अधिकतम 2MB',
        generatePortfolio: 'पोर्टफोलियो बनाएं',
        atsHint: 'ATS-फ्रेंडली सेक्शन',
        achievements: 'उपलब्धियां',
        addAchievement: '+ उपलब्धि जोड़ें',
        documentActions: 'क्रियाएँ',
        createResume: 'रिज्यूमे',
        createCV: 'सीवी',
        createPortfolio: 'पोर्टफोलियो',
        downloadPDF: 'पीडीएफ',
        print: 'प्रिंट',
        save: 'सेव',
        livePreview: 'लाइव प्रीव्यू',
        lastUpdated: 'अंतिम अपडेट',
        projects: 'प्रोजेक्ट्स',
        coreCompetencies: 'मुख्य योग्यताएं',
        home: 'Home',
       dashboard: 'Dashboard',
    }
};

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ JS Loaded - CV STUDIO PRO');
    loadLanguage();
    loadTheme();
    loadTemplate();
    loadSavedData();
    initializeSkills();
    updateAllPreviews();
    updateATSScore();
    setInterval(updateAllPreviews, 1000);
});

// ==================== LANGUAGE ====================
function switchLanguage(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang]?.[key]) {
            el.textContent = translations[lang][key];
        }
    });

    localStorage.setItem('language', lang);
}

function loadLanguage() {
    const lang = localStorage.getItem('language') || 'en';
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if ((lang === 'en' && btn.textContent.includes('English')) ||
            (lang === 'hi' && btn.textContent.includes('हिन्दी'))) {
            btn.classList.add('active');
        }
    });
    if (lang === 'hi') {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations.hi[key]) el.textContent = translations.hi[key];
        });
    }
}

// ==================== THEME ====================
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#themeToggle i');
    if (document.body.classList.contains('dark-mode')) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    }
}

function loadTheme() {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        document.querySelector('#themeToggle i').className = 'fas fa-sun';
    }
}

// ==================== TEMPLATE ====================
function switchTemplate(template) {
    currentTemplate = template;
    document.querySelectorAll('.template-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const previewHeader = document.getElementById('previewHeader');
    if (previewHeader) {
        previewHeader.className = 'preview-header';
        previewHeader.classList.add(`template-${template}`);
    }
    
    localStorage.setItem('template', template);
}

function loadTemplate() {
    const saved = localStorage.getItem('template');
    if (saved) {
        document.querySelectorAll('.template-btn').forEach(btn => {
            if (btn.textContent.toLowerCase().includes(saved)) {
                btn.click();
            }
        });
    }
}

// ==================== SKILLS ====================
function initializeSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    skills.forEach((skill, index) => {
        const div = document.createElement('div');
        div.className = 'skill-item';
        div.innerHTML = `
            <span>${skill.name}</span>
            <span>${skill.level}%</span>
            <button class="remove-skill" onclick="removeSkill(${index})">×</button>
        `;
        container.appendChild(div);
    });
    
    updateSkillStrength();
}

function addSkill() {
    const name = document.getElementById('newSkill')?.value.trim();
    const level = document.getElementById('skillLevel')?.value || 75;
    
    if (!name) {
        alert('Please enter a skill name');
        return;
    }
    
    skills.push({ name, level: parseInt(level) });
    initializeSkills();
    document.getElementById('newSkill').value = '';
    updateAllPreviews();
}

function removeSkill(index) {
    skills.splice(index, 1);
    initializeSkills();
    updateAllPreviews();
}

function addMultipleSkills() {
    const newSkills = [
        { name: 'Python', level: 75 },
        { name: 'Java', level: 70 },
        { name: 'HTML', level: 85 },
        { name: 'CSS', level: 80 },
        { name: 'MongoDB', level: 65 }
    ];
    
    skills = [...skills, ...newSkills];
    initializeSkills();
    updateAllPreviews();
}

function resetSkills() {
    skills = [
        { name: 'JavaScript', level: 85 },
        { name: 'React', level: 75 },
        { name: 'SQL', level: 70 },
        { name: 'Node.js', level: 80 }
    ];
    initializeSkills();
    updateAllPreviews();
}

function updateSkillStrength() {
    const container = document.getElementById('skillStrengthContainer');
    if (!container) return;
    
    skills.forEach((skill, index) => {
        const nameEl = document.getElementById(`skill${index+1}Name`);
        const percentEl = document.getElementById(`skill${index+1}Percent`);
        const fillEl = document.getElementById(`skill${index+1}Fill`);
        
        if (nameEl && percentEl && fillEl) {
            nameEl.textContent = skill.name;
            percentEl.textContent = skill.level + '%';
            fillEl.style.width = skill.level + '%';
        }
    });
}

// ==================== ADD SECTIONS ====================
function addExperience() {
    const container = document.getElementById('experienceContainer');
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = 'experience-item';
    div.innerHTML = `
        <button class="remove-exp" onclick="this.parentElement.remove(); updateAllPreviews()">×</button>
        <div style="margin-bottom: 8px;">
            <input class="exp-company" placeholder="Company" style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
        <div style="margin-bottom: 8px;">
            <input class="exp-position" placeholder="Position" style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
        <div style="display:flex; gap:10px; margin-bottom:8px;">
            <input class="exp-start" placeholder="Start (Jan 2020)" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
            <input class="exp-end" placeholder="End (Present)" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
        <textarea class="exp-desc" placeholder="Description" rows="2" style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;"></textarea>
    `;
    container.appendChild(div);
    updateAllPreviews();
}

function addCertification() {
    const container = document.getElementById('certificationsContainer');
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = 'experience-item';
    div.innerHTML = `
        <button class="remove-exp" onclick="this.parentElement.remove(); updateAllPreviews()">×</button>
        <div style="margin-bottom:8px;">
            <input class="cert-name" placeholder="Certificate Name" style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
        <div style="margin-bottom:8px;">
            <input class="cert-issuer" placeholder="Issuing Organization" style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
        <div style="display:flex; gap:10px;">
            <input class="cert-year" placeholder="Year" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
            <input class="cert-id" placeholder="Credential ID" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
    `;
    container.appendChild(div);
    updateAllPreviews();
}

function addLanguage() {
    const container = document.getElementById('languagesContainer');
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = 'experience-item';
    div.innerHTML = `
        <button class="remove-exp" onclick="this.parentElement.remove(); updateAllPreviews()">×</button>
        <div style="display:flex; gap:10px; align-items:center;">
            <input class="lang-name" placeholder="Language" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
            <select class="lang-level" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
                <option value="Native">Native</option>
                <option value="Fluent">Fluent</option>
                <option value="Professional">Professional</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Basic">Basic</option>
            </select>
        </div>
    `;
    container.appendChild(div);
    updateAllPreviews();
}

function addAchievement() {
    const container = document.getElementById('achievementsContainer');
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = 'experience-item';
    div.innerHTML = `
        <button class="remove-exp" onclick="this.parentElement.remove(); updateAllPreviews()">×</button>
        <div style="margin-bottom:8px;">
            <input class="achievement-title" placeholder="Achievement" style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
        <div style="display:flex; gap:10px;">
            <input class="achievement-year" placeholder="Year" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
            <input class="achievement-org" placeholder="Organization" style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;">
        </div>
    `;
    container.appendChild(div);
    updateAllPreviews();
}

// ==================== AI SUMMARY ====================
function generateSummary() {
    const job = document.getElementById('aiJobTitle')?.value || 'Web Developer';
    
    const summaries = {
        'Web Developer': 'Enthusiastic Web Developer with strong foundation in computer science. Proficient in HTML, CSS, JavaScript, and modern frameworks. Quick learner with excellent problem-solving skills and passion for creating responsive web applications.',
        'Software Engineer': 'Results-driven Software Engineer with expertise in full-stack development. Proven track record of delivering high-quality applications. Strong problem-solving skills and ability to work in collaborative environments.',
        'Data Scientist': 'Analytical Data Scientist with experience in machine learning and statistical analysis. Skilled in Python, R, and data visualization. Passionate about deriving insights from complex datasets.'
    };
    
    const summary = summaries[job] || `Experienced ${job} with demonstrated history of success. Strong professional with skills in communication, problem-solving, and teamwork.`;
    
    document.getElementById('aiSummary').value = summary;
    document.getElementById('summary').value = summary;
    updateAllPreviews();
}

// ==================== PHOTO ====================
function previewPhoto(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('photoPreview').src = e.target.result;
        };
        reader.readAsDataURL(input.files[0]);
    }
}

// ==================== PREVIEW UPDATE ====================
function updateAllPreviews() {
    // Personal Info
    const name = document.getElementById('fullName')?.value || 'Shiva Soam';
    const title = document.getElementById('jobTitle')?.value || 'Web Developer';
    const email = document.getElementById('email')?.value || 'shiva@email.com';
    const phone = document.getElementById('phone')?.value || '07500447434';
    const location = document.getElementById('location')?.value || 'Meerut';

    document.querySelectorAll('.preview-name, #previewName').forEach(el => {
        if (el) el.textContent = name;
    });
    
    document.querySelectorAll('.preview-title, #previewJobTitle').forEach(el => {
        if (el) el.textContent = title;
    });

    const emailEl = document.getElementById('previewEmail');
    const phoneEl = document.getElementById('previewPhone');
    const locEl = document.getElementById('previewLocation');
    
    if (emailEl) emailEl.textContent = email;
    if (phoneEl) phoneEl.textContent = phone;
    if (locEl) locEl.textContent = location;

    // Summary
    const summary = document.getElementById('summary')?.value || 'Professional summary...';
    const summaryEl = document.getElementById('previewSummary');
    if (summaryEl) summaryEl.textContent = summary;

    // Education
    const degree = document.getElementById('degree')?.value || 'BCA';
    const university = document.getElementById('university')?.value || 'Delhi University';
    const year = document.getElementById('year')?.value || '2020';
    const grade = document.getElementById('grade')?.value || '8.5 CGPA';
    
    const eduEl = document.getElementById('previewEducation');
    if (eduEl) {
        eduEl.innerHTML = `${degree} - ${university} (${year}) | ${grade}`;
    }

    // Skills
    const skillsPrev = document.getElementById('previewSkills');
    if (skillsPrev) {
        skillsPrev.innerHTML = '';
        skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = `${skill.name} (${skill.level}%)`;
            skillsPrev.appendChild(span);
        });
    }

    // Experience
    const expPrev = document.getElementById('previewExperience');
    if (expPrev) {
        expPrev.innerHTML = '';
        document.querySelectorAll('#experienceContainer .experience-item').forEach(item => {
            const company = item.querySelector('.exp-company')?.value || 'Company';
            const position = item.querySelector('.exp-position')?.value || 'Position';
            const start = item.querySelector('.exp-start')?.value || '';
            const end = item.querySelector('.exp-end')?.value || 'Present';
            
            const div = document.createElement('div');
            div.innerHTML = `<strong>${position}</strong> at ${company}<br>${start} - ${end}<br><br>`;
            expPrev.appendChild(div);
        });
    }

    // Social Links
    const socialPrev = document.getElementById('previewSocial');
    if (socialPrev) {
        const linkedin = document.getElementById('linkedin')?.value;
        const github = document.getElementById('github')?.value;
        const twitter = document.getElementById('twitter')?.value;
        const website = document.getElementById('website')?.value;
        
        let html = '<div style="display:flex; gap:15px; flex-wrap:wrap;">';
        if (linkedin) html += `<a href="${linkedin}" target="_blank">LinkedIn</a> `;
        if (github) html += `<a href="${github}" target="_blank">GitHub</a> `;
        if (twitter) html += `<a href="${twitter}" target="_blank">Twitter</a> `;
        if (website) html += `<a href="${website}" target="_blank">Website</a> `;
        html += '</div>';
        
        socialPrev.innerHTML = html || 'No social links added';
    }

    // Certifications
    const certsPrev = document.getElementById('previewCertifications');
    if (certsPrev) {
        certsPrev.innerHTML = '';
        document.querySelectorAll('#certificationsContainer .experience-item').forEach(item => {
            const name = item.querySelector('.cert-name')?.value;
            const issuer = item.querySelector('.cert-issuer')?.value;
            const year = item.querySelector('.cert-year')?.value;
            
            if (name) {
                const div = document.createElement('div');
                div.innerHTML = `• ${name} ${issuer ? '- ' + issuer : ''} ${year ? '(' + year + ')' : ''}`;
                certsPrev.appendChild(div);
            }
        });
    }

    // Languages
    const langsPrev = document.getElementById('previewLanguages');
    if (langsPrev) {
        langsPrev.innerHTML = '';
        document.querySelectorAll('#languagesContainer .experience-item').forEach(item => {
            const name = item.querySelector('.lang-name')?.value;
            const level = item.querySelector('.lang-level')?.value;
            
            if (name) {
                const div = document.createElement('div');
                div.innerHTML = `• ${name} - ${level || ''}`;
                langsPrev.appendChild(div);
            }
        });
    }

    // Achievements
    const achPrev = document.getElementById('previewAchievements');
    if (achPrev) {
        achPrev.innerHTML = '';
        document.querySelectorAll('#achievementsContainer .experience-item').forEach(item => {
            const title = item.querySelector('.achievement-title')?.value;
            const year = item.querySelector('.achievement-year')?.value;
            const org = item.querySelector('.achievement-org')?.value;
            
            if (title) {
                const div = document.createElement('div');
                div.innerHTML = `• ${title} ${org ? '- ' + org : ''} ${year ? '(' + year + ')' : ''}`;
                achPrev.appendChild(div);
            }
        });
    }

    const last = document.getElementById('lastUpdated');
    if (last) last.textContent = new Date().toLocaleString();
    
    updateATSScore();
}

// ==================== ATS SCORE ====================
function updateATSScore() {
    let score = 60;
    
    if (document.getElementById('fullName')?.value) score += 2;
    if (document.getElementById('email')?.value) score += 2;
    if (document.getElementById('phone')?.value) score += 2;
    
    const summary = document.getElementById('summary')?.value || '';
    if (summary.length > 50) score += 5;
    if (summary.length > 100) score += 5;
    
    score += Math.min(skills.length * 2, 10);
    
    if (document.getElementById('degree')?.value) score += 3;
    if (document.getElementById('university')?.value) score += 3;
    
    const expCount = document.querySelectorAll('#experienceContainer .experience-item').length;
    score += Math.min(expCount * 3, 9);
    
    const certCount = document.querySelectorAll('#certificationsContainer .experience-item').length;
    score += Math.min(certCount * 2, 6);
    
    score = Math.min(100, score);
    
    const atsEl = document.getElementById('atsScore');
    if (atsEl) atsEl.textContent = score + '%';
    
    const missing = ['Python', 'Java', 'React', 'Angular'].filter(k => 
        !skills.some(s => s.name === k)
    ).slice(0, 3);
    
    const missingEl = document.getElementById('missingKeywords');
    if (missingEl) {
        missingEl.innerHTML = 'Missing Keywords: ' + missing.map(k => 
            `<span class="keyword">${k}</span>`
        ).join(', ');
    }
}

// ==================== DOCUMENT ACTIONS ====================
function createResume() {
    const name = document.getElementById('fullName')?.value || 'Document';
    const content = generateHTML(false);
    showPrint(content, 'Resume - ' + name);
}

function createCV() {
    const name = document.getElementById('fullName')?.value || 'Document';
    const content = generateHTML(true);
    showPrint(content, 'CV - ' + name);
}

function createPortfolio() {
    const name = document.getElementById('fullName')?.value || 'Document';
    const content = generatePortfolioHTML();
    showPrint(content, 'Portfolio - ' + name);
}

function generatePortfolio() {
    createPortfolio(); // Alias for backward compatibility
}

function downloadPDF() {
    createResume();
}

function printDocument() {
    createResume();
}

// ==================== RESUME/CV HTML GENERATOR ====================
function generateHTML(isCV = false) {
    const name = document.getElementById('fullName')?.value || 'Your Name';
    const title = document.getElementById('jobTitle')?.value || 'Job Title';
    const email = document.getElementById('email')?.value || 'email@email.com';
    const phone = document.getElementById('phone')?.value || 'phone';
    const location = document.getElementById('location')?.value || 'Location';
    const summary = document.getElementById('summary')?.value || 'Professional summary...';
    
    // Education
    const degree = document.getElementById('degree')?.value || 'Degree';
    const university = document.getElementById('university')?.value || 'University';
    const year = document.getElementById('year')?.value || 'Year';
    const grade = document.getElementById('grade')?.value || 'Grade';
    
    // Get experiences
    let experiencesHTML = '';
    document.querySelectorAll('#experienceContainer .experience-item').forEach(item => {
        const company = item.querySelector('.exp-company')?.value;
        const position = item.querySelector('.exp-position')?.value;
        const start = item.querySelector('.exp-start')?.value;
        const end = item.querySelector('.exp-end')?.value || 'Present';
        const desc = item.querySelector('.exp-desc')?.value;
        
        if (company && position) {
            experiencesHTML += `
                <div style="margin-bottom: 15px;">
                    <h3 style="margin:0;">${position} at ${company}</h3>
                    <p style="margin:5px 0; color:#666;">${start || ''} - ${end}</p>
                    <p>${desc || ''}</p>
                </div>
            `;
        }
    });
    
    // Get certifications
    let certsHTML = '';
    document.querySelectorAll('#certificationsContainer .experience-item').forEach(item => {
        const certName = item.querySelector('.cert-name')?.value;
        const issuer = item.querySelector('.cert-issuer')?.value;
        const certYear = item.querySelector('.cert-year')?.value;
        
        if (certName) {
            certsHTML += `<li><strong>${certName}</strong> - ${issuer || ''} ${certYear ? '(' + certYear + ')' : ''}</li>`;
        }
    });
    
    // Skills HTML
    let skillsHTML = '<ul>';
    skills.forEach(skill => {
        skillsHTML += `<li><strong>${skill.name}</strong> - ${skill.level}%</li>`;
    });
    skillsHTML += '</ul>';
    
    let html = `<!DOCTYPE html>
    <html>
    <head>
        <title>${isCV ? 'CV' : 'Resume'} - ${name}</title>
        <style>
            body {
                font-family: ${isCV ? 'Times New Roman, serif' : 'Arial, sans-serif'};
                max-width: 800px;
                margin: 40px auto;
                padding: 40px;
                background: white;
                color: #333;
                line-height: 1.6;
            }
            h1 { text-align: center; color: #2c3e50; margin-bottom: 5px; }
            h2 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-top: 25px; }
            .subtitle { text-align: center; color: #7f8c8d; margin-bottom: 20px; }
            .contact { text-align: center; margin-bottom: 30px; color: #7f8c8d; }
            .contact span { margin: 0 10px; }
            .section { margin-bottom: 25px; }
            .item { margin-bottom: 15px; }
            .item h3 { margin: 0; color: #2c3e50; }
            .item .date { color: #7f8c8d; font-size: 0.9em; margin: 5px 0; }
            ul { margin: 10px 0; padding-left: 20px; }
            li { margin-bottom: 5px; }
            hr { border: none; border-top: 1px solid #ecf0f1; margin: 30px 0; }
        </style>
    </head>
    <body>
        <h1>${name}</h1>
        <div class="subtitle">${title}</div>
        <div class="contact">
            <span>📧 ${email}</span>
            <span>📞 ${phone}</span>
            <span>📍 ${location}</span>
        </div>
        
        <hr>
        
        <div class="section">
            <h2>Professional Summary</h2>
            <p>${summary}</p>
        </div>
        
        <div class="section">
            <h2>Education</h2>
            <div class="item">
                <h3>${degree}</h3>
                <p>${university} (${year})</p>
                <p>Grade: ${grade}</p>
            </div>
        </div>
        
        <div class="section">
            <h2>Skills</h2>
            ${skillsHTML}
        </div>`;
    
    if (experiencesHTML) {
        html += `<div class="section"><h2>Work Experience</h2>${experiencesHTML}</div>`;
    }
    
    if (certsHTML) {
        html += `<div class="section"><h2>Certifications</h2><ul>${certsHTML}</ul></div>`;
    }
    
    html += `</body></html>`;
    
    return html;
}

// ==================== PORTFOLIO HTML GENERATOR ====================
function generatePortfolioHTML() {
    const name = document.getElementById('fullName')?.value || 'Shiva Soam';
    const title = document.getElementById('jobTitle')?.value || 'Web Developer';
    const email = document.getElementById('email')?.value || 'shiva@email.com';
    const phone = document.getElementById('phone')?.value || '07500447434';
    const location = document.getElementById('location')?.value || 'Meerut';
    const summary = document.getElementById('summary')?.value || 'Professional summary...';
    
    // Education
    const degree = document.getElementById('degree')?.value || 'BCA';
    const university = document.getElementById('university')?.value || 'Delhi University';
    const year = document.getElementById('year')?.value || '2020';
    const grade = document.getElementById('grade')?.value || '8.5 CGPA';
    
    // Social Links
    const linkedin = document.getElementById('linkedin')?.value || '#';
    const github = document.getElementById('github')?.value || '#';
    const twitter = document.getElementById('twitter')?.value || '#';
    const website = document.getElementById('website')?.value || '#';
    
    // Get profile photo
    const photoSrc = document.getElementById('photoPreview')?.src || 'https://via.placeholder.com/200';
    
    // Get experiences
    let experiencesHTML = '';
    document.querySelectorAll('#experienceContainer .experience-item').forEach(item => {
        const company = item.querySelector('.exp-company')?.value || 'Company';
        const position = item.querySelector('.exp-position')?.value || 'Position';
        const start = item.querySelector('.exp-start')?.value || '';
        const end = item.querySelector('.exp-end')?.value || 'Present';
        const desc = item.querySelector('.exp-desc')?.value || '';
        
        experiencesHTML += `
            <div style="margin-bottom: 20px;">
                <h3 style="margin:0; color:#2c3e50;">${position} at ${company}</h3>
                <p style="margin:5px 0; color:#7f8c8d;">${start} - ${end}</p>
                <p style="margin:5px 0;">${desc}</p>
            </div>
        `;
    });
    
    // Get certifications
    let certsHTML = '';
    document.querySelectorAll('#certificationsContainer .experience-item').forEach(item => {
        const certName = item.querySelector('.cert-name')?.value;
        const issuer = item.querySelector('.cert-issuer')?.value;
        const certYear = item.querySelector('.cert-year')?.value;
        
        if (certName) {
            certsHTML += `<li><strong>${certName}</strong> ${issuer ? '- ' + issuer : ''} ${certYear ? '(' + certYear + ')' : ''}</li>`;
        }
    });
    
    // Get languages
    let langsHTML = '';
    document.querySelectorAll('#languagesContainer .experience-item').forEach(item => {
        const langName = item.querySelector('.lang-name')?.value;
        const level = item.querySelector('.lang-level')?.value;
        
        if (langName) {
            langsHTML += `<li><strong>${langName}</strong> - ${level || ''}</li>`;
        }
    });
    
    // Get achievements
    let achievementsHTML = '';
    document.querySelectorAll('#achievementsContainer .experience-item').forEach(item => {
        const achTitle = item.querySelector('.achievement-title')?.value;
        const achYear = item.querySelector('.achievement-year')?.value;
        const achOrg = item.querySelector('.achievement-org')?.value;
        
        if (achTitle) {
            achievementsHTML += `<li><strong>${achTitle}</strong> ${achOrg ? '- ' + achOrg : ''} ${achYear ? '(' + achYear + ')' : ''}</li>`;
        }
    });
    
    // Skills HTML
    let skillsHTML = '';
    skills.forEach(skill => {
        skillsHTML += `
            <div style="margin-bottom: 10px;">
                <div style="display:flex; justify-content:space-between;">
                    <span>${skill.name}</span>
                    <span>${skill.level}%</span>
                </div>
                <div style="height:8px; background:#ecf0f1; border-radius:4px;">
                    <div style="height:100%; width:${skill.level}%; background:linear-gradient(90deg, #3498db, #9b59b6); border-radius:4px;"></div>
                </div>
            </div>
        `;
    });
    
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${name} - Portfolio</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
        <style>
            * { margin:0; padding:0; box-sizing:border-box; }
            body {
                font-family: 'Poppins', sans-serif;
                background: #f5f7fa;
                color: #2c3e50;
                line-height: 1.6;
            }
            .portfolio {
                max-width: 1000px;
                margin: 40px auto;
                background: white;
                border-radius: 20px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                overflow: hidden;
            }
            .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 60px 40px;
                text-align: center;
            }
            .profile-img {
                width: 150px;
                height: 150px;
                border-radius: 50%;
                border: 5px solid white;
                margin-bottom: 20px;
                object-fit: cover;
            }
            .header h1 { font-size: 36px; margin-bottom: 10px; }
            .header h3 { font-size: 18px; font-weight: 400; opacity: 0.9; }
            .contact-info {
                display: flex;
                justify-content: center;
                gap: 30px;
                margin-top: 20px;
                flex-wrap: wrap;
            }
            .content {
                padding: 40px;
                display: grid;
                grid-template-columns: 1fr 2fr;
                gap: 30px;
            }
            .sidebar {
                background: #f8fafc;
                padding: 30px;
                border-radius: 15px;
            }
            .main { padding: 0 20px; }
            .section { margin-bottom: 30px; }
            .section h2 {
                color: #2c3e50;
                margin-bottom: 15px;
                padding-bottom: 10px;
                border-bottom: 2px solid #e2e8f0;
                font-size: 1.3rem;
            }
            .social-links {
                display: flex;
                gap: 15px;
                margin-top: 20px;
                flex-wrap: wrap;
            }
            .social-links a {
                color: #667eea;
                font-size: 24px;
                transition: color 0.3s;
            }
            .social-links a:hover { color: #764ba2; }
            .skill-item { margin-bottom: 15px; }
            .footer {
                text-align: center;
                padding: 20px;
                background: #f8fafc;
                color: #7f8c8d;
                font-size: 14px;
                border-top: 1px solid #e2e8f0;
            }
            @media (max-width: 768px) {
                .content { grid-template-columns: 1fr; }
            }
        </style>
    </head>
    <body>
        <div class="portfolio">
            <div class="header">
                <img src="${photoSrc}" alt="${name}" class="profile-img">
                <h1>${name}</h1>
                <h3>${title}</h3>
                <div class="contact-info">
                    <span><i class="fas fa-envelope"></i> ${email}</span>
                    <span><i class="fas fa-phone"></i> ${phone}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${location}</span>
                </div>
            </div>
            
            <div class="content">
                <div class="sidebar">
                    <div class="section">
                        <h2><i class="fas fa-info-circle"></i> About</h2>
                        <p>${summary}</p>
                    </div>
                    
                    <div class="section">
                        <h2><i class="fas fa-graduation-cap"></i> Education</h2>
                        <p><strong>${degree}</strong><br>${university} (${year})<br>Grade: ${grade}</p>
                    </div>
                    
                    <div class="section">
                        <h2><i class="fas fa-code"></i> Skills</h2>
                        ${skillsHTML}
                    </div>
                    
                    <div class="section">
                        <h2><i class="fas fa-language"></i> Languages</h2>
                        ${langsHTML ? '<ul>' + langsHTML + '</ul>' : '<p>No languages added</p>'}
                    </div>
                    
                    <div class="social-links">
                        ${linkedin !== '#' ? `<a href="${linkedin}" target="_blank"><i class="fab fa-linkedin"></i></a>` : ''}
                        ${github !== '#' ? `<a href="${github}" target="_blank"><i class="fab fa-github"></i></a>` : ''}
                        ${twitter !== '#' ? `<a href="${twitter}" target="_blank"><i class="fab fa-twitter"></i></a>` : ''}
                        ${website !== '#' ? `<a href="${website}" target="_blank"><i class="fas fa-globe"></i></a>` : ''}
                    </div>
                </div>
                
                <div class="main">
                    ${experiencesHTML ? `
                    <div class="section">
                        <h2><i class="fas fa-briefcase"></i> Experience</h2>
                        ${experiencesHTML}
                    </div>` : ''}
                    
                    ${certsHTML ? `
                    <div class="section">
                        <h2><i class="fas fa-certificate"></i> Certifications</h2>
                        <ul>${certsHTML}</ul>
                    </div>` : ''}
                    
                    ${achievementsHTML ? `
                    <div class="section">
                        <h2><i class="fas fa-trophy"></i> Achievements</h2>
                        <ul>${achievementsHTML}</ul>
                    </div>` : ''}
                </div>
            </div>
            
            <div class="footer">
                <p>© ${new Date().getFullYear()} ${name}. All rights reserved. | Built with CV STUDIO PRO</p>
            </div>
        </div>
    </body>
    </html>`;
}

// ==================== PRINT FUNCTION ====================
function showPrint(html, title) {
    const win = window.open('', '_blank');
    win.document.write(`
        <html>
            <head><title>${title}</title></head>
            <body>${html}</body>
        </html>
    `);
    win.document.close();
    win.print();
}

// ==================== SAVE / LOAD ====================
function saveData() {
    const data = {
        personal: {
            fullName: document.getElementById('fullName')?.value,
            jobTitle: document.getElementById('jobTitle')?.value,
            email: document.getElementById('email')?.value,
            phone: document.getElementById('phone')?.value,
            location: document.getElementById('location')?.value,
            summary: document.getElementById('summary')?.value
        },
        education: {
            degree: document.getElementById('degree')?.value,
            university: document.getElementById('university')?.value,
            year: document.getElementById('year')?.value,
            grade: document.getElementById('grade')?.value,
            school: document.getElementById('school')?.value
        },
        social: {
            linkedin: document.getElementById('linkedin')?.value,
            github: document.getElementById('github')?.value,
            twitter: document.getElementById('twitter')?.value,
            website: document.getElementById('website')?.value
        },
        skills: skills
    };
    
    localStorage.setItem('resumeData', JSON.stringify(data));
    alert('Data saved successfully!');
}

function loadSavedData() {
    const saved = localStorage.getItem('resumeData');
    if (!saved) return;
    
    try {
        const data = JSON.parse(saved);
        
        if (data.personal) {
            if (data.personal.fullName) document.getElementById('fullName').value = data.personal.fullName;
            if (data.personal.jobTitle) document.getElementById('jobTitle').value = data.personal.jobTitle;
            if (data.personal.email) document.getElementById('email').value = data.personal.email;
            if (data.personal.phone) document.getElementById('phone').value = data.personal.phone;
            if (data.personal.location) document.getElementById('location').value = data.personal.location;
            if (data.personal.summary) document.getElementById('summary').value = data.personal.summary;
        }
        
        if (data.education) {
            if (data.education.degree) document.getElementById('degree').value = data.education.degree;
            if (data.education.university) document.getElementById('university').value = data.education.university;
            if (data.education.year) document.getElementById('year').value = data.education.year;
            if (data.education.grade) document.getElementById('grade').value = data.education.grade;
            if (data.education.school) document.getElementById('school').value = data.education.school;
        }
        
        if (data.social) {
            if (data.social.linkedin) document.getElementById('linkedin').value = data.social.linkedin;
            if (data.social.github) document.getElementById('github').value = data.social.github;
            if (data.social.twitter) document.getElementById('twitter').value = data.social.twitter;
            if (data.social.website) document.getElementById('website').value = data.social.website;
        }
        
        if (data.skills) {
            skills = data.skills;
            initializeSkills();
        }
        
        updateAllPreviews();
    } catch (e) {
        console.log('Error loading saved data');
    }
}