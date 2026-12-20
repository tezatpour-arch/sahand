// ===== MAIN APPLICATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🏥 مرکز تخصصی تصویربرداری پزشکی سهند');
    console.log('⭐ اولین و تنها CT Angio کشور');
    
    // Initialize all components
    initHeader();
    initDarkMode();
    initMobileMenu();
    initForms();
    initSmoothScroll();
});

// ===== HEADER =====
function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });
}

// ===== DARK MODE =====
function initDarkMode() {
    const toggle = document.getElementById('darkModeToggle');
    if (!toggle) return;
    
    let isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    // Apply initial state
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        toggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    toggle.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        document.body.classList.toggle('dark-mode', isDarkMode);
        toggle.innerHTML = isDarkMode ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
        localStorage.setItem('darkMode', isDarkMode);
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('navMenu');
    if (!btn || !menu) return;
    
    let isOpen = false;
    
    btn.addEventListener('click', () => {
        isOpen = !isOpen;
        if (isOpen) {
            menu.style.display = 'flex';
            menu.style.flexDirection = 'column';
            menu.style.position = 'absolute';
            menu.style.top = '80px';
            menu.style.right = '24px';
            menu.style.left = '24px';
            menu.style.background = 'var(--bg-white)';
            menu.style.padding = '20px';
            menu.style.borderRadius = '16px';
            menu.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
            menu.style.gap = '8px';
            menu.style.zIndex = '999';
            btn.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            menu.style.display = '';
            menu.style.flexDirection = '';
            menu.style.position = '';
            menu.style.top = '';
            menu.style.right = '';
            menu.style.left = '';
            menu.style.background = '';
            menu.style.padding = '';
            menu.style.borderRadius = '';
            menu.style.boxShadow = '';
            menu.style.gap = '';
            menu.style.zIndex = '';
            btn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // Close menu on link click
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (isOpen) btn.click();
        });
    });
}

// ===== FORMS =====
function initForms() {
    // Quick appointment form
    const quickForm = document.getElementById('quickAppointmentForm');
    if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successDiv = document.getElementById('appointmentSuccess');
            if (successDiv) {
                successDiv.style.display = 'block';
                quickForm.style.display = 'none';
                // Scroll to success message
                successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ پیام شما با موفقیت ارسال شد!\nبه زودی با شما تماس خواهیم گرفت.');
            contactForm.reset();
        });
    }
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===== EXPOSE TO GLOBAL =====
window.Sahand = {
    initHeader,
    initDarkMode,
    initMobileMenu,
    initForms,
    initSmoothScroll
};