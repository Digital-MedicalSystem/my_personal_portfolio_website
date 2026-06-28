// ============================================================
// 📦 DATA
// ============================================================

// Admin credentials (default)
let adminUsername = 'admin';
let adminPassword = 'admin123';

// Brand settings
let brandSettings = {
    name: 'FinPro',
    tagline: 'Finance & Business Solutions'
};

// Theme
let currentTheme = 'light';

// Content settings (editable text)
let contentSettings = {
    heroBadge: 'Chartered Accountant',
    heroTitle: 'Business Solutions',
    heroDescription: 'Expert financial management, business intelligence, and automation solutions for modern enterprises.',
    heroBtnPrimary: 'Explore Services',
    heroBtnSecondary: 'Get in Touch',
    floatingBadge: 'Trusted Advisor',
    aboutTitle: 'About Me',
    professionalName: 'CA John Doe',
    professionalTitle: 'Chartered Accountant & Business Consultant',
    professionalBio: 'With over 10 years of experience in financial management, business intelligence, and process automation. I help organizations transform their financial operations through modern technology and data-driven insights.',
    aboutBadge: 'Chartered Accountant & Business Consultant',
    aboutBio: "I'm a Chartered Accountant and Business Solutions Architect with expertise in financial management, business intelligence, and process automation.",
    aboutBio2: 'I help organizations transform their financial operations through modern technology, data-driven insights, and automated workflows.',
    journeyTitle: 'Professional Journey',
    profileTitle: 'Professional Profile',
    profileName: 'CA John Doe',
    profileTitleText: 'Chartered Accountant & Business Consultant',
    profileBio: 'Experienced CA with expertise in financial management, business intelligence, and process automation.',
    qualificationsTitle: 'Qualifications',
    experienceTitle: 'Experience',
    projectsTitle: 'Major Projects',
    skillsTitle: 'Skills',
    servicesTitle: 'Professional Services',
    skillsSectionTitle: 'Skills & Expertise',
    projectsSectionTitle: 'Featured Projects',
    resumeTitle: 'Resume / CV',
    resumeCardTitle: 'Professional Resume',
    resumeCardDesc: 'Download my resume or view it online',
    quickOverviewTitle: 'Quick Overview',
    resumeStat1: 'Years Experience',
    resumeStat2: 'Projects Completed',
    resumeStat3: 'Clients Served',
    resumeStat4: 'Certifications',
    blogTitle: 'Insights & Articles',
    contactTitle: 'Get in Touch',
    contactHeading: "Let's Connect",
    contactDesc: "I'm available for consultations, collaborations, and business opportunities.",
    contactEmail: 'hello@yourdomain.com',
    contactPhone: '+1 234 567 890',
    newsletterTitle: 'Subscribe to Newsletter',
    newsletterBtn: 'Subscribe',
    contactBadge: 'Professional & Confidential',
    footerTagline: 'Finance & Business Solutions',
    blogPosts: [
        { title: 'Financial Planning for 2026', desc: 'Strategic financial planning tips for the upcoming year...', date: 'January 2026', icon: 'fa-newspaper' },
        { title: 'Business Intelligence Trends', desc: 'Latest trends in BI and data analytics for businesses...', date: 'December 2025', icon: 'fa-chart-line' },
        { title: 'Automation in Finance', desc: 'How automation is transforming financial operations...', date: 'November 2025', icon: 'fa-robot' }
    ]
};

// Home page settings
let homeSettings = {
    heroBadge: 'Chartered Accountant',
    heroTitle: 'Business Solutions',
    heroDescription: 'Expert financial management, business intelligence, and automation solutions for modern enterprises.',
    heroBtnPrimary: 'Explore Services',
    heroBtnSecondary: 'Get in Touch',
    heroImage: '',
    heroImageType: 'banner',
    heroImageHeight: '350',
    heroImageWidth: '100'
};

// Statistics
let stats = [
    { id: 1, number: '10+', label: 'Years Experience', active: true },
    { id: 2, number: '50+', label: 'Clients Served', active: true },
    { id: 3, number: '₹50Cr+', label: 'Managed Revenue', active: true }
];

let projects = [
    {
        id: 1,
        title: 'Financial Management Dashboard',
        category: 'Business Intelligence',
        desc: 'Real-time financial dashboard for comprehensive business performance tracking.',
        image: 'https://placehold.co/600x400/0a5c8c/white?text=Financial+Dashboard',
        images: [],
        tech: ['Power BI', 'SQL', 'Excel'],
        benefits: '₹50Cr+ revenue managed',
        color: '#0a5c8c',
        url: 'https://example.com/dashboard'
    },
    {
        id: 2,
        title: 'Business Process Automation Suite',
        category: 'Automation',
        desc: 'End-to-end automation of financial workflows and reporting processes.',
        image: 'https://placehold.co/600x400/1a8c9e/white?text=Process+Automation',
        images: [],
        tech: ['Google Apps Script', 'Python', 'API Integration'],
        benefits: '68% efficiency gain',
        color: '#1a8c9e',
        url: 'https://example.com/automation'
    },
    {
        id: 3,
        title: 'Financial Analytics Platform',
        category: 'Analytics',
        desc: 'Advanced analytics platform for financial forecasting and strategic planning.',
        image: 'https://placehold.co/600x400/2ecc71/white?text=Analytics+Platform',
        images: [],
        tech: ['Power BI', 'DAX', 'SQL'],
        benefits: 'Real-time insights & forecasting',
        color: '#2ecc71',
        url: 'https://example.com/analytics'
    },
    {
        id: 4,
        title: 'Enterprise Resource Planning',
        category: 'Management',
        desc: 'Comprehensive ERP solution for business management and financial control.',
        image: 'https://placehold.co/600x400/f39c12/white?text=ERP+Solution',
        images: [],
        tech: ['Supabase', 'React', 'Node.js'],
        benefits: 'Streamlined operations',
        color: '#f39c12',
        url: 'https://example.com/erp'
    }
];

let skills = [
    { category: 'Financial Management', items: ['Financial Analysis', 'Budgeting', 'Forecasting', 'Risk Assessment', 'Audit'] },
    { category: 'Business Intelligence', items: ['Power BI', 'SQL', 'Data Modeling', 'DAX', 'Excel'] },
    { category: 'Automation & Development', items: ['Google Apps Script', 'Python', 'JavaScript', 'API Integration'] },
    { category: 'Management Consulting', items: ['Strategic Planning', 'Process Optimization', 'Performance Management'] }
];

let services = [
    {
        id: 1,
        title: 'Financial Analysis & Planning',
        desc: 'Comprehensive financial analysis, forecasting, and strategic planning for business growth.',
        icon: 'fa-chart-bar',
        features: ['Profitability Analysis', 'Cash Flow Management', 'Budgeting & Forecasting']
    },
    {
        id: 2,
        title: 'Business Intelligence Solutions',
        desc: 'Interactive dashboards and BI solutions for real-time business insights and decision making.',
        icon: 'fa-database',
        features: ['Power BI Dashboards', 'KPI Tracking', 'Data Visualization']
    },
    {
        id: 3,
        title: 'Process Automation',
        desc: 'Automate financial workflows, reporting, and business processes for maximum efficiency.',
        icon: 'fa-robot',
        features: ['Workflow Automation', 'Report Automation', 'Integration Solutions']
    },
    {
        id: 4,
        title: 'Management Consulting',
        desc: 'Strategic business consulting and management solutions for sustainable growth.',
        icon: 'fa-briefcase',
        features: ['Business Strategy', 'Process Optimization', 'Performance Management']
    }
];

let profile = {
    name: 'CA John Doe',
    title: 'Chartered Accountant & Business Consultant',
    bio: "I'm a Chartered Accountant and Business Solutions Architect with expertise in financial management, business intelligence, and process automation. I help organizations transform their financial operations through modern technology and data-driven insights.",
    profileImage: '',
    email: 'hello@yourdomain.com',
    phone: '+1 234 567 890',
    linkedin: 'https://linkedin.com/in/yourprofile',
    github: 'https://github.com/yourprofile',
    twitter: 'https://twitter.com/yourprofile',
    youtube: 'https://youtube.com/yourprofile',
    experience: [
        { title: 'Finance & Tech Consultant', company: 'Leading digital transformation', period: '2020–Now', description: 'Managing finance and technology consulting projects.' },
        { title: 'Senior Financial Analyst', company: 'BI & automation implementation', period: '2017–2020', description: 'Implementing business intelligence solutions.' },
        { title: 'Chartered Accountant', company: 'Audit & financial management', period: '2014–2017', description: 'Auditing and financial management services.' }
    ],
    education: [
        { degree: 'Chartered Accountant', institution: 'Institute of Chartered Accountants', year: '2014', reference: '' },
        { degree: 'B.Com (Hons)', institution: 'University of Delhi', year: '2011', reference: '' }
    ]
};

let messages = [];
let uploadedImages = [];
let editingProjectId = null;
let editingSkillCategory = null;
let editingServiceId = null;
let isLoggedIn = false;
let tempMultiImages = [];
let selectedImageForUpload = null;
let editingEducationIndex = null;

// Resume data
let resumeData = {
    fileName: '',
    fileData: '',
    fileType: '',
    fileSize: 0,
    uploadedAt: ''
};

// Project detail navigation
let currentProjectImages = [];
let currentImageIndex = 0;
let hasAnimated = false;

// ============================================================
// 💾 LOCAL STORAGE
// ============================================================

