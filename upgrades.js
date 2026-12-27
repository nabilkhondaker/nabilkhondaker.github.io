/* Scroll-filled name, film grain, cursor halo and magnetic icons. */
(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* the name: an outline that fills as you scroll; click it to go back up */
    const top = Object.assign(document.createElement('button'), {
        type: 'button',
        className: 'up-name',
        ariaLabel: 'nabil khondaker, back to top',
        innerHTML: '<span data-text="nabil khondaker">nabil khondaker</span>'
    });
    top.onclick = () => scrollTo({
        top: 0,
        behavior: calm ? 'auto' : 'smooth'
    });
    /* phones: in the header beside the sidebar arrow; desktop: in the sidebar, above explore */
    const phone = matchMedia('(max-width: 768px)'),
        header = document.querySelector('.glass-top-bar');
    const place = () => (phone.matches && header ? header : document.body).appendChild(top);
    phone.addEventListener('change', place);
    place();
    const hero = document.querySelector('.hero-card');
    let queued = false;
    const update = () => {
        queued = false;
        const room = document.documentElement.scrollHeight - innerHeight;
        top.style.setProperty('--p', room > 0 ? Math.min(1, Math.max(0, scrollY / room)) : 0);
        /* stays hidden until the intro card has scrolled out of view */
        top.classList.toggle('on', hero ? hero.getBoundingClientRect().bottom < 65 : scrollY > innerHeight * .8);
    };
    const queue = () => {
        if (!queued) {
            queued = true;
            requestAnimationFrame(update);
        }
    };
    addEventListener('scroll', queue, {
        passive: true
    });
    addEventListener('resize', queue);
    new ResizeObserver(queue).observe(document.body);
    update();

    if (calm) document.documentElement.classList.add('up-calm');

    const grain = Object.assign(document.createElement('div'), {
        className: 'up-grain'
    });
    grain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(grain);

    if (calm || !matchMedia('(pointer: fine)').matches) return;

    const halo = Object.assign(document.createElement('div'), {
        className: 'up-halo'
    });
    halo.setAttribute('aria-hidden', 'true');
    document.body.appendChild(halo);
    let x = 0,
        y = 0,
        hx = 0,
        hy = 0,
        frame = 0;
    const glide = () => {
        hx += (x - hx) * .18;
        hy += (y - hy) * .18;
        halo.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
        frame = Math.abs(x - hx) + Math.abs(y - hy) > .5 ? requestAnimationFrame(glide) : 0; // sleeps when still
    };
    addEventListener('pointermove', e => {
        x = e.clientX;
        y = e.clientY;
        halo.classList.add('on');
        if (!frame) frame = requestAnimationFrame(glide);
    }, {
        passive: true
    });
    document.documentElement.addEventListener('pointerleave', () => halo.classList.remove('on'));

    document.querySelectorAll('.social-btn').forEach(b => {
        b.addEventListener('pointermove', e => {
            const r = b.getBoundingClientRect();
            b.style.translate = `${(e.clientX - r.left - r.width / 2) * .3}px ${(e.clientY - r.top - r.height / 2) * .3}px`;
        });
        b.addEventListener('pointerleave', () => {
            b.style.translate = '';
        });
    });
})();

/* Page cards: they rise, and a light follows the pointer across the face and around the edge. */
(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = '.edu-entry, .ap-card, .aesthetic-table tbody tr, .mentoring-card, .feedback-card, .tool-category-card, .toolbox-grid-ui > *, .journal-entry, .questions-entry, .glossary-term-card';
    /* delegated, so cards created later are covered too */
    addEventListener('pointermove', e => {
        const card = e.target.closest?.(cards);
        if (!card || !card.closest('.page-overlay-right')) return;
        if (!card.querySelector(':scope > .up-glow')) {
            if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
            card.classList.add('up-lift');
            const glow = document.createElement('i');
            glow.className = 'up-glow';
            glow.setAttribute('aria-hidden', 'true');
            card.appendChild(glow);
        }
        const r = card.getBoundingClientRect();
        card.style.setProperty('--gx', `${e.clientX - r.left}px`);
        card.style.setProperty('--gy', `${e.clientY - r.top}px`);
    }, {
        passive: true
    });
})();

/* Moments: thumbnail filmstrip, blurred photo backdrops and a full-screen viewer. */
document.addEventListener('DOMContentLoaded', () => {
    const root = document.querySelector('#page-achievements .gallery-and-cert');
    if (!root) return;
    const slides = [...root.querySelectorAll('.gallery-slide')];
    const caption = root.querySelector('#gallery-caption');
    if (caption && slides[0]) caption.textContent = slides[0].dataset.caption;

    const viewer = Object.assign(document.createElement('dialog'), {
        className: 'up-viewer',
        innerHTML: '<img alt=""><p></p>'
    });
    viewer.addEventListener('click', () => viewer.close());
    document.body.appendChild(viewer);
    const open = (img, text) => {
        viewer.querySelector('img').src = img.src;
        viewer.querySelector('img').alt = img.alt;
        viewer.querySelector('p').textContent = text;
        viewer.showModal();
    };

    slides.forEach((slide, i) => {
        const img = slide.querySelector('img'),
            url = `url("${img.getAttribute('src')}")`;
        slide.style.setProperty('--photo', url);
        img.addEventListener('click', () => open(img, slide.dataset.caption));
        const thumb = root.querySelectorAll('.gallery-dot')[i];
        if (thumb) {
            thumb.style.backgroundImage = url;
            thumb.setAttribute('aria-label', slide.dataset.caption);
        }
    });
    const cert = root.querySelector('.certificate-img');
    if (cert) cert.addEventListener('click', () => open(cert, 'certificate'));
});
