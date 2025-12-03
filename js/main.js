/**
 * Maison de Boni - Baby Spa & Wellness Center
 * Main JavaScript File
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const loader = document.getElementById('loader');
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const langToggle = document.getElementById('langToggle');
    const langOptions = document.querySelectorAll('.lang-option');
    const contactForm = document.getElementById('contactForm');
    const revealElements = document.querySelectorAll('.reveal');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const heroSection = document.querySelector('.hero');

    // ============================================
    // Loader
    // ============================================
    function hideLoader() {
        if (loader) {
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.classList.remove('no-scroll');
            }, 2000);
        }
    }

    // ============================================
    // Header Scroll Effect
    // ============================================
    function handleHeaderScroll() {
        if (!header) return;

        const scrollY = window.scrollY;
        const threshold = 100;

        if (scrollY > threshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // ============================================
    // Mobile Menu
    // ============================================
    function toggleMobileMenu() {
        if (!menuToggle || !mobileMenu) return;

        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }

    function closeMobileMenu() {
        if (!menuToggle || !mobileMenu) return;

        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    // ============================================
    // Smooth Scroll
    // ============================================
    function smoothScroll(target) {
        const element = document.querySelector(target);
        if (!element) return;

        const headerHeight = header ? header.offsetHeight : 0;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    // ============================================
    // Language Toggle
    // ============================================
    let currentLang = localStorage.getItem('mdb-lang') || 'sq';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('mdb-lang', lang);
        document.documentElement.setAttribute('data-lang', lang);

        // Update language toggle UI
        langOptions.forEach(option => {
            if (option.getAttribute('data-lang') === lang) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });

        // Update all translatable elements
        updateTranslations(lang);
    }

    function updateTranslations(lang) {
        const elements = document.querySelectorAll('[data-sq][data-en]');

        elements.forEach(element => {
            const translation = element.getAttribute(`data-${lang}`);
            if (translation) {
                // Handle different element types
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else if (element.tagName === 'OPTION') {
                    element.textContent = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
    }

    function handleLanguageToggle(e) {
        const clickedOption = e.target.closest('.lang-option');
        if (!clickedOption) return;

        const lang = clickedOption.getAttribute('data-lang');
        if (lang && lang !== currentLang) {
            setLanguage(lang);
        }
    }

    // ============================================
    // Scroll Reveal Animation
    // ============================================
    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }

    // ============================================
    // Parallax Effect for Hero
    // ============================================
    function parallaxHero() {
        if (!heroSection) return;

        const scrolled = window.scrollY;
        const heroImage = heroSection.querySelector('.hero-image');

        if (heroImage && scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }

    // ============================================
    // Contact Form
    // ============================================
    function handleFormSubmit(e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        // Simple validation
        if (!data.name || !data.email) {
            showNotification(
                currentLang === 'sq'
                    ? 'Ju lutemi plotësoni fushat e detyrueshme.'
                    : 'Please fill in the required fields.',
                'error'
            );
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification(
                currentLang === 'sq'
                    ? 'Ju lutemi shkruani një email të vlefshëm.'
                    : 'Please enter a valid email address.',
                'error'
            );
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.textContent = currentLang === 'sq' ? 'Duke dërguar...' : 'Sending...';

        setTimeout(() => {
            showNotification(
                currentLang === 'sq'
                    ? 'Mesazhi u dërgua me sukses! Do t\'ju kontaktojmë së shpejti.'
                    : 'Message sent successfully! We will contact you soon.',
                'success'
            );
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 1500);
    }

    // ============================================
    // Notification System
    // ============================================
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add styles if not already in document
        if (!document.getElementById('notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    bottom: 2rem;
                    right: 2rem;
                    max-width: 400px;
                    padding: 1rem 1.5rem;
                    background: #1a1f2e;
                    color: #fff;
                    border-radius: 4px;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    z-index: 10000;
                    animation: slideIn 0.4s ease;
                }
                .notification--success {
                    border-left: 4px solid #8fa89a;
                }
                .notification--error {
                    border-left: 4px solid #d4a69a;
                }
                .notification-message {
                    flex: 1;
                    font-size: 0.9375rem;
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: #6b6b6b;
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0;
                    line-height: 1;
                    transition: color 0.2s;
                }
                .notification-close:hover {
                    color: #fff;
                }
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // ============================================
    // Throttle Function
    // ============================================
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ============================================
    // Debounce Function
    // ============================================
    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // ============================================
    // Active Navigation Link
    // ============================================
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ============================================
    // Image Loading States
    // ============================================
    function initImageLoading() {
        const images = document.querySelectorAll('.service-image img, .gallery-item img, .vision-image img');

        images.forEach(img => {
            // If already loaded (cached), add class immediately
            if (img.complete && img.naturalHeight !== 0) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
                // Handle error case - still show something
                img.addEventListener('error', () => {
                    img.classList.add('loaded');
                });
            }
        });
    }

    // ============================================
    // Initialize Staggered Animations for Service Cards
    // ============================================
    function initStaggeredAnimations() {
        const serviceCards = document.querySelectorAll('.service-card');

        serviceCards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.1}s`;
        });

        const valueCards = document.querySelectorAll('.value-card');

        valueCards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.15}s`;
        });
    }

    // ============================================
    // Cursor Effect (Optional - for desktop)
    // ============================================
    function initCursorEffect() {
        if (window.matchMedia('(pointer: fine)').matches) {
            const cursor = document.createElement('div');
            cursor.className = 'custom-cursor';

            const cursorStyles = document.createElement('style');
            cursorStyles.textContent = `
                .custom-cursor {
                    width: 20px;
                    height: 20px;
                    border: 1px solid rgba(201, 169, 110, 0.5);
                    border-radius: 50%;
                    position: fixed;
                    pointer-events: none;
                    z-index: 9999;
                    transform: translate(-50%, -50%);
                    transition: width 0.3s, height 0.3s, border-color 0.3s;
                }
                .custom-cursor.hover {
                    width: 40px;
                    height: 40px;
                    border-color: rgba(201, 169, 110, 0.8);
                }
                @media (max-width: 1024px) {
                    .custom-cursor { display: none; }
                }
            `;

            document.head.appendChild(cursorStyles);
            document.body.appendChild(cursor);

            document.addEventListener('mousemove', (e) => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
            });

            const hoverElements = document.querySelectorAll('a, button, .service-card');
            hoverElements.forEach(el => {
                el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
                el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
            });
        }
    }

    // ============================================
    // Event Listeners
    // ============================================
    function initEventListeners() {
        // Scroll events
        const throttledScroll = throttle(() => {
            handleHeaderScroll();
            revealOnScroll();
            parallaxHero();
            updateActiveNavLink();
        }, 16);

        window.addEventListener('scroll', throttledScroll);

        // Mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', toggleMobileMenu);
        }

        // Close mobile menu on link click
        const mobileLinks = document.querySelectorAll('.mobile-nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href');
                closeMobileMenu();
                setTimeout(() => smoothScroll(target), 300);
            });
        });

        // Desktop nav smooth scroll
        const desktopLinks = document.querySelectorAll('.nav-link');
        desktopLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href');
                smoothScroll(target);
            });
        });

        // Language toggle
        if (langToggle) {
            langToggle.addEventListener('click', handleLanguageToggle);
        }

        // Contact form
        if (contactForm) {
            contactForm.addEventListener('submit', handleFormSubmit);
        }

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Hero button scroll
        const heroBtn = document.querySelector('.hero .btn');
        if (heroBtn) {
            heroBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const target = heroBtn.getAttribute('href');
                smoothScroll(target);
            });
        }

        // Window resize
        window.addEventListener('resize', debounce(() => {
            if (window.innerWidth >= 1024) {
                closeMobileMenu();
            }
        }, 250));
    }

    // ============================================
    // Initialize
    // ============================================
    function init() {
        // Show loader initially
        document.body.classList.add('no-scroll');

        // Initialize on DOM ready
        document.addEventListener('DOMContentLoaded', () => {
            hideLoader();
            setLanguage(currentLang);
            initEventListeners();
            initStaggeredAnimations();
            initImageLoading();

            // Initial calls
            handleHeaderScroll();
            revealOnScroll();

            // Optional: Custom cursor
            // initCursorEffect();
        });

        // Reveal animations on page load
        window.addEventListener('load', () => {
            revealOnScroll();
        });
    }

    // Run initialization
    init();

})();
