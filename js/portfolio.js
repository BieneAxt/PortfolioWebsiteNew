const translations = {
            de: {
                'projects.details': 'Projekt ansehen ↗',
                'projects.play': 'Auf Roblox ansehen ↗',
                'projects.development': 'In Entwicklung',
                'nav.home': 'Startseite',
                'nav.projects': 'Projekte',
                'nav.contact': 'Kontakt',
                'hero.description': 'Willkommen auf meinem Portfolio! Hier präsentiere ich meine Coding-Projekte aus Leidenschaft und Schule.',
                'hero.button': 'Projekte Ansehen',
                'projects.title': 'Projekte',
                'projects.school': 'Schulprojekte',
                'projects.personal': 'Eigene Projekte',
                'projects.badge.school': 'Schule',



                'projects.school2.title': 'Cyber Security Website',
                'projects.school2.desc': 'Eine interaktive Website zum Erlernen von Datenschutz und Sicherheitsmaßnahmen.',
                'projects.school3.title': 'PWGenerator',
                'projects.school3.desc': 'Ein flexibler Passwort-Generator mit umfangreichen Konfigurationsoptionen.',

                'projects.personal1.desc': 'In der Sandgrube nach Lucky Stones suchen und sie mit der Spitzhacke aufschlagen.',

                'projects.personal2.desc': 'Eine Multiplayer-Arena mit Kacheln, die nach dem Betreten verschwinden.',

                'projects.personal3.desc': 'Mit einer Sticky Hand Eggs schnappen und daraus Pets ausbrüten.',
                'contact.title': 'Kontakt',
                'contact.subtitle': 'Schreib mir eine Nachricht',
                'contact.form.name': 'Name',
                'contact.form.email': 'E-Mail',
                'contact.form.subject': 'Betreff',
                'contact.form.message': 'Nachricht',
                'contact.button': 'Senden',
                'contact.connect': 'Kontaktiere mich'
            },
            en: {
                'projects.details': 'View project ↗',
                'projects.play': 'View on Roblox ↗',
                'projects.development': 'In development',
                'nav.home': 'Home',
                'nav.projects': 'Projects',
                'nav.contact': 'Contact',
                'hero.description': 'Welcome to my portfolio! Here I showcase my coding projects from passion and school.',
                'hero.button': 'View Projects',
                'projects.title': 'Projects',
                'projects.school': 'School Projects',
                'projects.personal': 'Personal Projects',
                'projects.badge.school': 'School',



                'projects.school2.title': 'Cyber Security Website',
                'projects.school2.desc': 'An interactive website for learning about data protection and security measures.',
                'projects.school3.title': 'PWGenerator',
                'projects.school3.desc': 'A flexible password generator with comprehensive configuration options.',

                'projects.personal1.desc': 'Search the sand pit for Lucky Stones and crack them open with a pickaxe.',

                'projects.personal2.desc': 'A multiplayer arena with tiles that disappear after you step on them.',

                'projects.personal3.desc': 'Grab eggs with a sticky hand and hatch them into pets.',
                'contact.title': 'Contact',
                'contact.subtitle': 'Get in Touch',
                'contact.form.name': 'Name',
                'contact.form.email': 'Email',
                'contact.form.message': 'Message',
                'contact.form.subject': 'Subject',
                'contact.button': 'Send',
                'contact.connect': 'Let\'s Connect'
            }
        };

const root = document.documentElement;
const languageButton = document.querySelector('#langToggle');
const themeButton = document.querySelector('#themeToggle');
const filters = [...document.querySelectorAll('.filter-btn')];
const sectionLinks = [...document.querySelectorAll('.nav-container a')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));

function setTheme(theme) {
    const light = theme === 'light';
    root.classList.toggle('light', light);
    root.classList.toggle('dark', !light);
    themeButton.setAttribute('aria-pressed', String(light));
    themeButton.querySelector('.icon-dark').style.display = light ? 'none' : 'block';
    themeButton.querySelector('.icon-light').style.display = light ? 'block' : 'none';
    themeButton.setAttribute('aria-label', root.lang === 'en'
        ? (light ? 'Enable dark mode' : 'Enable light mode')
        : (light ? 'Dunkle Ansicht aktivieren' : 'Helle Ansicht aktivieren'));
}

function setLanguage(lang) {
    root.lang = lang;
    const words = translations[lang];
    for (const element of document.querySelectorAll('[data-i18n]')) {
        element.textContent = words[element.dataset.i18n];
    }
    for (const field of document.querySelectorAll('[data-i18n-placeholder]')) {
        field.placeholder = words[field.dataset.i18nPlaceholder];
        field.setAttribute('aria-label', field.placeholder);
    }
    languageButton.textContent = lang.toUpperCase();
    languageButton.setAttribute('aria-label', lang === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln');
    languageButton.classList.toggle('active', lang === 'en');
    setTheme(root.classList.contains('light') ? 'light' : 'dark');
}

function markCurrentSection(index) {
    sectionLinks.forEach((link, position) => {
        if (position === index) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}

function updateCurrentSection() {
    const guide = Math.min(window.innerHeight * .42, 320);
    let current = 0;
    for (const [index, section] of sections.entries()) {
        if (section.getBoundingClientRect().top <= guide) current = index;
    }
    const scrollRoot = document.scrollingElement;
    if (scrollRoot.scrollTop > 0 && scrollRoot.scrollTop + window.innerHeight >= scrollRoot.scrollHeight - 2) {
        current = sections.length - 1;
    }
    markCurrentSection(current);
}

languageButton.addEventListener('click', () => {
    const next = root.lang === 'de' ? 'en' : 'de';
    localStorage.setItem('portfolio-language', next);
    setLanguage(next);
});
themeButton.addEventListener('click', () => {
    const next = root.classList.contains('light') ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', next);
    setTheme(next);
});
for (const filter of filters) {
    filter.addEventListener('click', () => {
        for (const button of filters) {
            const active = button === filter;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
            document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
        }
        updateCurrentSection();
    });
}

window.addEventListener('scroll', updateCurrentSection, { passive: true });
window.addEventListener('resize', updateCurrentSection);
window.addEventListener('load', updateCurrentSection);
setTheme((localStorage.getItem('portfolio-theme') ?? localStorage.getItem('theme')) === 'light' ? 'light' : 'dark');
setLanguage((localStorage.getItem('portfolio-language') ?? localStorage.getItem('language')) === 'en' ? 'en' : 'de');
updateCurrentSection();
