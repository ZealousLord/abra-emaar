/* ============================================================
   Emaar Abra Ride — script.js
   ============================================================ */

// ---- Navbar scroll behaviour ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ---- Intersection Observer: fade-in on scroll ----
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));

// ---- Mobile hamburger (simple toggle) ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.navbar__links');
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        const open = navLinks.style.display === 'flex';
        navLinks.style.cssText = open
            ? ''
            : 'display:flex;flex-direction:column;position:fixed;top:72px;left:0;right:0;background:rgba(255,255,255,0.97);backdrop-filter:blur(20px);padding:28px;gap:22px;z-index:999;box-shadow:0 8px 40px rgba(0,0,0,0.12);border-radius:0 0 20px 20px;';
        if (!open) {
            document.querySelectorAll('.navbar__links a:not(.btn)').forEach(a => {
                a.style.color = '#4B5563';
            });
        }
    });
}

// ---- Smooth active nav link highlight ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.navbar__links a:not(.btn)');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navAnchors.forEach(a => {
                a.style.opacity = a.getAttribute('href') === `#${id}` ? '1' : '';
                a.style.color = '';
            });
        }
    });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));

// ---- Gallery drag-to-scroll ----
const galleryTrack = document.querySelector('.gallery__scroll-wrap');
if (galleryTrack) {
    let isDown = false, startX = 0, scrollLeft = 0;
    galleryTrack.addEventListener('mousedown', e => { isDown = true; galleryTrack.style.cursor = 'grabbing'; startX = e.pageX - galleryTrack.offsetLeft; scrollLeft = galleryTrack.scrollLeft; });
    galleryTrack.addEventListener('mouseleave', () => { isDown = false; galleryTrack.style.cursor = ''; });
    galleryTrack.addEventListener('mouseup', () => { isDown = false; galleryTrack.style.cursor = ''; });
    galleryTrack.addEventListener('mousemove', e => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - galleryTrack.offsetLeft;
        galleryTrack.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });
}