function loadData() {
    try {
        const saved = localStorage.getItem('portfolioData');
        if (saved) {
            const data = JSON.parse(saved);
            projects = data.projects || projects;
            skills = data.skills || skills;
            services = data.services || services;
            profile = data.profile || profile;
            messages = data.messages || messages;
            uploadedImages = data.uploadedImages || [];
            adminUsername = data.adminUsername || 'admin';
            adminPassword = data.adminPassword || 'admin123';
            homeSettings = data.homeSettings || homeSettings;
            resumeData = data.resumeData || resumeData;
            stats = data.stats || stats;
            brandSettings = data.brandSettings || brandSettings;
            currentTheme = data.currentTheme || 'light';
            contentSettings = data.contentSettings || contentSettings;
        }
    } catch (e) {
        console.log('Using default data');
    }
}

function saveData() {
    try {
        localStorage.setItem('portfolioData', JSON.stringify({
            projects,
            skills,
            services,
            profile,
            messages,
            uploadedImages,
            adminUsername,
            adminPassword,
            homeSettings,
            resumeData,
            stats,
            brandSettings,
            currentTheme,
            contentSettings
        }));
    } catch (e) {
        console.log('Could not save data');
    }
}

// ============================================================
// 🌓 THEME FUNCTIONS
// ============================================================

function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById('theme-icon');
    
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        icon.className = 'fas fa-moon';
        currentTheme = 'light';
    } else {
        body.classList.add('dark-mode');
        icon.className = 'fas fa-sun';
        currentTheme = 'dark';
    }
    saveData();
}

function loadTheme() {
    const body = document.body;
    const icon = document.getElementById('theme-icon');
    
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        icon.className = 'fas fa-sun';
    } else {
        body.classList.remove('dark-mode');
        icon.className = 'fas fa-moon';
    }
}

// ============================================================
// ✏️ CONTENT FUNCTIONS
// ============================================================

function applyContentSettings() {
    // Hero
    document.querySelectorAll('[data-editable]').forEach(el => {
        const key = el.dataset.editable;
        if (contentSettings[key] !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.value = contentSettings[key];
            } else {
                el.textContent = contentSettings[key];
            }
        }
    });
    
    // Blog posts
    renderBlogPosts();
}

function renderBlogPosts() {
    const container = document.getElementById('blog-container');
    if (!container) return;
    
    container.innerHTML = contentSettings.blogPosts.map(post => `
        <div class="blog-card">
            <div class="blog-icon"><i class="fas ${post.icon || 'fa-newspaper'}"></i></div>
            <h3>${post.title}</h3>
            <p>${post.desc}</p>
            <span class="blog-date">${post.date}</span>
        </div>
    `).join('');
}

// ============================================================
// 🎨 APPLY HOME SETTINGS
// ============================================================

function applyHomeSettings() {
    // Hero image with adjustable height/width
    const heroImg = document.getElementById('hero-featured-image');
    const heroPlaceholder = document.getElementById('hero-image-placeholder');
    
    if (homeSettings.heroImage) {
        heroImg.src = homeSettings.heroImage;
        heroImg.style.display = 'block';
        heroPlaceholder.style.display = 'none';
        
        // Apply custom sizing
        const height = homeSettings.heroImageHeight || '350';
        const width = homeSettings.heroImageWidth || '100';
        
        if (homeSettings.heroImageType === 'banner') {
            heroImg.style.width = width + '%';
            heroImg.style.maxHeight = height + 'px';
            heroImg.style.objectFit = 'cover';
            heroImg.style.borderRadius = '20px';
            heroImg.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
        } else {
            heroImg.style.width = width + '%';
            heroImg.style.maxHeight = height + 'px';
            heroImg.style.objectFit = 'contain';
            heroImg.style.borderRadius = '20px';
            heroImg.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
        }
    } else {
        heroImg.style.display = 'none';
        heroPlaceholder.style.display = 'flex';
    }
}

// ============================================================
// 📊 STATISTICS FUNCTIONS
// ============================================================

function renderStats() {
    const container = document.getElementById('hero-stats-container');
    if (!container) return;
    const activeStats = stats.filter(s => s.active);
    container.innerHTML = activeStats.map(s => `
        <div class="stat-item" data-id="${s.id}">
            <span class="stat-number count-up">${s.number}</span>
            <span class="stat-label">${s.label}</span>
        </div>
    `).join('');
}

function animateCounters() {
    const counters = document.querySelectorAll('.count-up');
    counters.forEach(counter => {
        const text = counter.textContent;
        const num = parseInt(text.replace(/[^0-9.]/g, ''));
        if (isNaN(num)) return;
        
        const isCurrency = text.includes('₹');
        const isPlus = text.includes('+');
        const suffix = text.replace(/[0-9.]/g, '');
        
        let current = 0;
        const increment = num / 50;
        
        const updateCounter = () => {
            current += increment;
            if (current >= num) {
                counter.textContent = text;
                return;
            }
            const displayNum = Math.floor(current);
            counter.textContent = (isCurrency ? '₹' : '') + displayNum + suffix;
            setTimeout(updateCounter, 30);
        };
        updateCounter();
    });
}

// ============================================================
// 🔐 AUTH FUNCTIONS
// ============================================================

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const errorEl = document.getElementById('login-error');

    if (username === adminUsername && password === adminPassword) {
        isLoggedIn = true;
        document.getElementById('login-modal').classList.add('hidden');
        toggleAdmin();
        errorEl.style.display = 'none';
    } else {
        errorEl.style.display = 'block';
    }
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
}

function toggleAdmin() {
    if (!isLoggedIn) {
        document.getElementById('login-modal').classList.remove('hidden');
        return;
    }
    const panel = document.getElementById('admin-panel');
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
        renderAdminProjects();
    }
}

