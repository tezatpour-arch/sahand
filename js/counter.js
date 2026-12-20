// ===== COUNTER ANIMATION =====
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('.counter');
    
    if (counters.length === 0) return;
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const steps = 60;
        const stepValue = target / steps;
        let current = 0;
        let step = 0;
        
        // Don't animate if target is 0
        if (target === 0) return;
        
        const interval = setInterval(() => {
            step++;
            current += stepValue;
            if (step >= steps) {
                current = target;
                clearInterval(interval);
            }
            counter.textContent = Math.round(current);
        }, duration / steps);
    }
    
    // Intersection Observer
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
});