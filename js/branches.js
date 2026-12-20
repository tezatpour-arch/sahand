// ===== BRANCHES FILTER =====
document.addEventListener('DOMContentLoaded', function() {
    const cityFilter = document.getElementById('cityFilter');
    const serviceFilter = document.getElementById('serviceFilter');
    const filterBtn = document.getElementById('filterBtn');
    const branchCards = document.querySelectorAll('.branch-card');
    
    if (!filterBtn || !branchCards.length) return;
    
    function filterBranches() {
        const city = cityFilter.value;
        const service = serviceFilter.value;
        
        branchCards.forEach(card => {
            const cardCity = card.dataset.city;
            const cardServices = card.dataset.services;
            
            let show = true;
            
            if (city !== 'all' && cardCity !== city) {
                show = false;
            }
            
            if (service !== 'all' && !cardServices.includes(service)) {
                show = false;
            }
            
            card.style.display = show ? 'block' : 'none';
            
            // Add animation
            if (show) {
                card.style.animation = 'fadeIn 0.5s ease';
            }
        });
    }
    
    filterBtn.addEventListener('click', filterBranches);
    
    // ===== MAP PINS =====
    const pins = document.querySelectorAll('.map-pin');
    pins.forEach(pin => {
        pin.addEventListener('click', function() {
            const branchId = this.dataset.branch;
            const card = document.querySelector(`.branch-card:nth-child(${branchId})`);
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                card.style.border = '2px solid var(--accent-cyan)';
                setTimeout(() => {
                    card.style.border = '';
                }, 2000);
            }
        });
    });
});