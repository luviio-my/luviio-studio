// Initialize Lucide Icons
lucide.createIcons();

// Populate Stars Rating
const starContainer = document.getElementById('stars-container');
for (let i = 0; i < 5; i++) {
    starContainer.innerHTML += `<i data-lucide="star" class="w-5 h-5 fill-black text-black"></i>`;
}
lucide.createIcons();

// ==================== Intersection Observer ====================
const viewObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-element').forEach(el => el.classList.add('animate-fade-in-up'));
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('[data-observe]').forEach(section => viewObserver.observe(section));

// ==================== Parallax ====================
const parallaxImg = document.getElementById('parallax-img');
const parallaxSection = document.getElementById('parallax-section');

window.addEventListener('scroll', () => {
    if (!parallaxSection || !parallaxImg) return;
    const rect = parallaxSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const bounded = Math.max(0, Math.min(1, progress));
        requestAnimationFrame(() => {
            parallaxImg.style.transform = `translateY(${(bounded - 0.5) * 200}px) scale(1.05)`;
        });
    }
}, { passive: true });

// ==================== Team Hover ====================
const teamHoverImg = document.getElementById('team-hover-img');
document.querySelectorAll('.team-name-hover').forEach(name => {
    name.addEventListener('mouseenter', () => {
        teamHoverImg.src = name.dataset.img;
        teamHoverImg.classList.add('active');
    });
    name.addEventListener('mousemove', (e) => {
        teamHoverImg.style.left = `${e.clientX + 20}px`;
        teamHoverImg.style.top = `${e.clientY - 80}px`;
    });
    name.addEventListener('mouseleave', () => {
        teamHoverImg.classList.remove('active');
    });
});

// ==================== Bottom Nav Hide/Show ====================
let lastScrollY = 0;
const bottomNav = document.getElementById('bottom-nav');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 300) {
        bottomNav.classList.add('nav-hidden');
    } else {
        bottomNav.classList.remove('nav-hidden');
    }
    lastScrollY = currentScrollY;
}, { passive: true });

// ==================== Page Overlays (Terms/Policy) ====================
function navigateTo(page) {
    const overlay = document.getElementById(`${page}-overlay`);
    if (overlay) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeOverlay() {
    document.querySelectorAll('.page-overlay').forEach(o => o.classList.remove('active'));
    document.body.style.overflow = '';
}

// Close overlay on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlay();
});

