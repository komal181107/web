// ==========================================================================
// --- RVF PHOTOGRAPHY CUSTOM CORE ENGINE (FIXED SPECIAL 2026) ---
// ==========================================================================

// --- 1. SMOOTH SCROLLING (LENIS) ---
const lenis = new Lenis({ duration: 1.2 });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// --- 2. ANIMATIONS (GSAP MASTER) ---
gsap.registerPlugin(ScrollTrigger);
window.addEventListener('load', () => {
    gsap.from('.hero-content h4', { opacity: 0, y: 50, duration: 0.8, ease: "back.out(1.2)" });
    gsap.from('.hero-content h1', { opacity: 0, scale: 0.9, duration: 1, delay: 0.2, ease: "elastic.out(1, 0.5)" });
    gsap.from('.hero-content p', { opacity: 0, y: 30, duration: 0.8, delay: 0.5 });
    gsap.from('.hero-content .btn-gold', { opacity: 0, scale: 0.8, duration: 0.6, delay: 0.7, ease: "back.out(1)" });
    gsap.from('.gallery-item', { scale: 0.8, opacity: 0, stagger: 0.15, duration: 0.9, delay: 0.3, ease: "power3.out" });
    
    if (document.getElementById('services')) {
        gsap.from('.service-card', { scrollTrigger: { trigger: '#services', start: 'top 80%' }, y: 80, opacity: 0, stagger: 0.1, duration: 0.8, ease: "back.out(1)" });
    }
    if (document.getElementById('reviews')) {
        gsap.from('.review-card', { scrollTrigger: { trigger: '#reviews', start: 'top 85%' }, y: 50, opacity: 0, stagger: 0.1, duration: 0.7 });
    }
    if (document.querySelector('.quick-message-box')) {
        gsap.from('.quick-message-box', { scrollTrigger: { trigger: '.quick-message-box', start: 'top 85%' }, scale: 0.95, opacity: 0, duration: 0.8, ease: "back.out(1)" });
    }
});

// --- 3. DARK/LIGHT THEME TOGGLE ---
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-moon');
            icon.classList.toggle('fa-sun');
        }
    });
}

// --- 4. MOBILE MENU HANDLING ---
document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});

// --- 5. LIGHTBOX FOR IMAGES & VIDEOS ---
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.className = 'lightbox';
lightbox.innerHTML = '<span class="close-lightbox">×</span><div class="lightbox-content"></div>';
document.body.appendChild(lightbox);
const lightboxContent = lightbox.querySelector('.lightbox-content');
const closeLightbox = lightbox.querySelector('.close-lightbox');

function openLightbox(src, isVideo) {
    if (!lightbox || !lightboxContent) return;
    lightbox.classList.add('active');
    if (isVideo) {
        lightboxContent.innerHTML = `<iframe src="${src}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen style="width:100%; height:60vh; border-radius:16px;"></iframe>`;
    } else {
        lightboxContent.innerHTML = `<img src="${src}" alt="Gallery">`;
    }
}

if (closeLightbox) {
    closeLightbox.addEventListener('click', () => { lightbox.classList.remove('active'); lightboxContent.innerHTML = ''; });
}
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) { lightbox.classList.remove('active'); lightboxContent.innerHTML = ''; } });

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => { openLightbox(item.dataset.src, item.dataset.type === 'video'); });
});

// --- 6. QUICK CONTACT MESSAGE LOGIC (FORM IN BOX) ---
const quickForm = document.getElementById('quickMessageForm');
if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('msgName').value;
        const contact = document.getElementById('msgEmail').value;
        const message = document.getElementById('msgText').value;
        
        if (name && contact && message) {
            let messages = JSON.parse(localStorage.getItem('rvf_messages')) || [];
            messages.push({ name, contact, message, date: new Date().toLocaleString() });
            localStorage.setItem('rvf_messages', JSON.stringify(messages));
            alert("Message sent successfully!");
            quickForm.reset();
        } else alert('Please fill all fields.');
    });
}

// --- 7. HOME HERO BOOKING MODAL REDIRECT SYSTEM ---
const bookBtn = document.getElementById('bookNowBtn');
window.openBookingModalDirect = function(e) {
    if(e) { e.preventDefault(); e.stopPropagation(); }
    const targetModal = document.getElementById('bookingModal');
    if (targetModal) {
        targetModal.classList.add('active');
        targetModal.style.opacity = '1';
        targetModal.style.pointerEvents = 'auto';
    }
};
if (bookBtn) {
    bookBtn.addEventListener('click', openBookingModalDirect);
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('clientName').value;
        const phone = document.getElementById('clientPhone').value;
        const service = document.getElementById('clientService').value;
        const msg = document.getElementById('clientMessage').value || "No special requests.";
        const rameshWhatsApp = "916209368106";

        const textMessage = `*New Booking Request - RVF Photography*%0A%0A` +
                            `👤 *Client Name:* ${name}%0A` +
                            `📞 *Phone Number:* ${phone}%0A` +
                            `📸 *Selected Service:* ${service}%0A` +
                            `💬 *Message:* ${msg}`;

        alert(`Thank you ${name}! Redirecting to WhatsApp.`);
        const targetModal = document.getElementById('bookingModal');
        if (targetModal) targetModal.classList.remove('active');
        bookingForm.reset();
        window.open(`https://wa.me/${rameshWhatsApp}?text=${textMessage}`, '_blank');
    });
}

// --- 8. BOOKING MODAL CLOSE LOGIC (CROSS & OUTSIDE CLICK) ---
const bookingModal = document.getElementById('bookingModal');
const closeBookingBtn = document.querySelector('#bookingModal .close-modal');

function closeBookingModal() {
    if (bookingModal) {
        // Modal ko hide karne ke liye classes aur styles reset karna
        bookingModal.classList.remove('active');
        bookingModal.style.opacity = '0';
        bookingModal.style.pointerEvents = 'none';
    }
}

// 1. Cross (X) par click karne par close karna
if (closeBookingBtn) {
    closeBookingBtn.addEventListener('click', closeBookingModal);
}

// 2. Modal ke bahar (background/idhar-udhar) click karne par close karna
window.addEventListener('click', (e) => {
    // Check karta hai ki click modal ke dark background par hua hai ya nahi
    if (e.target === bookingModal) {
        closeBookingModal();
    }
});
// Sahi ID/Password validation block ke andar yeh daal do:
localStorage.setItem('rvf_admin_logged_in', 'true');