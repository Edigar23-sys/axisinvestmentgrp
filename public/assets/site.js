const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

if (menuToggle && siteNav) {
    document.documentElement.classList.add('js');
    const header = document.querySelector('.site-header');
    const groups = siteNav.querySelectorAll('details');
    const closeMenu = () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        groups.forEach(group => group.open = false);
    };
    const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 4);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        if (expanded) closeMenu();
        else menuToggle.setAttribute('aria-expanded', 'true');
    });
    document.addEventListener('click', event => {
        if (!header.contains(event.target) || event.target.closest('a')) closeMenu();
        groups.forEach(group => {
            if (!group.contains(event.target)) group.open = false;
        });
    });
    document.addEventListener('focusin', event => {
        if (event.target !== menuToggle && !siteNav.contains(event.target)) closeMenu();
        groups.forEach(group => {
            if (!group.contains(event.target)) group.open = false;
        });
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const current = siteNav.querySelector('details[open]');
        if (current) {
            current.open = false;
            current.querySelector('summary').focus();
        } else if (menuToggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            menuToggle.focus();
        }
    });
    window.matchMedia('(max-width: 62rem)').addEventListener('change', closeMenu);
}

const hero = document.querySelector('.hero');
if (hero) {
    const stories = hero.querySelectorAll('.story');
    const photos = hero.querySelectorAll('.hero-images img');
    const [previous, next] = hero.querySelectorAll('.slide-controls button');
    let index = 0;
    const move = step => {
        stories[index].hidden = true;
        photos[index].classList.remove('active');
        index = (index + step + stories.length) % stories.length;
        stories[index].hidden = false;
        photos[index].classList.add('active');
        hero.dataset.slide = index;
        hero.querySelector('.slide-counter b').textContent = String(index + 1).padStart(2, '0');
    };
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    hero.addEventListener('keydown', event => {
        if (!event.target.closest('.slide-controls')) return;
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
    });
    let start;
    hero.addEventListener('touchstart', event => {
        start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    hero.addEventListener('touchend', event => {
        if (!start) return;
        const end = event.changedTouches[0];
        const dx = start.clientX - end.clientX;
        const dy = start.clientY - end.clientY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 2) move(Math.sign(dx));
        start = null;
    });
}

const topics = document.querySelectorAll('.sector-topics details');
const sectorPhotos = document.querySelectorAll('.sector-photos img');
topics.forEach((topic, index) => {
    topic.addEventListener('toggle', () => {
        if (!topic.open) return;
        topics.forEach(other => {
            if (other !== topic) other.open = false;
        });
        sectorPhotos.forEach((image, position) => image.classList.toggle('active', index === position));
    });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    }, { rootMargin: '0px 0px 30px' });
    const targets = '.section-heading, .network-summary, .network-links, .home-services > div, .sector-explorer, .principles > div, .card-grid, .sectors-directory > div, .callout-inner';
    document.querySelectorAll(targets).forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.classList.add('reveal');
        observer.observe(element);
    });
}