// ==================== Testimonials Carousel ====================
const testimonials = [
    { name: "Marcus Anderson", role: "CEO", company: "Data.storage", quote: "With very little guidance team delivered designs that were consistently spot on...", avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "alexwu", role: "Founder", company: "Nexgate", quote: "Danial led the creation of our best fundraising deck to date!...", avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "James Mitchell", role: "VP Product", company: "LaunchPad", quote: "Working with Danial transformed our product vision...", avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "Rachel Foster", role: "Co-founder", company: "Nexus Labs", quote: "The design quality exceeded our expectations...", avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "David Zhang", role: "Head of Design", company: "Paradigm Labs", quote: "Incredible work from start to finish...", avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150" }
];

const carouselList = [...testimonials, ...testimonials, ...testimonials];
const carouselTrack = document.getElementById('carousel-track');
let cardWidthDesktop = 427.5;
const gapWidth = 24;
let currentIndex = testimonials.length;
let isTransitioning = true;
let autoplayTimer;

function buildCarousel() {
    if (!carouselTrack) return;
    carouselTrack.innerHTML = '';
    carouselList.forEach((item) => {
        const card = document.createElement('div');
        card.className = "bg-white border border-slate-50 rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8 shrink-0 flex flex-col justify-between h-[260px] select-none transition-transform duration-300 hover:scale-[0.99]";
        card.style.width = window.innerWidth < 768 ? 'calc(100vw - 48px)' : `${cardWidthDesktop}px`;
        card.innerHTML = `
            <div>
                <svg class="w-8 h-8 text-[#0D212C]/10 mb-3 fill-current" viewBox="0 0 32 32"><path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" /></svg>
                <p class="text-base text-[#0D212C] leading-relaxed line-clamp-3 tracking-tight">"${item.quote}"</p>
            </div>
            <div class="flex items-center gap-4 mt-4">
                <img src="${item.avatar}" alt="${item.name}" class="w-12 h-12 rounded-full object-cover">
                <div>
                    <h4 class="font-semibold text-sm text-[#0D212C]">${item.name}</h4>
                    <p class="text-xs text-[#273C46] flex items-center gap-1 mt-0.5"><span>→</span> ${item.role}, ${item.company}</p>
                </div>
            </div>`;
        carouselTrack.appendChild(card);
    });
    updateCarouselPosition(false);
}

function updateCarouselPosition(animate = true) {
    if (!carouselTrack) return;
    const w = window.innerWidth < 768 ? (window.innerWidth - 48) : cardWidthDesktop;
    carouselTrack.style.transition = animate ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' : 'none';
    carouselTrack.style.transform = `translateX(-${currentIndex * (w + gapWidth)}px)`;
}

function nextSlide() {
    if (isTransitioning) return;
    isTransitioning = true;
    currentIndex++;
    updateCarouselPosition();
    resetAutoplay();
}

function prevSlide() {
    if (isTransitioning) return;
    isTransitioning = true;
    currentIndex--;
    updateCarouselPosition();
    resetAutoplay();
}

carouselTrack?.addEventListener('transitionend', () => {
    isTransitioning = false;
    if (currentIndex >= testimonials.length * 2) {
        currentIndex = currentIndex - testimonials.length;
        updateCarouselPosition(false);
    } else if (currentIndex < testimonials.length) {
        currentIndex = currentIndex + testimonials.length;
        updateCarouselPosition(false);
    }
});

function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
        if (!isTransitioning) nextSlide();
    }, 4000);
}

buildCarousel();
resetAutoplay();

window.addEventListener('resize', () => buildCarousel());

// ==================== Booking System ====================
function scrollToBooking() {
    document.getElementById('native-booking-section').scrollIntoView({ behavior: 'smooth' });
}

// Calendar State
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDate = null;
let selectedTime = null;

function changeMonth(delta) {
    currentMonth += delta;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
}

function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const label = document.getElementById('calendar-month-label');
    if (!grid || !label) return;

    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    label.textContent = `${months[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();

    grid.innerHTML = '';

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += '<div></div>';
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(currentYear, currentMonth, d);
        const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

        const btn = document.createElement('button');
        btn.textContent = d;
        btn.className = `w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors text-sm
            ${isPast || isWeekend ? 'text-slate-300 cursor-not-allowed' : 'hover:bg-slate-100 text-slate-700'}
            ${isSelected ? 'bg-[#051A24] text-white hover:bg-[#051A24]' : ''}`;
        
        if (!isPast && !isWeekend) {
            btn.onclick = () => selectDate(date);
        } else {
            btn.disabled = true;
        }

        grid.appendChild(btn);
    }
}

function selectDate(date) {
    selectedDate = date;
    selectedTime = null;
    renderCalendar();
    renderTimeSlots();
    updateSummary();
}

function renderTimeSlots() {
    const container = document.getElementById('time-slots-container');
    const label = document.getElementById('target-day-label');
    const noMsg = document.getElementById('no-slots-msg');
    if (!container) return;

    if (!selectedDate) {
        container.innerHTML = '';
        if (noMsg) noMsg.classList.remove('hidden');
        if (label) label.textContent = '';
        return;
    }

    if (noMsg) noMsg.classList.add('hidden');
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    if (label) label.textContent = `${days[selectedDate.getDay()]}, ${months[selectedDate.getMonth()]} ${selectedDate.getDate()}`;

    const slots = ['9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM'];
    
    container.innerHTML = '';
    slots.forEach(slot => {
        const btn = document.createElement('button');
        btn.textContent = slot;
        btn.className = `time-slot-btn w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 hover:border-slate-400 transition-colors cursor-pointer bg-white
            ${selectedTime === slot ? 'selected' : ''}`;
        btn.onclick = () => {
            selectedTime = slot;
            renderTimeSlots();
            updateSummary();
        };
        container.appendChild(btn);
    });
}

function updateSummary() {
    const summaryDiv = document.getElementById('booking-datetime-summary');
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');
    
    if (selectedDate && selectedTime && summaryDiv) {
        summaryDiv.classList.remove('hidden');
        const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        summaryDate.textContent = `${months[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
        summaryTime.textContent = selectedTime;
    }
}

