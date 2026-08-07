/* ============================================================
   NAENDI — Main JavaScript
   - Dark mode toggle (localStorage persisted)
   - Mobile nav overlay
   - Scroll animations (IntersectionObserver)
   - Navbar shadow on scroll
   - Privacy TOC active tracking
   - Logo switching (dark/light)
   ============================================================ */

// ─── Dark mode init (inline in <head> prevents flash) ───────
// The actual init script is inlined in the layout <head>.

document.addEventListener('DOMContentLoaded', function () {

    const root = document.documentElement;

    /* ----------------------------------------------------------
       THEME TOGGLE
    ---------------------------------------------------------- */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon   = document.getElementById('theme-icon');

    function applyTheme() {
        const dark = root.classList.contains('dark');
        if (themeIcon) themeIcon.textContent = dark ? '☀️' : '🌙';

        // Swap logo variants
        document.querySelectorAll('.logo-light').forEach(el => {
            el.style.display = dark ? 'none' : 'block';
        });
        document.querySelectorAll('.logo-dark').forEach(el => {
            el.style.display = dark ? 'block' : 'none';
        });
    }

    applyTheme(); // run on load

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            root.classList.toggle('dark');
            const isDark = root.classList.contains('dark');
            localStorage.setItem('naendi-theme', isDark ? 'dark' : 'light');
            applyTheme();
        });
    }

    /* ----------------------------------------------------------
       MOBILE NAV
    ---------------------------------------------------------- */
    const hamburger    = document.getElementById('hamburger');
    const mobileNav    = document.getElementById('mobile-nav');
    const mobileClose  = document.getElementById('mobile-nav-close');

    function openMobileNav()  { if (mobileNav) mobileNav.classList.add('open'); }
    function closeMobileNav() { if (mobileNav) mobileNav.classList.remove('open'); }

    if (hamburger) hamburger.addEventListener('click', openMobileNav);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileNav);

    // Close when any link inside is clicked
    if (mobileNav) {
        mobileNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMobileNav);
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMobileNav();
    });

    /* ----------------------------------------------------------
       NAVBAR SHADOW ON SCROLL
    ---------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            navbar.style.boxShadow = window.scrollY > 10
                ? '0 4px 32px rgba(0,0,0,0.35)'
                : 'none';
        }, { passive: true });
    }

    /* ----------------------------------------------------------
       SCROLL-TRIGGERED ANIMATIONS
    ---------------------------------------------------------- */
    const animEls = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window && animEls.length) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // animate once
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        animEls.forEach(function (el) { observer.observe(el); });
    } else {
        // Fallback: show all immediately
        animEls.forEach(function (el) { el.classList.add('visible'); });
    }

    /* ----------------------------------------------------------
       ACTIVE NAV LINK HIGHLIGHT
    ---------------------------------------------------------- */
    var path = window.location.pathname;
    document.querySelectorAll('.navbar-nav a, .mobile-nav a').forEach(function (link) {
        var href = link.getAttribute('href');
        if (href && (href === path || (path === '/' && href.endsWith('/')))) {
            link.classList.add('active');
        }
    });

    /* ----------------------------------------------------------
       PRIVACY TOC — ACTIVE SECTION TRACKING
    ---------------------------------------------------------- */
    var tocLinks = document.querySelectorAll('.privacy-toc a');
    if (tocLinks.length > 0) {
        var privacySections = document.querySelectorAll('.privacy-block[id]');

        window.addEventListener('scroll', function () {
            var scrollY   = window.scrollY;
            var navHeight = parseInt(
                getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72',
                10
            );
            var current = '';

            privacySections.forEach(function (section) {
                if (scrollY >= section.offsetTop - navHeight - 32) {
                    current = section.id;
                }
            });

            tocLinks.forEach(function (link) {
                var isActive = link.getAttribute('href') === '#' + current;
                link.classList.toggle('toc-active', isActive);
            });
        }, { passive: true });
    }

    /* ----------------------------------------------------------
       SMOOTH SCROLL FOR ANCHOR LINKS
    ---------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var offset = parseInt(
                    getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72',
                    10
                );
                window.scrollTo({
                    top: target.offsetTop - offset - 16,
                    behavior: 'smooth'
                });
            }
        });
    });

});
