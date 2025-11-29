// Language management
let currentLang = 'bg';

const translations = {
    bg: {
        searchPlaceholder: 'Търсете домейн...',
        showing: 'Показани:',
        of: 'от',
        domains: 'домейна'
    },
    en: {
        searchPlaceholder: 'Search domain...',
        showing: 'Showing:',
        of: 'of',
        domains: 'domains'
    }
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    displayDomains();
    initSearch();
    initScrollToDomains();
    initScrollToRegisters();
    initLogoTitleButton();
});

// Language switcher
function initLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            switchLanguage(lang);
            
            // Update active button
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function switchLanguage(lang) {
    currentLang = lang;
    
    // Toggle language elements
    document.querySelectorAll('.lang-bg').forEach(el => {
        el.classList.toggle('hidden', lang !== 'bg');
    });
    document.querySelectorAll('.lang-en').forEach(el => {
        el.classList.toggle('hidden', lang !== 'en');
    });
    
    // Update search placeholder
    const searchInput = document.getElementById('domainSearch');
    if (searchInput) {
        searchInput.placeholder = translations[lang].searchPlaceholder;
    }
}

// Display all domains
function displayDomains() {
    const grid = document.getElementById('domainGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    scamDomains.forEach(domain => {
        const item = document.createElement('div');
        item.className = 'domain-item';
        item.textContent = domain;
        grid.appendChild(item);
    });
    
    updateDomainCount();
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('domainSearch');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterDomains(searchTerm);
    });
}

function filterDomains(searchTerm) {
    const items = document.querySelectorAll('.domain-item');
    
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        const matches = text.includes(searchTerm);
        item.classList.toggle('hidden', !matches);
    });
    
    updateDomainCount();
}

// Update domain count
function updateDomainCount() {
    const allItems = document.querySelectorAll('.domain-item');
    const visibleItems = document.querySelectorAll('.domain-item:not(.hidden)');
    
    // Update both language versions
    const totalCountEls = document.querySelectorAll('#totalCount');
    const visibleCountEls = document.querySelectorAll('#visibleCount');
    
    totalCountEls.forEach(el => {
        el.textContent = allItems.length;
    });
    
    visibleCountEls.forEach(el => {
        el.textContent = visibleItems.length;
    });
}

// Initialize scroll to domains button
function initScrollToDomains() {
    const scrollBtn = document.getElementById('scrollToDomainsBtn');
    if (!scrollBtn) return;
    
    scrollBtn.addEventListener('click', () => {
        const domainSection = document.querySelector('.domain-list-section');
        if (domainSection) {
            domainSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Initialize scroll to registers button
function initScrollToRegisters() {
    const scrollBtn = document.getElementById('scrollToRegistersBtn');
    if (!scrollBtn) return;
    
    scrollBtn.addEventListener('click', () => {
        const registersSection = document.getElementById('registers-section');
        if (registersSection) {
            registersSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Initialize logo title button to scroll to top
function initLogoTitleButton() {
    const logoBtn = document.getElementById('logoTitleBtn');
    if (!logoBtn) return;
    
    logoBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
