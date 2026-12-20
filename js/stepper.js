// ===== STEPPER CONTROLLER =====
document.addEventListener('DOMContentLoaded', function() {
    const steps = document.querySelectorAll('.stepper-step');
    const contents = document.querySelectorAll('.step-content');
    let currentStep = 1;
    const totalSteps = steps.length;

    // Selected data
    const appointmentData = {
        branch: null,
        service: null,
        doctor: null,
        date: null,
        time: null
    };

    // ===== UPDATE STEPPER =====
    function updateStepper(step) {
        // Update progress
        steps.forEach((s, index) => {
            const num = index + 1;
            s.classList.remove('active', 'completed');
            if (num === step) {
                s.classList.add('active');
            } else if (num < step) {
                s.classList.add('completed');
            }
        });

        // Update content
        contents.forEach(c => {
            c.classList.remove('active');
            if (parseInt(c.dataset.step) === step) {
                c.classList.add('active');
            }
        });

        currentStep = step;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ===== OPTION SELECTION =====
    // Branch selection
    document.querySelectorAll('#branchOptions .option-card').forEach(card => {
        card.addEventListener('click', function() {
            document.querySelectorAll('#branchOptions .option-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            appointmentData.branch = this.dataset.value;
        });
    });

    // Service selection
    document.querySelectorAll('#serviceOptions .option-card').forEach(card => {
        card.addEventListener('click', function() {
            document.querySelectorAll('#serviceOptions .option-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            appointmentData.service = this.dataset.value;
        });
    });

    // Doctor selection
    document.querySelectorAll('#doctorOptions .doctor-card').forEach(card => {
        card.addEventListener('click', function() {
            document.querySelectorAll('#doctorOptions .doctor-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            appointmentData.doctor = this.dataset.value;
        });
    });

    // Time slot selection
    document.querySelectorAll('#timeSlots .time-slot:not(.disabled)').forEach(slot => {
        slot.addEventListener('click', function() {
            document.querySelectorAll('#timeSlots .time-slot').forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
            appointmentData.time = this.dataset.time;
        });
    });

    // ===== NEXT STEP =====
    document.querySelectorAll('.next-step').forEach(btn => {
        btn.addEventListener('click', function() {
            const next = parseInt(this.dataset.next);
            
            // Validate current step
            if (currentStep === 1 && !appointmentData.branch) {
                alert('لطفاً یک مرکز را انتخاب کنید');
                return;
            }
            if (currentStep === 2 && !appointmentData.service) {
                alert('لطفاً یک خدمت را انتخاب کنید');
                return;
            }
            if (currentStep === 3 && !appointmentData.doctor) {
                alert('لطفاً یک پزشک را انتخاب کنید');
                return;
            }
            if (currentStep === 4) {
                if (!appointmentData.date) {
                    alert('لطفاً یک تاریخ را انتخاب کنید');
                    return;
                }
                if (!appointmentData.time) {
                    alert('لطفاً یک ساعت را انتخاب کنید');
                    return;
                }
            }
            
            if (next <= totalSteps) {
                // Update summary when going to final step
                if (next === 5) {
                    updateSummary();
                }
                updateStepper(next);
            }
        });
    });

    // ===== PREV STEP =====
    document.querySelectorAll('.prev-step').forEach(btn => {
        btn.addEventListener('click', function() {
            const prev = parseInt(this.dataset.prev);
            if (prev >= 1) {
                updateStepper(prev);
            }
        });
    });

    // ===== UPDATE SUMMARY =====
    function updateSummary() {
        const branchNames = {
            'central': 'شعبه مرکزی - تهران',
            'west': 'شعبه غرب - تهران',
            'north': 'شعبه شمال - تهران',
            'isfahan': 'شعبه اصفهان',
            'shiraz': 'شعبه شیراز',
            'mashhad': 'شعبه مشهد'
        };
        
        const serviceNames = {
            'ct-angio': 'CT Angio (⭐ اولین در ایران)',
            'mri': 'MRI',
            'ct': 'CT اسکن',
            'ultrasound': 'سونوگرافی',
            'mammography': 'ماموگرافی',
            'dex': 'دانسیتومتری'
        };
        
        const doctorNames = {
            'dr-rezaei': 'دکتر محمد رضایی',
            'dr-karimi': 'دکتر علی کریمی',
            'dr-mohammadi': 'دکتر سارا محمدی',
            'dr-ahmadi': 'دکتر احمد احمدی'
        };
        
        document.getElementById('summaryBranch').textContent = branchNames[appointmentData.branch] || '-';
        document.getElementById('summaryService').textContent = serviceNames[appointmentData.service] || '-';
        document.getElementById('summaryDoctor').textContent = doctorNames[appointmentData.doctor] || '-';
        document.getElementById('summaryDate').textContent = appointmentData.date || '-';
        document.getElementById('summaryTime').textContent = appointmentData.time || '-';
    }

    // ===== SUBMIT APPOINTMENT =====
    document.getElementById('submitAppointment').addEventListener('click', function() {
        // Validate patient info
        const form = document.getElementById('patientInfoForm');
        const inputs = form.querySelectorAll('input[required]');
        let valid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                valid = false;
                input.style.borderColor = '#EB5757';
            } else {
                input.style.borderColor = '';
            }
        });
        
        if (!valid) {
            alert('لطفاً تمام فیلدهای ضروری را پر کنید');
            return;
        }
        
        // Show loading
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ثبت...';
        this.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Hide stepper, show success
            document.querySelector('.stepper-progress').style.display = 'none';
            contents.forEach(c => c.style.display = 'none');
            document.getElementById('successPage').style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1500);
    });

    // ===== STEPPER CLICK NAVIGATION =====
    steps.forEach((step, index) => {
        step.addEventListener('click', function() {
            const stepNum = index + 1;
            if (stepNum <= currentStep) {
                updateStepper(stepNum);
            }
        });
    });

    // ===== EXPOSE =====
    window.appointmentData = appointmentData;
    window.updateStepper = updateStepper;
});