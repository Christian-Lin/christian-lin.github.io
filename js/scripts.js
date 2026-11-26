// Christian Lin portfolio - vanilla JS (no jQuery). Loaded with `defer`.
(function () {
    'use strict';

    // ---------- Consent (Google Consent Mode v2, basic mode) ----------
    // GTM is NOT loaded until the visitor accepts. Choice is remembered per browser.
    var GTM_ID = 'GTM-N2DTN4B7';
    var KEY = 'cl-consent';
    var banner = document.getElementById('consent');
    var gtmLoaded = false;

    function readChoice() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function saveChoice(v) {
        try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked: ask again next visit */ }
    }

    function loadGTM() {
        if (gtmLoaded) return;
        gtmLoaded = true;
        window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
        document.head.appendChild(s);
    }

    function applyChoice(v) {
        if (v === 'granted') {
            gtag('consent', 'update', { analytics_storage: 'granted' });
            loadGTM();
        } else {
            gtag('consent', 'update', { analytics_storage: 'denied' });
        }
    }

    var stored = readChoice();
    if (stored) {
        applyChoice(stored);
    } else if (banner) {
        banner.hidden = false;
    }

    if (banner) {
        banner.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-consent]');
            if (!btn) return;
            var v = btn.getAttribute('data-consent');
            saveChoice(v);
            applyChoice(v);
            banner.hidden = true;
        });
    }

    var settings = document.getElementById('cookie-settings');
    if (settings && banner) {
        settings.addEventListener('click', function () {
            banner.hidden = false;
            var first = banner.querySelector('button');
            if (first) first.focus();
        });
    }

    // ---------- GA4 custom event: which <details> sections get opened ----------
    document.addEventListener('click', function (e) {
        var summary = e.target.closest('summary');
        if (!summary || !summary.id) return;
        window.dataLayer.push({ event: 'summaryClick', clickID: summary.id });
    });

    // ---------- Mobile navigation ----------
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');

    function setNav(open) {
        toggle.setAttribute('aria-expanded', String(open));
        nav.classList.toggle('is-open', open);
    }

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            setNav(toggle.getAttribute('aria-expanded') !== 'true');
        });
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) setNav(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                setNav(false);
                toggle.focus();
            }
        });
    }

    // ---------- Current section highlight in nav ----------
    var links = document.querySelectorAll('.nav-list a');
    if ('IntersectionObserver' in window && links.length) {
        var byId = {};
        links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (a) { a.removeAttribute('aria-current'); });
                var a = byId[entry.target.id];
                if (a) a.setAttribute('aria-current', 'true');
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        var hero = document.getElementById('top');
        if (hero) observer.observe(hero); // hero in view = no section marked
        Object.keys(byId).forEach(function (id) {
            var el = document.getElementById(id);
            if (el) observer.observe(el);
        });
    }

    // ---------- Footer year ----------
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // ---------- Contact form (Formspree) ----------
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    var button = document.getElementById('sendMessage');

    if (form && status && window.fetch) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            button.disabled = true;
            status.textContent = 'Sending...';
            fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            }).then(function (res) {
                if (!res.ok) throw new Error(res.status);
                form.reset();
                button.hidden = true;
                status.textContent = "Thank you for your email. I'll be in touch promptly!";
            }).catch(function () {
                button.disabled = false;
                status.textContent = 'Oops! There was a problem. Please try again.';
            });
        });
    }
})();
