// ===== FORM HANDLERS =====
document.addEventListener('DOMContentLoaded', function() {
    // Quick Appointment Form
    const quickForm = document.getElementById('quickAppointmentForm');
    if (quickForm) {
        quickForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const btn = this.querySelector('.btn-primary');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ثبت...';
            btn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                const successDiv = document.getElementById('appointmentSuccess');
                if (successDiv) {
                    successDiv.style.display = 'block';
                    this.style.display = 'none';
                }
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate submission
            const btn = this.querySelector('.btn-primary');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ارسال...';
            btn.disabled = true;
            
            setTimeout(() => {
                alert('✅ پیام شما با موفقیت ارسال شد!\nبه زودی با شما تماس خواهیم گرفت.');
                this.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }
    
    // Portal Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = this.querySelector('.btn-primary');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ورود...';
            btn.disabled = true;
            
            setTimeout(() => {
                window.location.href = 'portal.html';
            }, 1200);
        });
    }
    
    // Portal Register Form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = this.querySelector('.btn-primary');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ثبت‌نام...';
            btn.disabled = true;
            
            setTimeout(() => {
                alert('✅ ثبت‌نام شما با موفقیت انجام شد!\nاکنون می‌توانید وارد پورتال شوید.');
                window.location.href = 'portal-login.html';
            }, 1200);
        });
    }
});

// ===== FORM VALIDATION HELPERS =====
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^09[0-9]{9}$/.test(phone);
}

function validateNationalCode(code) {
    return /^[0-9]{10}$/.test(code);
}

// ===== EXPOSE HELPERS =====
window.SahandFormHelpers = {
    validateEmail,
    validatePhone,
    validateNationalCode
};