function showStepSlots() {
    document.getElementById('booking-step-slots').classList.remove('hidden');
    document.getElementById('booking-step-form').classList.add('hidden');
    document.getElementById('booking-step-success').classList.add('hidden');
}

function showStepForm() {
    document.getElementById('booking-step-slots').classList.add('hidden');
    document.getElementById('booking-step-form').classList.remove('hidden');
    document.getElementById('booking-step-success').classList.add('hidden');
    
    const formSummary = document.getElementById('form-summary-text');
    if (formSummary && selectedDate && selectedTime) {
        const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        formSummary.textContent = `${months[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()} · ${selectedTime}`;
    }
}

function submitBooking() {
    const name = document.getElementById('booking-name')?.value?.trim();
    const email = document.getElementById('booking-email')?.value?.trim();
    const business = document.getElementById('booking-business')?.value?.trim();
    const help = document.getElementById('booking-help')?.value?.trim();
    const source = document.querySelector('input[name="source"]:checked')?.value;

    if (!name || !email || !business || !help || !source) {
        alert('Please fill in all required fields.');
        return;
    }

    if (!selectedDate || !selectedTime) {
        alert('Please select a date and time.');
        return;
    }

    // Show success
    document.getElementById('booking-step-slots').classList.add('hidden');
    document.getElementById('booking-step-form').classList.add('hidden');
    document.getElementById('booking-step-success').classList.remove('hidden');
    
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const details = document.getElementById('success-details');
    if (details) {
        details.textContent = `Your intro call with Danial is booked for ${months[selectedDate.getMonth()]} ${selectedDate.getDate()} at ${selectedTime}. A calendar invite will be sent to ${email}.`;
    }
}

function resetBooking() {
    selectedDate = null;
    selectedTime = null;
    showStepSlots();
    renderCalendar();
    renderTimeSlots();
    
    // Reset form
    const fields = ['booking-name','booking-email','booking-business','booking-help'];
    fields.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    document.querySelectorAll('input[name="source"]').forEach(r => r.checked = false);
    
    const summaryDiv = document.getElementById('booking-datetime-summary');
    if (summaryDiv) summaryDiv.classList.add('hidden');
}

// Init calendar
renderCalendar();
renderTimeSlots();

// ==================== Partner Trail Effect ====================
const partnerContainer = document.getElementById('interactive-partner-container');
const trailImages = [
    'https://images.luviio.com/danialdanish-luviio-founder.JPEG',
    'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300'
];

if (partnerContainer) {
    const trails = [];
    trailImages.forEach((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'partner-trail';
        img.style.width = `${120 - i * 20}px`;
        img.style.height = `${120 - i * 20}px`;
        img.style.transform = `scale(0.8) rotate(${-8 + i * 5}deg)`;
        partnerContainer.appendChild(img);
        trails.push(img);
    });

    partnerContainer.addEventListener('mousemove', (e) => {
        const rect = partnerContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        trails.forEach((img, i) => {
            const offsetX = (i + 1) * 30;
            const offsetY = (i + 1) * -25;
            img.style.left = `${x + offsetX}px`;
            img.style.top = `${y + offsetY}px`;
            img.classList.add('visible');
            img.classList.remove('fade-out');
        });
    });

    partnerContainer.addEventListener('mouseleave', () => {
        trails.forEach(img => {
            img.classList.remove('visible');
            img.classList.add('fade-out');
        });
    });
}