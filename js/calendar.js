// ===== PERSIAN CALENDAR =====
document.addEventListener('DOMContentLoaded', function() {
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    
    // Persian months
    const persianMonths = [
        'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
        'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    
    const persianDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
    
    // Current date in Persian calendar (simplified)
    // In a real app, use a library like moment-jalaali
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const currentDay = today.getDate();
    
    // Generate 30 days for demo
    function generateCalendar() {
        calendarGrid.innerHTML = '';
        
        // Day headers
        persianDays.forEach(day => {
            const div = document.createElement('div');
            div.className = 'calendar-day';
            div.style.fontWeight = '700';
            div.style.fontSize = '12px';
            div.style.color = 'var(--text-gray)';
            div.textContent = day;
            calendarGrid.appendChild(div);
        });
        
        // Start from a specific day (simplified)
        const startDay = 3; // Wednesday
        
        // Empty days
        for (let i = 0; i < startDay; i++) {
            const div = document.createElement('div');
            div.className = 'calendar-day disabled';
            div.textContent = '';
            calendarGrid.appendChild(div);
        }
        
        // Days of month
        for (let i = 1; i <= 30; i++) {
            const div = document.createElement('div');
            div.className = 'calendar-day';
            
            // Disable past days
            if (i < currentDay && currentMonth === today.getMonth()) {
                div.classList.add('disabled');
            }
            
            // Highlight today
            if (i === currentDay && currentMonth === today.getMonth()) {
                div.style.borderColor = 'var(--accent-cyan)';
                div.style.background = 'rgba(0, 180, 216, 0.05)';
            }
            
            div.innerHTML = `
                <div class="day-number">${i}</div>
                <div class="day-name">${persianDays[(startDay + i - 1) % 7]}</div>
            `;
            
            if (!div.classList.contains('disabled')) {
                div.addEventListener('click', function() {
                    document.querySelectorAll('.calendar-day').forEach(d => {
                        if (!d.classList.contains('disabled')) {
                            d.classList.remove('selected');
                        }
                    });
                    this.classList.add('selected');
                    window.appointmentData.date = `${persianMonths[currentMonth]} ${i}، ${currentYear}`;
                    
                    // Update time slots based on date
                    updateTimeSlots(i);
                });
            }
            
            calendarGrid.appendChild(div);
        }
    }
    
    // ===== UPDATE TIME SLOTS =====
    function updateTimeSlots(day) {
        const slots = document.querySelectorAll('#timeSlots .time-slot');
        slots.forEach(slot => {
            slot.classList.remove('disabled');
            // Randomly disable some slots
            if (Math.random() > 0.7) {
                slot.classList.add('disabled');
                slot.classList.remove('selected');
            }
        });
    }
    
    // Generate calendar
    generateCalendar();
});