// ============================================================
// 🖥️ RENDER FUNCTIONS
// ============================================================

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    
    container.innerHTML = projects.map(p => {
        const allImages = [p.image, ...(p.images || [])].filter(img => img && img.trim() !== '');
        const hasImages = allImages.length > 0;
        
        return `
            <div class="project-card" onclick="openProjectDetail(${p.id})">
                <img src="${p.image || 'https://placehold.co/600x400/0a5c8c/white?text=Project'}" alt="${p.title}" />
                <div class="project-hover-images">
                    ${hasImages ? allImages.slice(0, 6).map(img => `<img src="${img}" alt="Project image" />`).join('') : '<span class="no-images">No additional images</span>'}
                </div>
                <div class="project-body">
                    <span class="category">${p.category}</span>
                    <h3 style="color: ${p.color || '#0f172a'};">${p.title}</h3>
                    <p>${p.desc}</p>
                    <div>
                        ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    </div>
                    ${p.benefits ? `<div class="benefits"><i class="fas fa-star"></i> ${p.benefits}</div>` : ''}
                    ${p.url ? `<div style="margin-top: 8px;"><a href="${p.url}" target="_blank" onclick="event.stopPropagation();" class="btn btn-primary" style="padding: 6px 16px; font-size: 13px;"><i class="fas fa-external-link-alt"></i> Go to Project File</a></div>` : ''}
                    <button class="view-details-btn" onclick="event.stopPropagation(); openProjectDetail(${p.id})">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;
    
    container.innerHTML = skills.map(s => `
        <div class="skill-card">
            <h4>${s.category}</h4>
            ${s.items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
        </div>
    `).join('');
}

function renderServices() {
    const container = document.getElementById('services-container');
    if (!container) return;
    
    container.innerHTML = services.map(s => `
        <div class="service-card">
            <div class="service-icon">
                <i class="fas ${s.icon || 'fa-chart-line'}"></i>
            </div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
            <ul class="service-features">
                ${s.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

function renderContact() {
    const emailEl = document.getElementById('contact-email');
    const phoneEl = document.getElementById('contact-phone');
    const linkedinEl = document.getElementById('social-linkedin');
    const githubEl = document.getElementById('social-github');
    const twitterEl = document.getElementById('social-twitter');
    const youtubeEl = document.getElementById('social-youtube');
    
    if (emailEl) emailEl.textContent = profile.email || 'hello@yourdomain.com';
    if (phoneEl) phoneEl.textContent = profile.phone || '+1 234 567 890';
    if (linkedinEl) linkedinEl.href = profile.linkedin || '#';
    if (githubEl) githubEl.href = profile.github || '#';
    if (twitterEl) twitterEl.href = profile.twitter || '#';
    if (youtubeEl) youtubeEl.href = profile.youtube || '#';
}

function renderTimeline() {
    const container = document.getElementById('about-timeline');
    if (!container) return;
    
    container.innerHTML = profile.experience.map(exp => `
        <li>
            <span class="year">${exp.period}</span>
            <div>
                <strong>${exp.title}</strong>
                <span class="company">${exp.company}</span>
            </div>
        </li>
    `).join('');
}

function updateBrand() {
    const brandEls = document.querySelectorAll('#brand-name, #footer-brand-name, #footer-brand-name-bottom');
    brandEls.forEach(el => {
        if (el) el.textContent = brandSettings.name;
    });
}

// ============================================================
// 👤 PROFILE MODULE
// ============================================================

function renderProfileModule() {
    const imgEl = document.getElementById('profile-module-image');
    const placeholderEl = document.getElementById('profile-module-placeholder');
    if (profile.profileImage) {
        imgEl.src = profile.profileImage;
        imgEl.style.display = 'block';
        placeholderEl.style.display = 'none';
    } else {
        imgEl.style.display = 'none';
        placeholderEl.style.display = 'flex';
    }
    
    document.getElementById('profile-module-name').textContent = profile.name || 'CA John Doe';
    document.getElementById('profile-module-title').textContent = profile.title || 'Chartered Accountant & Business Consultant';
    document.getElementById('profile-module-bio').textContent = profile.bio || 'Experienced CA with expertise in financial management, business intelligence, and process automation.';
    
    document.getElementById('profile-module-linkedin').href = profile.linkedin || '#';
    document.getElementById('profile-module-github').href = profile.github || '#';
    document.getElementById('profile-module-twitter').href = profile.twitter || '#';
    document.getElementById('profile-module-youtube').href = profile.youtube || '#';
    
    // Professional Name
    document.getElementById('professional-name').textContent = profile.name || 'CA John Doe';
    document.getElementById('professional-title').textContent = profile.title || 'Chartered Accountant & Business Consultant';
    document.getElementById('professional-bio').textContent = profile.bio || 'With over 10 years of experience in financial management, business intelligence, and process automation.';
    
    // Qualifications (Education) - FIXED
    const qualContainer = document.getElementById('profile-qualifications');
    if (profile.education && profile.education.length > 0) {
        qualContainer.innerHTML = profile.education.map(edu => `
            <li>
                <strong>${edu.degree || 'N/A'}</strong> - ${edu.institution || 'N/A'} (${edu.year || 'N/A'})
                ${edu.reference ? `<br><span style="font-size: 12px; color: #94a3b8;">${edu.reference}</span>` : ''}
            </li>
        `).join('');
    } else {
        qualContainer.innerHTML = '<li>No qualifications added</li>';
    }
    
    // Experience
    const expContainer = document.getElementById('profile-experience-module');
    if (profile.experience && profile.experience.length > 0) {
        expContainer.innerHTML = profile.experience.map(exp => `
            <li><strong>${exp.title || 'N/A'}</strong> - ${exp.company || 'N/A'} (${exp.period || 'N/A'})</li>
        `).join('');
    } else {
        expContainer.innerHTML = '<li>No experience added</li>';
    }
    
    // Major Projects
    const projectContainer = document.getElementById('profile-projects-module');
    const topProjects = projects.slice(0, 5);
    if (topProjects.length > 0) {
        projectContainer.innerHTML = topProjects.map(p => `
            <li><strong>${p.title || 'N/A'}</strong> - ${p.category || 'N/A'}</li>
        `).join('');
    } else {
        projectContainer.innerHTML = '<li>No projects available</li>';
    }
    
    // Skills
    const skillContainer = document.getElementById('profile-skills-module');
    const allSkills = skills.flatMap(s => s.items);
    if (allSkills.length > 0) {
        skillContainer.innerHTML = allSkills.map(skill => `
            <span class="skill-tag">${skill}</span>
        `).join('');
    } else {
        skillContainer.innerHTML = '<p>No skills added</p>';
    }
    
    // Resume link
    const resumeLink = document.getElementById('profile-resume-link');
    if (resumeData.fileData) {
        const blob = base64ToBlob(resumeData.fileData, resumeData.fileType);
        const url = URL.createObjectURL(blob);
        resumeLink.href = url;
        resumeLink.download = resumeData.fileName || 'resume.pdf';
        resumeLink.innerHTML = `<i class="fas fa-file-pdf"></i> Download Resume (${resumeData.fileName})`;
        resumeLink.style.display = 'inline-flex';
    } else {
        resumeLink.href = '#';
        resumeLink.download = '';
        resumeLink.innerHTML = `<i class="fas fa-file-pdf"></i> No Resume Uploaded`;
        resumeLink.style.display = 'inline-flex';
    }
}

// ============================================================
// 📄 RESUME FUNCTIONS
// ============================================================

function renderResume() {
    const downloadLink = document.getElementById('resume-download-link');
    const fileNameEl = document.getElementById('resume-file-name');
    const iframe = document.getElementById('resume-iframe');
    const previewContainer = document.getElementById('resume-preview');
    
    if (resumeData.fileData) {
        const blob = base64ToBlob(resumeData.fileData, resumeData.fileType);
        const url = URL.createObjectURL(blob);
        downloadLink.href = url;
        downloadLink.download = resumeData.fileName || 'resume.pdf';
        fileNameEl.textContent = `📄 ${resumeData.fileName} (${(resumeData.fileSize / 1024).toFixed(1)} KB)`;
        
        if (resumeData.fileType === 'application/pdf') {
            iframe.src = url;
            previewContainer.style.display = 'block';
        } else {
            previewContainer.style.display = 'none';
        }
    } else {
        downloadLink.href = '#';
        downloadLink.download = '';
        fileNameEl.textContent = 'No resume uploaded yet';
        previewContainer.style.display = 'none';
    }
}

function base64ToBlob(base64, mimeType) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
}

function viewResumeOnline() {
    if (resumeData.fileData && resumeData.fileType === 'application/pdf') {
        const blob = base64ToBlob(resumeData.fileData, resumeData.fileType);
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    } else if (resumeData.fileData) {
        alert('Online preview is only available for PDF files. Please download the file to view it.');
    } else {
        alert('No resume uploaded yet.');
    }
}

// ============================================================
// 🖼️ PROJECT DETAIL MODAL
// ============================================================

function openProjectDetail(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    
    currentProjectImages = [project.image, ...(project.images || [])].filter(img => img && img.trim() !== '');
    currentImageIndex = 0;
    
    const modal = document.getElementById('project-detail-modal');
    const titleEl = document.getElementById('detail-project-title');
    const content = document.getElementById('project-detail-content');
    
    titleEl.textContent = project.title;
    titleEl.style.color = project.color || '#0f172a';
    
    let imagesHtml = '';
    if (currentProjectImages.length > 0) {
        imagesHtml = `
            <div id="detail-image-section">
                <div id="detail-main-image-container">
                    <img id="detail-main-image" src="${currentProjectImages[0]}" alt="${project.title}" onclick="openFullImage()" />
                    <div id="detail-image-nav">
                        <button onclick="changeImage(-1)"><i class="fas fa-chevron-left"></i></button>
                        <span id="detail-image-counter">1/${currentProjectImages.length}</span>
                        <button onclick="changeImage(1)"><i class="fas fa-chevron-right"></i></button>
                    </div>
                </div>
                <div id="detail-thumbnails">
                    ${currentProjectImages.map((img, idx) => `
                        <img src="${img}" onclick="setCurrentImage(${idx})" class="${idx === 0 ? 'active-thumb' : ''}" alt="Thumbnail" />
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        imagesHtml = `
            <div id="detail-image-section">
                <div id="detail-main-image-container" style="background: #f8fafc; padding: 40px; text-align: center;">
                    <i class="fas fa-image" style="font-size: 48px; color: #94a3b8;"></i>
                    <p style="color: #94a3b8; margin-top: 12px;">No images available</p>
                </div>
            </div>
        `;
    }
    
    const techHtml = project.tech && project.tech.length > 0 
        ? `<div class="detail-meta">${project.tech.map(t => `<span class="tag">${t}</span>`).join('')}</div>`
        : '';
    
    const benefitsHtml = project.benefits 
        ? `<div class="detail-benefits"><i class="fas fa-star"></i> ${project.benefits}</div>`
        : '';
    
    const urlHtml = project.url 
        ? `<a href="${project.url}" target="_blank" class="btn btn-primary" style="margin-top: 12px; display: inline-flex;"><i class="fas fa-external-link-alt"></i> Go to Project File</a>`
        : '';
    
    content.innerHTML = `
        ${imagesHtml}
        <div id="detail-info-section">
            <div style="margin-bottom: 12px;">
                <span class="category" style="background: #e8f4f8; padding: 4px 14px; border-radius: 30px; font-size: 14px; font-weight: 600; color: #0a5c8c;">${project.category}</span>
            </div>
            <p style="color: var(--text-secondary); font-size: 16px; line-height: 1.8;">${project.desc}</p>
            ${techHtml}
            ${benefitsHtml}
            ${urlHtml}
        </div>
    `;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function setCurrentImage(index) {
    if (index >= 0 && index < currentProjectImages.length) {
        currentImageIndex = index;
        const mainImage = document.getElementById('detail-main-image');
        const counter = document.getElementById('detail-image-counter');
        const thumbnails = document.querySelectorAll('#detail-thumbnails img');
        
        mainImage.src = currentProjectImages[index];
        counter.textContent = `${index + 1}/${currentProjectImages.length}`;
        thumbnails.forEach((thumb, idx) => {
            thumb.classList.toggle('active-thumb', idx === index);
        });
    }
}

function changeImage(direction) {
    if (currentProjectImages.length === 0) return;
    currentImageIndex = (currentImageIndex + direction + currentProjectImages.length) % currentProjectImages.length;
    setCurrentImage(currentImageIndex);
}

function closeProjectDetail() {
    document.getElementById('project-detail-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// ============================================================
// 🖼️ FULL IMAGE VIEW
// ============================================================

function openFullImage() {
    if (currentProjectImages.length === 0) return;
    const modal = document.getElementById('full-image-modal');
    const img = document.getElementById('full-image-view');
    img.src = currentProjectImages[currentImageIndex];
    document.getElementById('full-image-counter-text').textContent = `${currentImageIndex + 1}/${currentProjectImages.length}`;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeFullImage() {
    document.getElementById('full-image-modal').classList.add('hidden');
    document.body.style.overflow = 'hidden';
}

function changeFullImage(direction) {
    if (currentProjectImages.length === 0) return;
    currentImageIndex = (currentImageIndex + direction + currentProjectImages.length) % currentProjectImages.length;
    const img = document.getElementById('full-image-view');
    img.src = currentProjectImages[currentImageIndex];
    document.getElementById('full-image-counter-text').textContent = `${currentImageIndex + 1}/${currentProjectImages.length}`;
}

// ============================================================
// 🛠️ ADMIN FUNCTIONS
// ============================================================

function showAdminTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.tab-btn[onclick*="${tab}"]`)?.classList.add('active');
    renderAdminProjects();
}

function renderAdminProjects() {
    const container = document.getElementById('admin-content');
    if (!container) return;
    
    const activeTab = document.querySelector('.tab-btn.active');
    const tab = activeTab ? activeTab.textContent.toLowerCase().trim() : 'projects';
    
    if (tab === '📁 projects' || tab === 'projects') {
        renderProjectsAdmin();
    } else if (tab === '⚡ skills' || tab === 'skills') {
        renderSkillsAdmin();
    } else if (tab === '💼 services' || tab === 'services') {
        renderServicesAdmin();
    } else if (tab === '👤 profile' || tab === 'profile') {
        renderProfileAdmin();
    } else if (tab === '📨 messages' || tab === 'messages') {
        renderMessagesAdmin();
    } else if (tab === '📸 images' || tab === 'images') {
        renderImagesAdmin();
    } else if (tab === '📄 home page' || tab === 'homepage') {
        renderHomePageSettings();
    } else if (tab === '📊 statistics' || tab === 'stats') {
        renderStatsAdmin();
    } else if (tab === '🏷️ brand' || tab === 'brand') {
        renderBrandAdmin();
    } else if (tab === '📄 resume' || tab === 'resume') {
        renderResumeAdmin();
    } else if (tab === '✏️ content' || tab === 'content') {
        renderContentAdmin();
    } else if (tab === '⚙️ settings' || tab === 'settings') {
        renderSettings();
    }
}

// ============================================================
// 📊 STATS ADMIN (with Edit)
// ============================================================

function renderStatsAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <h3>📊 Statistics Management</h3>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">Add, edit, or manage statistics displayed on the home page.</p>
        <button class="btn btn-primary" onclick="addStat()" style="margin-bottom: 16px;">
            <i class="fas fa-plus"></i> Add Statistic
        </button>
        ${stats.map(s => `
            <div class="admin-item">
                <div>
                    <strong>${s.number}</strong> - ${s.label}
                    <span style="margin-left: 12px; color: ${s.active ? '#2ecc71' : '#dc2626'}; font-size: 12px;">
                        ${s.active ? '✅ Active' : '❌ Inactive'}
                    </span>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-primary" onclick="editStat(${s.id})">✏️ Edit</button>
                    <button class="btn btn-primary" onclick="toggleStat(${s.id})">
                        ${s.active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button class="btn btn-danger" onclick="deleteStat(${s.id})">Delete</button>
                </div>
            </div>
        `).join('')}
    `;
}

function addStat() {
    const number = prompt('Enter stat number (e.g., 10+):');
    if (!number) return;
    const label = prompt('Enter stat label (e.g., Years Experience):');
    if (!label) return;
    stats.push({ id: Date.now(), number, label, active: true });
    saveData();
    renderAll();
}

function editStat(id) {
    const stat = stats.find(s => s.id === id);
    if (!stat) return;
    
    const newNumber = prompt('Edit stat number:', stat.number);
    if (newNumber === null) return;
    const newLabel = prompt('Edit stat label:', stat.label);
    if (newLabel === null) return;
    
    stat.number = newNumber.trim() || stat.number;
    stat.label = newLabel.trim() || stat.label;
    saveData();
    renderAll();
}

function toggleStat(id) {
    const stat = stats.find(s => s.id === id);
    if (stat) stat.active = !stat.active;
    saveData();
    renderAll();
}

function deleteStat(id) {
    if (!confirm('Delete this statistic?')) return;
    stats = stats.filter(s => s.id !== id);
    saveData();
    renderAll();
}

// ============================================================
// 🏷️ BRAND ADMIN
// ============================================================

function renderBrandAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <h3>🏷️ Brand Settings</h3>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">Control your brand name displayed throughout the website.</p>
        <form onsubmit="saveBrandSettings(event)">
            <div class="settings-group">
                <h4>Brand Name</h4>
                <input class="settings-input" id="brand-name-input" value="${brandSettings.name}" placeholder="Brand Name" />
                <p style="font-size: 12px; color: #94a3b8; margin-top: 4px;">This name appears in the logo, header, and footer.</p>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 12px;">
                <i class="fas fa-save"></i> Save Brand Settings
            </button>
        </form>
    `;
}

function saveBrandSettings(event) {
    event.preventDefault();
    brandSettings.name = document.getElementById('brand-name-input').value.trim() || 'FinPro';
    saveData();
    updateBrand();
    renderAll();
    alert('✅ Brand settings saved!');
}

// ============================================================
// 📄 HOME PAGE ADMIN
// ============================================================

function renderHomePageSettings() {
    const container = document.getElementById('admin-content');
    if (!container) return;

    container.innerHTML = `
        <h3>📄 Home Page Settings</h3>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">Edit your home page hero section content and image.</p>
        <form onsubmit="saveHomeSettings(event)">
            <div class="settings-group">
                <h4>Hero Image</h4>
                <div style="margin-bottom: 12px;">
                    <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 8px;">
                        <button type="button" class="btn btn-primary" onclick="openImageUploadModal('hero')">
                            <i class="fas fa-upload"></i> Upload Image
                        </button>
                        <button type="button" class="btn btn-danger" onclick="removeHeroImage()">
                            <i class="fas fa-trash"></i> Remove Image
                        </button>
                    </div>
                    <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-bottom: 8px;">
                        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                            <input type="radio" name="heroImageType" value="banner" ${homeSettings.heroImageType === 'banner' ? 'checked' : ''} />
                            Banner
                        </label>
                        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                            <input type="radio" name="heroImageType" value="large" ${homeSettings.heroImageType === 'large' ? 'checked' : ''} />
                            Large Image
                        </label>
                    </div>
                    <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 8px;">
                        <div>
                            <label class="settings-label">Image Height (px)</label>
                            <input class="settings-input" id="hero-image-height" value="${homeSettings.heroImageHeight || '350'}" style="width: 120px;" type="number" />
                        </div>
                        <div>
                            <label class="settings-label">Image Width (%)</label>
                            <input class="settings-input" id="hero-image-width" value="${homeSettings.heroImageWidth || '100'}" style="width: 120px;" type="number" />
                        </div>
                    </div>
                    <input id="hero-image-url" value="${homeSettings.heroImage || ''}" style="width: 100%; padding: 8px; border: 2px solid #e2e8f0; border-radius: 8px; margin-top: 8px;" placeholder="Image URL" />
                    ${homeSettings.heroImage ? `<img src="${homeSettings.heroImage}" style="max-width: 100%; max-height: 150px; border-radius: 8px; margin-top: 8px; object-fit: cover;" />` : ''}
                </div>
                
                <h4>Hero Section</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">Badge Text</label>
                        <input class="settings-input" id="home-badge" value="${homeSettings.heroBadge || 'Chartered Accountant'}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Title</label>
                        <input class="settings-input" id="home-title" value="${homeSettings.heroTitle || 'Business Solutions'}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Description</label>
                        <textarea class="settings-input" id="home-desc" rows="2">${homeSettings.heroDescription || 'Expert financial management, business intelligence, and automation solutions for modern enterprises.'}</textarea>
                    </div>
                    <div>
                        <label class="settings-label">Primary Button Text</label>
                        <input class="settings-input" id="home-btn1" value="${homeSettings.heroBtnPrimary || 'Explore Services'}" />
                    </div>
                    <div>
                        <label class="settings-label">Secondary Button Text</label>
                        <input class="settings-input" id="home-btn2" value="${homeSettings.heroBtnSecondary || 'Get in Touch'}" />
                    </div>
                </div>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 12px;">
                <i class="fas fa-save"></i> Save Home Page Settings
            </button>
        </form>
    `;
}

function saveHomeSettings(event) {
    event.preventDefault();
    
    homeSettings.heroBadge = document.getElementById('home-badge').value.trim() || 'Chartered Accountant';
    homeSettings.heroTitle = document.getElementById('home-title').value.trim() || 'Business Solutions';
    homeSettings.heroDescription = document.getElementById('home-desc').value.trim() || 'Expert financial management, business intelligence, and automation solutions for modern enterprises.';
    homeSettings.heroBtnPrimary = document.getElementById('home-btn1').value.trim() || 'Explore Services';
    homeSettings.heroBtnSecondary = document.getElementById('home-btn2').value.trim() || 'Get in Touch';
    
    const imageUrl = document.getElementById('hero-image-url').value.trim();
    if (imageUrl) {
        homeSettings.heroImage = imageUrl;
    }
    const imageType = document.querySelector('input[name="heroImageType"]:checked');
    if (imageType) {
        homeSettings.heroImageType = imageType.value;
    }
    
    const height = document.getElementById('hero-image-height').value;
    if (height) homeSettings.heroImageHeight = height;
    
    const width = document.getElementById('hero-image-width').value;
    if (width) homeSettings.heroImageWidth = width;

    saveData();
    applyHomeSettings();
    renderAll();
    alert('✅ Home page settings saved!');
}

function removeHeroImage() {
    if (!confirm('Remove hero image?')) return;
    homeSettings.heroImage = '';
    document.getElementById('hero-image-url').value = '';
    saveData();
    applyHomeSettings();
    renderAll();
    alert('✅ Hero image removed.');
}

// ============================================================
// 📄 RESUME ADMIN
// ============================================================

function renderResumeAdmin() {
    const container = document.getElementById('admin-content');
    if (!container) return;

    container.innerHTML = `
        <h3>📄 Resume Management</h3>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">Upload or update your resume/CV.</p>
        
        <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin-bottom: 20px; border: 1px solid #e2e8f0;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <strong>Current Resume:</strong>
                    <span id="resume-admin-status">${resumeData.fileName ? resumeData.fileName : 'No resume uploaded'}</span>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button class="btn btn-primary" onclick="openResumeUploadModal()">
                        <i class="fas fa-upload"></i> Upload New
                    </button>
                    ${resumeData.fileData ? `<button class="btn btn-danger" onclick="deleteResume()"><i class="fas fa-trash"></i> Delete</button>` : ''}
                </div>
            </div>
            ${resumeData.fileName ? `<div style="margin-top: 12px; font-size: 13px; color: #64748b;">Uploaded: ${new Date(resumeData.uploadedAt).toLocaleString()}</div>` : ''}
        </div>
        
        <div style="background: #e8f4f8; padding: 16px; border-radius: 12px;">
            <h4 style="margin-bottom: 8px;">📝 Resume Stats</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px;">
                <div><strong>Experience:</strong> ${profile.experience?.length || 0} entries</div>
                <div><strong>Education:</strong> ${profile.education?.length || 0} entries</div>
                <div><strong>Skills:</strong> ${skills.reduce((acc, s) => acc + s.items.length, 0)} skills</div>
                <div><strong>Projects:</strong> ${projects.length} projects</div>
            </div>
        </div>
    `;
}

function openResumeUploadModal() {
    document.getElementById('resume-upload-modal').classList.remove('hidden');
    document.getElementById('resume-file-input').value = '';
    document.getElementById('resume-file-preview').style.display = 'none';
}

function closeResumeUploadModal() {
    document.getElementById('resume-upload-modal').classList.add('hidden');
}

function previewResumeFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    document.getElementById('resume-file-name-preview').textContent = file.name + ` (${(file.size / 1024).toFixed(1)} KB)`;
    document.getElementById('resume-file-preview').style.display = 'block';
}

function uploadResume(event) {
    event.preventDefault();
    const fileInput = document.getElementById('resume-file-input');
    const file = fileInput.files[0];
    
    if (!file) {
        alert('Please select a file');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64 = e.target.result.split(',')[1];
        resumeData.fileName = file.name;
        resumeData.fileData = base64;
        resumeData.fileType = file.type;
        resumeData.fileSize = file.size;
        resumeData.uploadedAt = new Date().toISOString();
        
        saveData();
        closeResumeUploadModal();
        renderAll();
        alert('✅ Resume uploaded successfully!');
    };
    reader.readAsDataURL(file);
}

function deleteResume() {
    if (!confirm('Delete the uploaded resume?')) return;
    resumeData.fileName = '';
    resumeData.fileData = '';
    resumeData.fileType = '';
    resumeData.fileSize = 0;
    resumeData.uploadedAt = '';
    saveData();
    renderAll();
    alert('✅ Resume deleted.');
}

// ============================================================
// ✏️ CONTENT ADMIN
// ============================================================

function renderContentAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <h3>✏️ Content Management</h3>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">Edit all text content on your website. Changes will reflect everywhere.</p>
        <form onsubmit="saveContentSettings(event)">
            <div class="settings-group">
                <h4>🏠 Home Page</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">Hero Badge</label>
                        <input class="settings-input" name="heroBadge" value="${contentSettings.heroBadge || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Hero Title</label>
                        <input class="settings-input" name="heroTitle" value="${contentSettings.heroTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Hero Description</label>
                        <textarea class="settings-input" name="heroDescription" rows="2">${contentSettings.heroDescription || ''}</textarea>
                    </div>
                    <div>
                        <label class="settings-label">Primary Button</label>
                        <input class="settings-input" name="heroBtnPrimary" value="${contentSettings.heroBtnPrimary || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Secondary Button</label>
                        <input class="settings-input" name="heroBtnSecondary" value="${contentSettings.heroBtnSecondary || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Floating Badge</label>
                        <input class="settings-input" name="floatingBadge" value="${contentSettings.floatingBadge || ''}" />
                    </div>
                </div>
            </div>
            
            <div class="settings-group">
                <h4>👤 About & Profile</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">About Title</label>
                        <input class="settings-input" name="aboutTitle" value="${contentSettings.aboutTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Professional Name</label>
                        <input class="settings-input" name="professionalName" value="${contentSettings.professionalName || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Professional Title</label>
                        <input class="settings-input" name="professionalTitle" value="${contentSettings.professionalTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Professional Bio</label>
                        <textarea class="settings-input" name="professionalBio" rows="3">${contentSettings.professionalBio || ''}</textarea>
                    </div>
                    <div class="full-width">
                        <label class="settings-label">About Badge</label>
                        <input class="settings-input" name="aboutBadge" value="${contentSettings.aboutBadge || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">About Bio</label>
                        <textarea class="settings-input" name="aboutBio" rows="2">${contentSettings.aboutBio || ''}</textarea>
                    </div>
                    <div class="full-width">
                        <label class="settings-label">About Bio 2</label>
                        <textarea class="settings-input" name="aboutBio2" rows="2">${contentSettings.aboutBio2 || ''}</textarea>
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Journey Title</label>
                        <input class="settings-input" name="journeyTitle" value="${contentSettings.journeyTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Profile Title</label>
                        <input class="settings-input" name="profileTitle" value="${contentSettings.profileTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Profile Name</label>
                        <input class="settings-input" name="profileName" value="${contentSettings.profileName || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Profile Title Text</label>
                        <input class="settings-input" name="profileTitleText" value="${contentSettings.profileTitleText || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Profile Bio</label>
                        <textarea class="settings-input" name="profileBio" rows="2">${contentSettings.profileBio || ''}</textarea>
                    </div>
                    <div>
                        <label class="settings-label">Qualifications Title</label>
                        <input class="settings-input" name="qualificationsTitle" value="${contentSettings.qualificationsTitle || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Experience Title</label>
                        <input class="settings-input" name="experienceTitle" value="${contentSettings.experienceTitle || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Projects Title</label>
                        <input class="settings-input" name="projectsTitle" value="${contentSettings.projectsTitle || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Skills Title</label>
                        <input class="settings-input" name="skillsTitle" value="${contentSettings.skillsTitle || ''}" />
                    </div>
                </div>
            </div>
            
            <div class="settings-group">
                <h4>💼 Services & Skills</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">Services Title</label>
                        <input class="settings-input" name="servicesTitle" value="${contentSettings.servicesTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Skills Section Title</label>
                        <input class="settings-input" name="skillsSectionTitle" value="${contentSettings.skillsSectionTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Projects Section Title</label>
                        <input class="settings-input" name="projectsSectionTitle" value="${contentSettings.projectsSectionTitle || ''}" />
                    </div>
                </div>
            </div>
            
            <div class="settings-group">
                <h4>📄 Resume</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">Resume Title</label>
                        <input class="settings-input" name="resumeTitle" value="${contentSettings.resumeTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Resume Card Title</label>
                        <input class="settings-input" name="resumeCardTitle" value="${contentSettings.resumeCardTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Resume Card Description</label>
                        <input class="settings-input" name="resumeCardDesc" value="${contentSettings.resumeCardDesc || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Quick Overview Title</label>
                        <input class="settings-input" name="quickOverviewTitle" value="${contentSettings.quickOverviewTitle || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Stat 1 Label</label>
                        <input class="settings-input" name="resumeStat1" value="${contentSettings.resumeStat1 || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Stat 2 Label</label>
                        <input class="settings-input" name="resumeStat2" value="${contentSettings.resumeStat2 || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Stat 3 Label</label>
                        <input class="settings-input" name="resumeStat3" value="${contentSettings.resumeStat3 || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Stat 4 Label</label>
                        <input class="settings-input" name="resumeStat4" value="${contentSettings.resumeStat4 || ''}" />
                    </div>
                </div>
            </div>
            
            <div class="settings-group">
                <h4>📰 Blog</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">Blog Title</label>
                        <input class="settings-input" name="blogTitle" value="${contentSettings.blogTitle || ''}" />
                    </div>
                </div>
                <div style="margin-top: 12px;">
                    <p style="font-size: 13px; color: #64748b;">Blog posts are managed in the code. Contact developer to modify.</p>
                </div>
            </div>
            
            <div class="settings-group">
                <h4>📞 Contact</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">Contact Title</label>
                        <input class="settings-input" name="contactTitle" value="${contentSettings.contactTitle || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Contact Heading</label>
                        <input class="settings-input" name="contactHeading" value="${contentSettings.contactHeading || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Contact Description</label>
                        <textarea class="settings-input" name="contactDesc" rows="2">${contentSettings.contactDesc || ''}</textarea>
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Contact Email</label>
                        <input class="settings-input" name="contactEmail" value="${contentSettings.contactEmail || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Contact Phone</label>
                        <input class="settings-input" name="contactPhone" value="${contentSettings.contactPhone || ''}" />
                    </div>
                    <div class="full-width">
                        <label class="settings-label">Newsletter Title</label>
                        <input class="settings-input" name="newsletterTitle" value="${contentSettings.newsletterTitle || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Newsletter Button</label>
                        <input class="settings-input" name="newsletterBtn" value="${contentSettings.newsletterBtn || ''}" />
                    </div>
                    <div>
                        <label class="settings-label">Contact Badge</label>
                        <input class="settings-input" name="contactBadge" value="${contentSettings.contactBadge || ''}" />
                    </div>
                </div>
            </div>
            
            <div class="settings-group">
                <h4>🔻 Footer</h4>
                <div class="settings-row">
                    <div class="full-width">
                        <label class="settings-label">Footer Tagline</label>
                        <input class="settings-input" name="footerTagline" value="${contentSettings.footerTagline || ''}" />
                    </div>
                </div>
            </div>
            
            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 12px;">
                <i class="fas fa-save"></i> Save All Content
            </button>
        </form>
    `;
}

function saveContentSettings(event) {
    event.preventDefault();
    const form = event.target;
    const inputs = form.querySelectorAll('[name]');
    
    inputs.forEach(input => {
        const key = input.name;
        if (contentSettings[key] !== undefined) {
            contentSettings[key] = input.value.trim() || contentSettings[key];
        }
    });
    
    saveData();
    applyContentSettings();
    renderAll();
    alert('✅ All content updated successfully!');
}

// ============================================================
// ⚙️ SETTINGS
// ============================================================

function renderSettings() {
    const container = document.getElementById('admin-content');
    if (!container) return;

    container.innerHTML = `
        <h3>⚙️ Admin Settings</h3>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">Change your admin login credentials.</p>
        <form onsubmit="saveSettings(event)">
            <div class="settings-group">
                <h4>🔐 Admin Login</h4>
                <div class="settings-row">
                    <div>
                        <label class="settings-label">Username</label>
                        <input class="settings-input" id="settings-username" value="${adminUsername || 'admin'}" />
                    </div>
                    <div>
                        <label class="settings-label">Password</label>
                        <input class="settings-input" id="settings-password" value="${adminPassword || 'admin123'}" type="text" />
                    </div>
                </div>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 12px;">
                <i class="fas fa-save"></i> Save Settings
            </button>
        </form>
    `;
}

function saveSettings(event) {
    event.preventDefault();
    adminUsername = document.getElementById('settings-username').value.trim() || 'admin';
    adminPassword = document.getElementById('settings-password').value.trim() || 'admin123';
    saveData();
    alert('✅ Settings saved successfully! Next time login with new credentials.');
}

// ============================================================
// 🖼️ IMAGE FUNCTIONS
// ============================================================

function openImageUploadModal(target) {
    document.getElementById('image-upload-modal').classList.remove('hidden');
    document.getElementById('image-upload-modal').dataset.target = target;
    document.getElementById('image-name-input').value = '';
    document.getElementById('image-preview-container').style.display = 'none';
    document.getElementById('image-file-input').value = '';
    selectedImageForUpload = null;
}

function closeImageUploadModal() {
    document.getElementById('image-upload-modal').classList.add('hidden');
}

function previewImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('image-preview').src = e.target.result;
        document.getElementById('image-preview-container').style.display = 'block';
        selectedImageForUpload = e.target.result;
    };
    reader.readAsDataURL(file);
}

function uploadImage(event) {
    event.preventDefault();
    const name = document.getElementById('image-name-input').value.trim() || 'image-' + (uploadedImages.length + 1);
    const target = document.getElementById('image-upload-modal').dataset.target || 'gallery';
    
    if (!selectedImageForUpload) {
        alert('Please select an image first');
        return;
    }
    
    if (target === 'hero') {
        homeSettings.heroImage = selectedImageForUpload;
        document.getElementById('hero-image-url').value = selectedImageForUpload;
        saveData();
        applyHomeSettings();
        closeImageUploadModal();
        renderAll();
        alert('✅ Hero image updated!');
        return;
    }
    
    if (target === 'profile') {
        profile.profileImage = selectedImageForUpload;
        document.getElementById('prof-profile-image').value = selectedImageForUpload;
        saveData();
        closeImageUploadModal();
        renderAll();
        alert('✅ Profile photo updated!');
        return;
    }
    
    uploadedImages.push({
        id: Date.now(),
        name: name,
        url: selectedImageForUpload
    });
    saveData();
    closeImageUploadModal();
    renderAll();
    alert('✅ Image uploaded successfully!');
}

function deleteImage(index) {
    if (!confirm('Delete this image?')) return;
    uploadedImages.splice(index, 1);
    saveData();
    renderAll();
}

function copyImageUrl(url) {
    navigator.clipboard.writeText(url).then(() => {
        alert('✅ Image URL copied to clipboard!');
    }).catch(() => {
        prompt('Copy this URL:', url);
    });
}

function removeProfilePhoto() {
    if (!confirm('Remove profile photo?')) return;
    profile.profileImage = '';
    saveData();
    renderAll();
}

// ============================================================
// 🖼️ IMAGE GALLERY FOR PROJECTS
// ============================================================

function renderProjectImageGallery() {
    const gallery = document.getElementById('image-gallery');
    if (!gallery) return;
    const currentImage = document.getElementById('p-image').value;
    gallery.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; gap: 8px; width: 100%;">
            ${uploadedImages.length === 0 ? '<p style="color: #94a3b8; font-size: 14px;">No images uploaded. Go to Images tab to upload.</p>' : ''}
            ${uploadedImages.map(img => `
                <div style="position: relative; cursor: pointer; ${currentImage === img.url ? 'border: 3px solid #0a5c8c; border-radius: 8px;' : ''}" onclick="selectGalleryImage('${img.url}')">
                    <img src="${img.url}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 8px;" title="${img.name}" />
                    ${currentImage === img.url ? '<span style="position: absolute; top: -4px; right: -4px; background: #0a5c8c; color: white; border-radius: 50%; width: 18px; height: 18px; font-size: 10px; display: flex; align-items: center; justify-content: center;">✓</span>' : ''}
                </div>
            `).join('')}
        </div>
    `;
}

function renderMultiImageGallery() {
    const gallery = document.getElementById('multi-image-gallery');
    if (!gallery) return;
    const currentImages = tempMultiImages || [];
    gallery.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; gap: 8px; width: 100%;">
            ${uploadedImages.length === 0 ? '<p style="color: #94a3b8; font-size: 14px;">No images uploaded. Go to Images tab to upload.</p>' : ''}
            ${uploadedImages.map(img => {
                const isSelected = currentImages.includes(img.url);
                return `
                    <div style="position: relative; cursor: pointer; ${isSelected ? 'border: 3px solid #0a5c8c; border-radius: 8px;' : ''}" onclick="toggleMultiImage('${img.url}')">
                        <img src="${img.url}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; opacity: ${isSelected ? '1' : '0.6'};" title="${img.name}" />
                        ${isSelected ? '<span style="position: absolute; top: -4px; right: -4px; background: #0a5c8c; color: white; border-radius: 50%; width: 18px; height: 18px; font-size: 10px; display: flex; align-items: center; justify-content: center;">✓</span>' : ''}
                    </div>
                `;
            }).join('')}
        </div>
    `;
    const selectedContainer = document.getElementById('selected-multi-images');
    if (selectedContainer) {
        selectedContainer.innerHTML = currentImages.map(url => `
            <div class="multi-image-item">
                <img src="${url}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;" />
                <button class="remove-image-btn" onclick="removeMultiImage('${url}')">✕</button>
            </div>
        `).join('');
    }
}

function selectGalleryImage(url) {
    document.getElementById('p-image').value = url;
    renderProjectImageGallery();
}

function removeMainImage() {
    document.getElementById('p-image').value = '';
    renderProjectImageGallery();
}

function toggleMultiImage(url) {
    const current = tempMultiImages || [];
    const index = current.indexOf(url);
    if (index > -1) {
        current.splice(index, 1);
    } else {
        current.push(url);
    }
    tempMultiImages = current;
    renderMultiImageGallery();
}

function removeMultiImage(url) {
    const current = tempMultiImages || [];
    const index = current.indexOf(url);
    if (index > -1) {
        current.splice(index, 1);
        tempMultiImages = current;
        renderMultiImageGallery();
    }
}

// ============================================================
// 🛠️ PROJECTS ADMIN
// ============================================================

function renderProjectsAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <h3>📁 Projects (${projects.length})</h3>
            <button class="btn btn-primary" onclick="openProjectModal()">
                <i class="fas fa-plus"></i> Add Project
            </button>
        </div>
        ${projects.map(p => `
            <div class="admin-item">
                <div>
                    <strong style="color: ${p.color || '#0f172a'};">${p.title}</strong>
                    <span style="color: #64748b; font-size: 14px; margin-left: 8px;">${p.category}</span>
                    ${p.image ? `<img src="${p.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; margin-left: 8px; vertical-align: middle;" />` : ''}
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-primary" onclick="editProject(${p.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProject(${p.id})">Delete</button>
                </div>
            </div>
        `).join('')}
        ${projects.length === 0 ? '<p style="color: #94a3b8; text-align: center; padding: 20px;">No projects yet.</p>' : ''}
    `;
}

function openProjectModal(data = null) {
    const modal = document.getElementById('project-modal');
    const title = document.getElementById('modal-title');
    const pTitle = document.getElementById('p-title');
    const pCategory = document.getElementById('p-category');
    const pDesc = document.getElementById('p-desc');
    const pImage = document.getElementById('p-image');
    const pTech = document.getElementById('p-tech');
    const pBenefits = document.getElementById('p-benefits');
    const pColor = document.getElementById('p-color');
    const pUrl = document.getElementById('p-url');
    
    tempMultiImages = [];
    
    if (data) {
        title.textContent = 'Edit Project';
        pTitle.value = data.title || '';
        pCategory.value = data.category || '';
        pDesc.value = data.desc || '';
        pImage.value = data.image || '';
        pTech.value = data.tech?.join(', ') || '';
        pBenefits.value = data.benefits || '';
        pColor.value = data.color || '#0a5c8c';
        pUrl.value = data.url || '';
        tempMultiImages = data.images || [];
        editingProjectId = data.id;
    } else {
        title.textContent = 'Add Project';
        pTitle.value = '';
        pCategory.value = '';
        pDesc.value = '';
        pImage.value = '';
        pTech.value = '';
        pBenefits.value = '';
        pColor.value = '#0a5c8c';
        pUrl.value = '';
        tempMultiImages = [];
        editingProjectId = null;
    }
    
    modal.classList.remove('hidden');
    renderProjectImageGallery();
    renderMultiImageGallery();
}

function closeProjectModal() {
    document.getElementById('project-modal').classList.add('hidden');
}

function saveProject(event) {
    event.preventDefault();
    const title = document.getElementById('p-title').value.trim();
    const category = document.getElementById('p-category').value.trim();
    const desc = document.getElementById('p-desc').value.trim();
    const image = document.getElementById('p-image').value.trim();
    const tech = document.getElementById('p-tech').value.split(',').map(s => s.trim()).filter(s => s);
    const benefits = document.getElementById('p-benefits').value.trim();
    const color = document.getElementById('p-color').value;
    const url = document.getElementById('p-url').value.trim();
    const images = tempMultiImages || [];
    
    if (!title || !category || !desc) {
        alert('Please fill in Title, Category, and Description');
        return;
    }
    
    const projectData = { title, category, desc, image, images, tech, benefits, color, url };
    
    if (editingProjectId) {
        const index = projects.findIndex(p => p.id === editingProjectId);
        if (index !== -1) {
            projects[index] = { ...projects[index], ...projectData };
        }
    } else {
        projects.push({ id: Date.now(), ...projectData });
    }
    
    saveData();
    closeProjectModal();
    renderAll();
}

function editProject(id) {
    const project = projects.find(p => p.id === id);
    if (project) openProjectModal(project);
}

function deleteProject(id) {
    if (!confirm('Delete this project?')) return;
    projects = projects.filter(p => p.id !== id);
    saveData();
    renderAll();
}

// ============================================================
// 🛠️ SKILLS ADMIN
// ============================================================

function renderSkillsAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <h3>⚡ Skills (${skills.length} categories)</h3>
            <button class="btn btn-primary" onclick="openSkillModal()">
                <i class="fas fa-plus"></i> Add Category
            </button>
        </div>
        ${skills.map(s => `
            <div class="admin-item">
                <div>
                    <strong>${s.category}</strong>
                    <div style="margin-top: 4px;">
                        ${s.items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
                    </div>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-primary" onclick="editSkill('${s.category}')">Edit</button>
                    <button class="btn btn-danger" onclick="deleteSkill('${s.category}')">Delete</button>
                </div>
            </div>
        `).join('')}
        ${skills.length === 0 ? '<p style="color: #94a3b8; text-align: center; padding: 20px;">No skills yet.</p>' : ''}
    `;
}

function openSkillModal(data = null) {
    const modal = document.getElementById('skill-modal');
    const title = document.getElementById('skill-modal-title');
    const category = document.getElementById('s-category');
    const items = document.getElementById('s-items');
    
    if (data) {
        title.textContent = 'Edit Skill Category';
        category.value = data.category || '';
        items.value = data.items?.join(', ') || '';
        editingSkillCategory = data.category;
    } else {
        title.textContent = 'Add Skill Category';
        category.value = '';
        items.value = '';
        editingSkillCategory = null;
    }
    
    modal.classList.remove('hidden');
}

function closeSkillModal() {
    document.getElementById('skill-modal').classList.add('hidden');
}

function saveSkill(event) {
    event.preventDefault();
    const category = document.getElementById('s-category').value.trim();
    const items = document.getElementById('s-items').value.split(',').map(s => s.trim()).filter(s => s);
    
    if (!category || items.length === 0) {
        alert('Please fill in Category and at least one skill');
        return;
    }
    
    if (editingSkillCategory) {
        const index = skills.findIndex(s => s.category === editingSkillCategory);
        if (index !== -1) {
            skills[index] = { category, items };
        }
    } else {
        skills.push({ category, items });
    }
    
    saveData();
    closeSkillModal();
    renderAll();
}

function editSkill(category) {
    const skill = skills.find(s => s.category === category);
    if (skill) openSkillModal(skill);
}

function deleteSkill(category) {
    if (!confirm('Delete this skill category?')) return;
    skills = skills.filter(s => s.category !== category);
    saveData();
    renderAll();
}

// ============================================================
// 🛠️ SERVICES ADMIN
// ============================================================

function renderServicesAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <h3>💼 Services (${services.length})</h3>
            <button class="btn btn-primary" onclick="openServiceModal()">
                <i class="fas fa-plus"></i> Add Service
            </button>
        </div>
        ${services.map(s => `
            <div class="admin-item">
                <div>
                    <strong>${s.title}</strong>
                    <span style="color: #64748b; font-size: 14px; margin-left: 8px;">${s.features.length} features</span>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-primary" onclick="editService(${s.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteService(${s.id})">Delete</button>
                </div>
            </div>
        `).join('')}
        ${services.length === 0 ? '<p style="color: #94a3b8; text-align: center; padding: 20px;">No services added.</p>' : ''}
    `;
}

function openServiceModal(data = null) {
    const modal = document.getElementById('service-modal');
    const title = document.getElementById('service-modal-title');
    const svTitle = document.getElementById('sv-title');
    const svDesc = document.getElementById('sv-desc');
    const svIcon = document.getElementById('sv-icon');
    const svFeatures = document.getElementById('sv-features');
    
    if (data) {
        title.textContent = 'Edit Service';
        svTitle.value = data.title || '';
        svDesc.value = data.desc || '';
        svIcon.value = data.icon || 'fa-chart-line';
        svFeatures.value = data.features?.join(', ') || '';
        editingServiceId = data.id;
    } else {
        title.textContent = 'Add Service';
        svTitle.value = '';
        svDesc.value = '';
        svIcon.value = 'fa-chart-line';
        svFeatures.value = '';
        editingServiceId = null;
    }
    
    modal.classList.remove('hidden');
}

function closeServiceModal() {
    document.getElementById('service-modal').classList.add('hidden');
}

function saveService(event) {
    event.preventDefault();
    const title = document.getElementById('sv-title').value.trim();
    const desc = document.getElementById('sv-desc').value.trim();
    const icon = document.getElementById('sv-icon').value.trim() || 'fa-chart-line';
    const features = document.getElementById('sv-features').value.split(',').map(s => s.trim()).filter(s => s);
    
    if (!title || !desc || features.length === 0) {
        alert('Please fill in all fields');
        return;
    }
    
    const serviceData = { title, desc, icon, features };
    
    if (editingServiceId) {
        const index = services.findIndex(s => s.id === editingServiceId);
        if (index !== -1) {
            services[index] = { ...services[index], ...serviceData };
        }
    } else {
        services.push({ id: Date.now(), ...serviceData });
    }
    
    saveData();
    closeServiceModal();
    renderAll();
}

function editService(id) {
    const service = services.find(s => s.id === id);
    if (service) openServiceModal(service);
}

function deleteService(id) {
    if (!confirm('Delete this service?')) return;
    services = services.filter(s => s.id !== id);
    saveData();
    renderAll();
}

// ============================================================
// 👤 PROFILE ADMIN (FIXED Education)
// ============================================================

function renderProfileAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <h3>👤 Profile Information</h3>
        <form onsubmit="updateProfile(event)" style="margin-top: 16px;">
            <div style="margin-bottom: 16px;">
                <label style="font-weight: 600;">Profile Photo</label>
                <div style="display: flex; align-items: center; gap: 16px; margin-top: 8px; flex-wrap: wrap;">
                    ${profile.profileImage ? `<img src="${profile.profileImage}" class="profile-photo-preview" />` : '<div class="profile-photo-placeholder"><i class="fas fa-user"></i></div>'}
                    <div>
                        <button type="button" class="btn btn-primary" onclick="openImageUploadModal('profile')">
                            <i class="fas fa-upload"></i> Upload Photo
                        </button>
                        ${profile.profileImage ? `<button type="button" class="btn btn-danger" onclick="removeProfilePhoto()">Remove</button>` : ''}
                    </div>
                </div>
                <input id="prof-profile-image" value="${profile.profileImage || ''}" style="width: 100%; padding: 8px; border: 2px solid #e2e8f0; border-radius: 8px; margin-top: 8px;" placeholder="Or paste image URL here" />
            </div>
            <input id="prof-name" value="${profile.name || ''}" placeholder="Full Name" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <input id="prof-title" value="${profile.title || ''}" placeholder="Title" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <textarea id="prof-bio" rows="3" placeholder="Bio" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;">${profile.bio || ''}</textarea>
            <input id="prof-email" value="${profile.email || ''}" placeholder="Email" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <input id="prof-phone" value="${profile.phone || ''}" placeholder="Phone" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <input id="prof-linkedin" value="${profile.linkedin || ''}" placeholder="LinkedIn URL" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <input id="prof-github" value="${profile.github || ''}" placeholder="GitHub URL" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <input id="prof-twitter" value="${profile.twitter || ''}" placeholder="Twitter URL" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <input id="prof-youtube" value="${profile.youtube || ''}" placeholder="YouTube URL" style="width: 100%; padding: 10px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 10px;" />
            <button type="submit" class="btn btn-primary" style="width: 100%;">Save Profile</button>
        </form>
        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                <h4>Experience</h4>
                <button class="btn btn-primary" onclick="addExperience()" style="padding: 4px 12px; font-size: 12px;">+ Add</button>
            </div>
            ${profile.experience?.map((exp, i) => `
                <div class="admin-item">
                    <div>
                        <strong>${exp.title || 'N/A'}</strong> · ${exp.company || 'N/A'} (${exp.period || 'N/A'})
                    </div>
                    <button class="btn btn-danger" onclick="deleteExperience(${i})" style="padding: 4px 12px; font-size: 12px;">Delete</button>
                </div>
            `).join('') || '<p style="color: #94a3b8; padding: 8px 0;">No experience added.</p>'}
            
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 16px;">
                <h4>Education / Qualifications</h4>
                <button class="btn btn-primary" onclick="openEducationModal()" style="padding: 4px 12px; font-size: 12px;">+ Add</button>
            </div>
            ${profile.education?.map((edu, i) => `
                <div class="admin-item">
                    <div>
                        <strong>${edu.degree || 'N/A'}</strong> · ${edu.institution || 'N/A'} (${edu.year || 'N/A'})
                        ${edu.reference ? `<br><span style="font-size: 12px; color: #94a3b8;">${edu.reference}</span>` : ''}
                    </div>
                    <div class="admin-item-actions">
                        <button class="btn btn-primary" onclick="editEducation(${i})" style="padding: 4px 12px; font-size: 12px;">✏️ Edit</button>
                        <button class="btn btn-danger" onclick="deleteEducation(${i})" style="padding: 4px 12px; font-size: 12px;">Delete</button>
                    </div>
                </div>
            `).join('') || '<p style="color: #94a3b8; padding: 8px 0;">No education added.</p>'}
        </div>
    `;
}

function openEducationModal(data = null, index = null) {
    const modal = document.getElementById('education-modal');
    const title = document.getElementById('education-modal-title');
    const degree = document.getElementById('edu-degree');
    const institution = document.getElementById('edu-institution');
    const year = document.getElementById('edu-year');
    const reference = document.getElementById('edu-reference');
    
    if (data) {
        title.textContent = 'Edit Education';
        degree.value = data.degree || '';
        institution.value = data.institution || '';
        year.value = data.year || '';
        reference.value = data.reference || '';
        editingEducationIndex = index;
    } else {
        title.textContent = 'Add Education';
        degree.value = '';
        institution.value = '';
        year.value = '';
        reference.value = '';
        editingEducationIndex = null;
    }
    
    modal.classList.remove('hidden');
}

function closeEducationModal() {
    document.getElementById('education-modal').classList.add('hidden');
    editingEducationIndex = null;
}

function saveEducation(event) {
    event.preventDefault();
    const degree = document.getElementById('edu-degree').value.trim();
    const institution = document.getElementById('edu-institution').value.trim();
    const year = document.getElementById('edu-year').value.trim();
    const reference = document.getElementById('edu-reference').value.trim();
    
    if (!degree || !institution || !year) {
        alert('Please fill in Degree, Institution, and Year');
        return;
    }
    
    const eduData = { degree, institution, year, reference };
    
    if (editingEducationIndex !== null && editingEducationIndex >= 0) {
        profile.education[editingEducationIndex] = eduData;
    } else {
        profile.education = profile.education || [];
        profile.education.push(eduData);
    }
    
    saveData();
    closeEducationModal();
    renderAll();
    alert('✅ Education saved successfully!');
}

function editEducation(index) {
    const edu = profile.education[index];
    if (edu) openEducationModal(edu, index);
}

function deleteEducation(index) {
    if (!confirm('Delete this education entry?')) return;
    profile.education = profile.education.filter((_, i) => i !== index);
    saveData();
    renderAll();
}

function updateProfile(event) {
    event.preventDefault();
    profile.name = document.getElementById('prof-name').value.trim() || 'CA John Doe';
    profile.title = document.getElementById('prof-title').value.trim() || 'Chartered Accountant & Business Consultant';
    profile.bio = document.getElementById('prof-bio').value.trim() || "I'm a Chartered Accountant and Business Solutions Architect with expertise in financial management, business intelligence, and process automation.";
    profile.email = document.getElementById('prof-email').value.trim() || 'hello@yourdomain.com';
    profile.phone = document.getElementById('prof-phone').value.trim() || '+1 234 567 890';
    profile.linkedin = document.getElementById('prof-linkedin').value.trim() || '#';
    profile.github = document.getElementById('prof-github').value.trim() || '#';
    profile.twitter = document.getElementById('prof-twitter').value.trim() || '#';
    profile.youtube = document.getElementById('prof-youtube').value.trim() || '#';
    
    const imageInput = document.getElementById('prof-profile-image');
    if (imageInput) {
        profile.profileImage = imageInput.value.trim();
    }
    
    saveData();
    renderAll();
    alert('✅ Profile updated successfully!');
}

function addExperience() {
    const title = prompt('Job Title:');
    if (!title) return;
    const company = prompt('Company:');
    if (!company) return;
    const period = prompt('Period (e.g., 2020–Now):');
    if (!period) return;
    const description = prompt('Description:') || '';
    
    profile.experience = profile.experience || [];
    profile.experience.push({ title, company, period, description });
    saveData();
    renderAll();
}

function deleteExperience(index) {
    if (!confirm('Delete this experience?')) return;
    profile.experience = profile.experience.filter((_, i) => i !== index);
    saveData();
    renderAll();
}

// ============================================================
// 📨 MESSAGES
// ============================================================

function renderMessagesAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <h3>📨 Messages (${messages.length})</h3>
        ${messages.map((msg, i) => `
            <div class="admin-item">
                <div>
                    <strong>${msg.name}</strong> (${msg.email})
                    <div style="margin-top: 4px;">${msg.message}</div>
                    <span style="font-size: 12px; color: #94a3b8;">${new Date(msg.createdAt).toLocaleDateString()}</span>
                </div>
                <button class="btn btn-danger" onclick="deleteMessage(${i})">Delete</button>
            </div>
        `).join('')}
        ${messages.length === 0 ? '<p style="color: #94a3b8; text-align: center; padding: 20px;">No messages yet.</p>' : ''}
    `;
}

function sendMessage(event) {
    event.preventDefault();
    const name = document.getElementById('msg-name').value.trim();
    const email = document.getElementById('msg-email').value.trim();
    const subject = document.getElementById('msg-subject').value.trim();
    const message = document.getElementById('msg-message').value.trim();
    
    if (!name || !email || !subject || !message) {
        alert('Please fill all fields');
        return;
    }
    
    messages.push({ name, email, subject, message, createdAt: new Date().toISOString() });
    saveData();
    alert('✅ Message sent successfully!');
    document.getElementById('msg-name').value = '';
    document.getElementById('msg-email').value = '';
    document.getElementById('msg-subject').value = '';
    document.getElementById('msg-message').value = '';
}

function deleteMessage(index) {
    if (!confirm('Delete this message?')) return;
    messages = messages.filter((_, i) => i !== index);
    saveData();
    renderAll();
}

// ============================================================
// 📸 IMAGES ADMIN
// ============================================================

function renderImagesAdmin() {
    const container = document.getElementById('admin-content');
    container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <h3>📸 Image Gallery (${uploadedImages.length})</h3>
            <button class="btn btn-primary" onclick="openImageUploadModal('gallery')">
                <i class="fas fa-upload"></i> Upload Image
            </button>
        </div>
        <div class="image-grid-admin">
            ${uploadedImages.map((img, i) => `
                <div class="image-card-admin">
                    <img src="${img.url}" alt="${img.name}" />
                    <div class="image-name">${img.name}</div>
                    <div class="image-actions">
                        <button class="btn btn-primary" onclick="copyImageUrl('${img.url}')">Copy URL</button>
                        <button class="btn btn-danger" onclick="deleteImage(${i})">Delete</button>
                    </div>
                </div>
            `).join('')}
            ${uploadedImages.length === 0 ? '<p style="color: #94a3b8; text-align: center; padding: 40px;">No images uploaded yet. Click "Upload Image" to add images.</p>' : ''}
        </div>
    `;
}

// ============================================================
// 📰 NEWSLETTER
// ============================================================

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    if (!email) {
        alert('Please enter your email address');
        return;
    }
    alert(`✅ Thank you for subscribing! We'll send updates to ${email}`);
    document.getElementById('newsletter-email').value = '';
}

// ============================================================
// 🔄 RENDER ALL
// ============================================================

function renderAll() {
    renderStats();
    renderProjects();
    renderSkills();
    renderServices();
    renderContact();
    renderTimeline();
    renderResume();
    renderProfileModule();
    applyHomeSettings();
    applyContentSettings();
    updateBrand();
    loadTheme();
    
    // Profile photo display on about page
    const photoPreview = document.getElementById('profile-photo-preview');
    const photoPlaceholder = document.getElementById('profile-photo-placeholder');
    if (profile.profileImage) {
        if (photoPreview) {
            photoPreview.src = profile.profileImage;
            photoPreview.style.display = 'block';
        }
        if (photoPlaceholder) photoPlaceholder.style.display = 'none';
    } else {
        if (photoPreview) photoPreview.style.display = 'none';
        if (photoPlaceholder) photoPlaceholder.style.display = 'block';
    }
    
    // About bio
    const bioEl = document.getElementById('about-bio');
    if (bioEl && profile.bio) {
        bioEl.innerHTML = profile.bio;
    }
    
    // Resume stats update
    document.getElementById('resume-exp-years').textContent = stats.find(s => s.label === 'Years Experience')?.number || '10+';
    document.getElementById('resume-projects').textContent = projects.length + '+';
    document.getElementById('resume-clients').textContent = stats.find(s => s.label === 'Clients Served')?.number || '50+';
    document.getElementById('resume-certifications').textContent = '8';
    
    if (isLoggedIn) renderAdminProjects();
}

// ============================================================
// 📱 MOBILE MENU
// ============================================================

function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.classList.toggle('open');
}

