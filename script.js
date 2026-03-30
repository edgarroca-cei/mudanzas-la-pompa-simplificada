/**
 * Mudanzas La Pompa - Main Script (Simplified Version)
 * Focused on UI interactions and performance.
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initAboutReadMore();
    initNavbarScroll();
    initSmoothScroll();
});

/**
 * Mobile Menu Logic
 */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('mobile-menu-close');
    const overlay = document.getElementById('mobile-menu-overlay');
    const links = document.querySelectorAll('.mobile-menu-link');

    const toggleMenu = (show) => {
        const isShowing = show !== undefined ? show : !mobileMenu.classList.contains('active');
        mobileMenu.classList.toggle('active', isShowing);
        overlay.classList.toggle('active', isShowing);
        document.body.style.overflow = isShowing ? 'hidden' : '';
        hamburger.setAttribute('aria-expanded', isShowing);
    };

    hamburger?.addEventListener('click', () => toggleMenu(true));
    closeBtn?.addEventListener('click', () => toggleMenu(false));
    overlay?.addEventListener('click', () => toggleMenu(false));

    links.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });
}

/**
 * Navbar Appearance on Scroll
 */
function initNavbarScroll() {
    const nav = document.querySelector('.navbar');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
}

/**
 * About Section "Read More"
 */
function initAboutReadMore() {
    const btn = document.getElementById('about-read-more-btn');
    const moreText = document.getElementById('about-copy-more');
    const btnText = btn?.querySelector('.about-read-more-text');

    if (!btn || !moreText) return;

    btn.addEventListener('click', () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        
        if (isExpanded) {
            moreText.setAttribute('hidden', '');
            moreText.classList.remove('is-visible');
            btnText.textContent = 'Seguir leyendo';
            btn.setAttribute('aria-expanded', 'false');
            // Scroll back to about top if needed
            document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
        } else {
            moreText.removeAttribute('hidden');
            moreText.classList.add('is-visible');
            btnText.textContent = 'Ver menos';
            btn.setAttribute('aria-expanded', 'true');
        }
    });
}

/**
 * Smooth Scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Services Accordion
 * @param {HTMLElement} el 
 */
function toggleServiceAccordion(el) {
    const items = document.querySelectorAll('.srv-accordion-item');
    const isActive = el.classList.contains('active');
    
    items.forEach(item => item.classList.remove('active'));
    
    if (!isActive) {
        el.classList.add('active');
    }
}

/**
 * FAQ Accordion
 * @param {HTMLElement} el 
 */
function toggleFaqAccordion(el) {
    const items = document.querySelectorAll('.faq-acc-item');
    const isActive = el.classList.contains('active');
    
    items.forEach(item => item.classList.remove('active'));
    
    if (!isActive) {
        el.classList.add('active');
    }
}
/**
 * Reviews Slider Logic
 */
let currentReviewIndex = 0;
function scrollReviews(direction) {
    const track = document.getElementById('reviews-track');
    const cards = document.querySelectorAll('.review-card');
    if (!track || cards.length === 0) return;

    const cardWidth = cards[0].offsetWidth + 24; // Width + gap
    const visibleCards = Math.floor(track.parentElement.offsetWidth / cardWidth) || 1;
    const maxIndex = cards.length - visibleCards;

    currentReviewIndex += direction;

    if (currentReviewIndex < 0) currentReviewIndex = 0;
    if (currentReviewIndex > maxIndex) currentReviewIndex = maxIndex;

    const offset = currentReviewIndex * cardWidth;
    track.style.transform = `translateX(-${offset}px)`;
}

// Ensure functions are available for inline onclick attributes
window.toggleServiceAccordion = toggleServiceAccordion;
window.toggleFaqAccordion = toggleFaqAccordion;
window.scrollReviews = scrollReviews;
