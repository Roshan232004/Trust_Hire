// Navbar functionality
let isMenuOpen = false;

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    const toggle = document.querySelector('.menu-toggle');
    
    if (isMenuOpen) {
        nav.classList.remove('active', 'slide-in');
        toggle.textContent = '☰';
    } else {
        nav.classList.add('active');
        setTimeout(() => nav.classList.add('slide-in'), 10);
        toggle.textContent = '✕';
    }
    isMenuOpen = !isMenuOpen;
}

// Close menu on link click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        const nav = document.getElementById("navLinks");
        const toggle = document.querySelector('.menu-toggle');
        if (isMenuOpen) {
            toggleMenu();
        }
    }
});

// Debounced navbar scroll effect
let ticking = false;
function updateNavbar() {
    const navbar = document.getElementById('navbar');
    const logoImg = document.querySelector('.logo img');
    
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        logoImg.classList.add('scrolled-logo');
    } else {
        navbar.classList.remove('scrolled');
        logoImg.classList.remove('scrolled-logo');
    }
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            updateNavbar();
            ticking = false;
        });
        ticking = true;
    }
});


// Custom toast notification instead of alert
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10001;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        font-weight: 500;
    `;
    document.body.appendChild(toast);
    
    requestAnimationFrame(() => toast.style.transform = 'translateX(0)');
    
    setTimeout(() => {
        toast.style.transform = 'translateX(400px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Replace showAlert
function showToastSuccess() {
    showToast("Thanks for your interest! Our Team will contact you soon.");
}


// Pricing Modal Functions
function showPricingModal() {
    const modal = document.getElementById('pricingModal');
    modal.style.display = 'flex';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closePricingModal() {
    const modal = document.getElementById('pricingModal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300); // Match transition duration
}

// Consultation Modal Functions
function showConsultModal() {
    const modal = document.getElementById('consultModal');
    modal.style.display = 'flex';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeConsultModal() {
    const modal = document.getElementById('consultModal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// EmailJS integration
const publicKey = '50mklbfSoY3G9ExSc';
const serviceId = 'service_oipun9p';
const templateId = 'template_3ovkedq';

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Pricing modal
    document.getElementById('getStartedBtn').addEventListener('click', function(e) {
        e.preventDefault();
        showPricingModal();
    });

    // Consultation button
    document.getElementById('bookConsultBtn').addEventListener('click', function(e) {
        e.preventDefault();
        showConsultModal();
    });

    // Nav Get Started button
    const navGetStartedBtn = document.getElementById('navGetStartedBtn');
    if (navGetStartedBtn) {
        navGetStartedBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showConsultModal();
        });
    }

    // Consultation form submit
    document.getElementById('consultForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = e.target.querySelector('.submit-btn');
        btn.disabled = true;
        btn.textContent = 'Sending...';

        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            whatsapp: document.getElementById('whatsapp').value,
            description: document.getElementById('description').value
        };

        emailjs.send(serviceId, templateId, formData, publicKey)
            .then(() => {
                showFormMessage('success', 'Thank you! We\'ll contact you within 24 hours.');

                e.target.reset();
            }, (error) => {
                console.error('EmailJS error:', error);
                showFormMessage('error', 'Sorry, send failed. Try again or email trusthire04@gmail.com');

            })
            .finally(() => {
                btn.disabled = false;
                btn.textContent = 'Send Consultation Request';
            });
    });

    // Escape closes both modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closePricingModal();
            closeConsultModal();
        }
    });

    // Select plan buttons
document.querySelectorAll('.select-plan').forEach(btn => {
    btn.addEventListener('click', function() {
        showToast('Thanks for choosing this plan! Redirecting to consultation...');
        closePricingModal();
        setTimeout(() => showConsultModal(), 800); // Auto-open consultation
    });
});

});

function showFormMessage(type, text) {
    let message = document.querySelector('.form-message') || document.createElement('div');
    message.className = `form-message ${type}`;
    message.textContent = text;
    const modalContent = document.querySelector('#consultModal .modal-content');
    modalContent.appendChild(message);
    message.style.display = 'block';
    setTimeout(() => message.remove(), 5000);
}

// Reviews functionality
let reviews = JSON.parse(localStorage.getItem('trustHireReviews')) || [];

function renderReviews() {
    const list = document.getElementById('reviewsList');
    const carousel = document.getElementById('reviewsCarousel');
    if (reviews.length === 0) {
        list.innerHTML = '<div class="no-reviews">No reviews yet. Be the first to share your experience!</div>';
        carousel.classList.remove('carousel-active');
        return;
    }

    list.innerHTML = reviews.map((review) => `
        <div class="review-card">
            <div class="reviewer-info">
                <span>${review.name}</span>
            </div>
            <div class="stars" title="${review.rating}/5">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
            <p class="review-text">"${review.text}"</p>
            <div class="review-date">${review.date}</div>
        </div>
    `).join('');

    if (reviews.length > 4) {
        carousel.classList.add('carousel-active');
    } else {
        carousel.classList.remove('carousel-active');
    }
}

// Review Modal Functions
function showReviewModal() {
    const modal = document.getElementById('reviewModal');
    modal.style.display = 'flex';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    initStarRating(); // Re-init for modal stars
}

function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

function initStarRating() {
    const stars = document.querySelectorAll('#reviewModal .star');
    const ratingInput = document.getElementById('ratingValue');
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.value);
            ratingInput.value = rating;
            stars.forEach((s, index) => {
                s.classList.toggle('selected', index < rating);
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderReviews();

    // Rate Us button
    document.getElementById('rateUsBtn').addEventListener('click', showReviewModal);

    // Review form in modal
    document.getElementById('reviewForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reviewerName').value.trim();
        const rating = parseInt(document.getElementById('ratingValue').value);
        const text = document.getElementById('reviewText').value.trim();

        if (!name || rating === 0 || !text || text.length < 10) {
            alert('Please fill all fields. Description must be at least 10 characters.');
            return;
        }

        const newReview = {
            name,
            rating,
            text,
            date: new Date().toLocaleDateString()
        };

        reviews.unshift(newReview);
        localStorage.setItem('trustHireReviews', JSON.stringify(reviews));
        renderReviews();
        closeReviewModal();
        e.target.reset();
        document.getElementById('ratingValue').value = '';
    });
});

// Load EmailJS
(function(){
    emailjs.init(publicKey);
})();

// ===== NEW PROFESSIONAL ENHANCEMENTS =====

// Smooth scrolling for nav links
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (isMenuOpen) toggleMenu();
            }
        });
    });
}

// Active nav highlight with IntersectionObserver
function initActiveNav() {
    const sections = ['hero', 'about', 'services', 'contact'];
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-20% 0px -70% 0px'
    });
    
    sections.forEach(id => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
}

// Hero parallax effect
function initHeroParallax() {
    const heroImg = document.querySelector('.hero-page-img img');
    let tickingParallax = false;
    
    function updateParallax() {
        if (heroImg) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroImg.style.transform = `translateY(${rate}px)`;
        }
    }
    
    window.addEventListener('scroll', () => {
        if (!tickingParallax) {
            requestAnimationFrame(() => {
                updateParallax();
                tickingParallax = false;
            });
            tickingParallax = true;
        }
    });
}

// Init new features in DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();
    initActiveNav();
    initHeroParallax();
    
    // Existing inits here... (preserve order)
    renderReviews();
    // ... rest unchanged
});