// ============================================================
// 🔝 BACK TO TOP
// ============================================================

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// 🚀 INIT
// ============================================================

loadData();
renderAll();

// Hide loading spinner
setTimeout(() => {
    document.getElementById('loading-spinner').classList.add('hidden');
}, 500);

// Handle navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        document.querySelector('.nav-links').classList.remove('open');
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
    });
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Back to top visibility
window.addEventListener('scroll', function() {
    const btn = document.getElementById('back-to-top');
    if (window.scrollY > 300) {
        btn.classList.add('visible');
    } else {
        btn.classList.remove('visible');
    }
    
    // Animate counters on scroll
    if (!hasAnimated) {
        const statsSection = document.querySelector('.hero-stats');
        if (statsSection) {
            const rect = statsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                setTimeout(animateCounters, 300);
                hasAnimated = true;
            }
        }
    }
});

// Close modals on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
            modal.classList.add('hidden');
        });
        document.body.style.overflow = 'auto';
    }
});

console.log('🚀 FinPro Portfolio loaded successfully!');
console.log('📊 Projects:', projects.length);
console.log('⚡ Skills:', skills.length);
console.log('💼 Services:', services.length);
console.log('👤 Admin:', adminUsername);
console.log('🖼️ Images:', uploadedImages.length);
console.log('📄 Resume:', resumeData.fileName || 'Not uploaded');
console.log('📊 Statistics:', stats.length);
console.log('🏷️ Brand:', brandSettings.name);
console.log('🌓 Theme:', currentTheme);