import cvData from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('lang') || 'es';

    // Elements
    const langToggleBtn = document.getElementById('lang-toggle');
    const langText = langToggleBtn.querySelector('.lang-text');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');
    const preloader = document.getElementById('preloader');
    const backToTop = document.querySelector('.back-to-top');
    const exportPdfBtn = document.getElementById('export-pdf');
    const contactForm = document.getElementById('contact-form');

    // --- LANGUAGE SWITCHER ---
    const updateContent = (lang) => {
        const data = cvData[lang];

        // Header
        document.getElementById('hero-title').textContent = data.header.title;
        document.getElementById('hero-name').textContent = data.header.name;
        document.getElementById('hero-summary').textContent = data.header.summary;
        document.getElementById('btn-download').textContent = data.header.buttons.download;
        document.getElementById('btn-github').querySelector('span').textContent = data.header.buttons.github;

        // About
        document.getElementById('about-title').textContent = data.about.title;
        document.getElementById('about-description').textContent = data.about.description;
        document.getElementById('offer-title').textContent = data.about.offerTitle;

        const offerList = document.getElementById('offer-list');
        offerList.innerHTML = data.about.offers.map(offer => `
            <li><i class='bx bx-check-circle'></i> <span>${offer}</span></li>
        `).join('');

        // Skills
        document.getElementById('skills-title').textContent = data.skills.title;
        const skillsContainer = document.getElementById('skills-container');
        skillsContainer.innerHTML = data.skills.categories.map(cat => `
            <div class="skill-category">
                <h3>${cat.name}</h3>
                ${cat.skills.map(skill => `
                    <div class="skill-item">
                        <div class="skill-info">
                            <span>${skill.name}</span>
                            <span>${skill.level}%</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-level="${skill.level}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('');

        // Experience
        document.getElementById('experience-title').textContent = data.experience.title;
        const experienceContainer = document.getElementById('experience-container');
        experienceContainer.innerHTML = data.experience.items.map(item => `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <span class="timeline-period">${item.period}</span>
                    <h3>${item.role}</h3>
                    <span class="company">${item.company}</span>
                    <ul class="achievement-list">
                        ${item.achievements.map(ach => `<li>${ach}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `).join('');

        // Projects
        document.getElementById('projects-title').textContent = data.projects.title;
        const projectsContainer = document.getElementById('projects-container');
        projectsContainer.innerHTML = data.projects.items.map(proj => `
            <div class="project-card">
                <div class="project-image">
                    <i class='bx bx-code-alt'></i>
                </div>
                <div class="project-info">
                    <div class="project-tech">
                        ${proj.tech.split(',').map(t => `<span class="tech-tag">${t.trim()}</span>`).join('')}
                    </div>
                    <h3>${proj.name}</h3>
                    <p>${proj.desc}</p>
                    <div class="project-links">
                        <a href="${proj.demo}" class="project-link" title="Demo"><i class='bx bx-link-external'></i></a>
                        <a href="${proj.repo}" class="project-link" title="Repo"><i class='bx bxl-github'></i></a>
                    </div>
                </div>
            </div>
        `).join('');

        // Tools Title
        document.getElementById('tools-title').textContent = data.tools.title;

        // Contact
        document.getElementById('contact-title').textContent = data.contact.title;
        document.getElementById('form-name').placeholder = data.contact.namePlaceholder;
        document.getElementById('form-email').placeholder = data.contact.emailPlaceholder;
        document.getElementById('form-message').placeholder = data.contact.messagePlaceholder;
        document.getElementById('btn-send').textContent = data.contact.send;

        // Footer
        document.getElementById('footer-rights').textContent = data.footer.rights;

        // Update nav links if they have keys (optional, but let's do common ones)
        if (lang === 'en') {
            document.querySelectorAll('[data-i18n-key]').forEach(el => {
                const key = el.getAttribute('data-i18n-key');
                if (key === 'nav.home') el.textContent = 'Home';
                if (key === 'nav.about') el.textContent = 'About';
                if (key === 'nav.skills') el.textContent = 'Skills';
                if (key === 'nav.experience') el.textContent = 'Experience';
                if (key === 'nav.projects') el.textContent = 'Projects';
                if (key === 'nav.contact') el.textContent = 'Contact';
            });
            langText.textContent = 'ES';
        } else {
            document.querySelectorAll('[data-i18n-key]').forEach(el => {
                const key = el.getAttribute('data-i18n-key');
                if (key === 'nav.home') el.textContent = 'Inicio';
                if (key === 'nav.about') el.textContent = 'Sobre Mí';
                if (key === 'nav.skills') el.textContent = 'Habilidades';
                if (key === 'nav.experience') el.textContent = 'Experiencia';
                if (key === 'nav.projects') el.textContent = 'Proyectos';
                if (key === 'nav.contact') el.textContent = 'Contacto';
            });
            langText.textContent = 'EN';
        }

        // Trigger animations for bars
        setTimeout(animateSkills, 500);
    };

    const animateSkills = () => {
        const bars = document.querySelectorAll('.skill-progress');
        bars.forEach(bar => {
            bar.style.width = bar.getAttribute('data-level');
        });
    };

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        localStorage.setItem('lang', currentLang);
        updateContent(currentLang);
    });

    // --- NAVBAR & SCROLL ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('active');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('active');
        }

        // Active link on scroll
        const sections = document.querySelectorAll('section');
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // --- MOBILE MENU ---
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.querySelector('i').classList.toggle('bx-x');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('bx-x');
        });
    });

    // --- PRELOADER ---
    window.addEventListener('load', () => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // --- PDF EXPORT ---
    exportPdfBtn.addEventListener('click', () => {
        window.print();
    });

    // --- CONTACT FORM ---
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('form-name').value;
        const email = document.getElementById('form-email').value;
        const message = document.getElementById('form-message').value;

        const subject = `Contacto Web CV - ${name}`;
        const body = `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`;

        window.location.href = `mailto:diego@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        const successMsg = cvData[currentLang].contact.success;
        alert(successMsg);
        contactForm.reset();
    });

    // Initialize content
    updateContent(currentLang);
});
