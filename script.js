/**
 * Varcera - Voice AI for businesses that take calls
 * Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNavigation();
    initActiveNavLink();
    initFormHandling();
    initScrollAnimations();
    initLiveDemoWarmup();
});

/**
 * Open the connection to the live demo host as soon as someone reaches for a demo link.
 */
function initLiveDemoWarmup() {
    const links = document.querySelectorAll('a[href$="live/"]');
    let warmed = false;
    const warm = () => {
        if (warmed) return;
        warmed = true;
        const hint = document.createElement('link');
        hint.rel = 'preconnect';
        hint.href = 'https://voicecat.up.railway.app';
        document.head.appendChild(hint);
    };
    links.forEach(link => ['pointerenter', 'touchstart', 'focus'].forEach(type =>
        link.addEventListener(type, warm, { passive: true })
    ));
}

/**
 * Mobile Navigation Toggle
 */
function initMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const setOpen = (open) => {
        navToggle.classList.toggle('active', open);
        navMenu.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    };

    navToggle.addEventListener('click', () => setOpen(!navMenu.classList.contains('active')));

    navLinks.forEach(link => link.addEventListener('click', () => setOpen(false)));

    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            setOpen(false);
            navToggle.focus();
        }
    });

    // Close when the menu can no longer be seen or used. Keep the width in step with styles.css.
    window.matchMedia('(max-width: 900px)').addEventListener('change', (e) => {
        if (!e.matches) setOpen(false);
    });
    // A tap inside an iframe (the live demo) never reaches the document click handler.
    window.addEventListener('blur', () => setOpen(false));
    // A null relatedTarget is ignored: some browsers do not focus the toggle button on click.
    const nav = navToggle.closest('.nav');
    nav.addEventListener('focusout', (e) => {
        if (e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    });
}

/**
 * Active Navigation Link on Scroll
 */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -80% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                if (![...navLinks].some(link => link.getAttribute('href') === `#${id}`)) return;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/**
 * Form Handling: submits to Formspree via fetch so the page never reloads.
 * Requires the form's `action` attribute in index.html to be set to a real
 * Formspree endpoint (https://formspree.io/f/xxxxxxxx); see README.
 */
const LEAD_ENDPOINT = 'https://voicecat.up.railway.app/api/contact';

function initFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    let statusEl = contactForm.querySelector('.form-status');
    if (!statusEl) {
        statusEl = document.createElement('p');
        statusEl.className = 'form-status';
        statusEl.setAttribute('role', 'status');
        contactForm.appendChild(statusEl);
    }

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        let isValid = true;
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#b91c1c';
            } else {
                input.style.borderColor = '';
            }
        });

        if (!isValid) {
            statusEl.textContent = 'Please fill in all fields.';
            statusEl.className = 'form-status error';
            return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        statusEl.textContent = '';
        statusEl.className = 'form-status';

        try {
            // Send to both: Formspree (email copy) and our own backend (lead list).
            // The message counts as sent if either one accepts it.
            const formData = new FormData(contactForm);
            const [viaEmail, viaServer] = await Promise.allSettled([
                fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                }),
                fetch(LEAD_ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(Object.fromEntries(formData.entries()))
                })
            ]);
            const accepted = (r) => r.status === 'fulfilled' && r.value.ok;

            if (accepted(viaEmail) || accepted(viaServer)) {
                statusEl.textContent = "Message sent. We'll be in touch soon.";
                statusEl.className = 'form-status success';
                contactForm.reset();
            } else {
                statusEl.textContent = 'Something went wrong. Please try emailing us directly.';
                statusEl.className = 'form-status error';
            }
        } catch (err) {
            statusEl.textContent = 'Network error. Please try emailing us directly.';
            statusEl.className = 'form-status error';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });

    contactForm.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
        });
    });
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.service-card, .about-text'
    );

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.4s ease ${(index % 3) * 0.08}s, transform 0.4s ease ${(index % 3) * 0.08}s`;
        // Drop the inline styles once revealed, so the stagger delay does not slow hover effects.
        el.addEventListener('transitionend', function done(e) {
            if (e.target !== el || e.propertyName !== 'transform' || el.style.opacity !== '1') return;
            el.style.opacity = el.style.transform = el.style.transition = '';
            el.removeEventListener('transitionend', done);
        });
        observer.observe(el);
    });
}

/**
 * Header scroll effect
 */
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 10) {
        header.style.boxShadow = 'var(--shadow-md)';
    } else {
        header.style.boxShadow = '';
    }
}, { passive: true });
