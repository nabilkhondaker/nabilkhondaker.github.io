/* Extras: digit sparks, section markers, keyboard shortcuts, idle number rain. */
const extraSections = [...document.querySelectorAll('section')]
    .filter(s => !s.closest('.page-overlay-right') && s.offsetHeight > 80 && s.querySelector('h2, h3'))
    .map(s => ({
        node: s,
        head: s.querySelector('h2, h3')
    }));
extraSections.forEach(s => s.name = s.head.textContent.trim());

addEventListener('load', () => {
    const sections = extraSections;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = (tag, cls, text = '') => Object.assign(document.createElement(tag), {
        className: cls,
        textContent: text
    });
    const digit = () => Math.random() * 10 | 0;
    const accent = () => getComputedStyle(document.body).getPropertyValue('--accent-blue').trim() || '#ffe600';
    const typing = t => t.closest('input, textarea, select, [contenteditable="true"]');

    const goTo = s => s.node.scrollIntoView({
        behavior: calm ? 'auto' : 'smooth',
        block: 'start'
    });

    /* 1. clicks throw off a few digits */
    if (!calm) addEventListener('pointerdown', e => {
        if (typing(e.target) || e.target.closest('.page-bar')) return;
        for (let i = 0; i < 7; i++) {
            const bit = el('span', 'x-spark', digit());
            bit.style.left = `${e.clientX}px`;
            bit.style.top = `${e.clientY}px`;
            document.body.appendChild(bit);
            const a = i / 7 * 6.283 + Math.random(),
                d = 24 + Math.random() * 26;
            bit.animate(
                [{
                        transform: 'translate(-50%,-50%) scale(1.2)',
                        opacity: 1
                    },
                    {
                        transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 10}px) scale(.4)`,
                        opacity: 0
                    }
                ], {
                    duration: 650,
                    easing: 'cubic-bezier(.15,.8,.3,1)'
                }).onfinish = () => bit.remove();
        }
    });

    /* 2. clickable section markers on the scrollbar (appears after the loader) */
    let tries = 0;
    const mark = setInterval(() => {
        const rail = document.querySelector('.page-bar');
        if (!rail && ++tries < 40) return;
        clearInterval(mark);
        if (!rail) return;
        const dots = sections.map(s => {
            const dot = el('button', 'x-mark');
            dot.tabIndex = -1;
            dot.dataset.name = s.name;
            dot.addEventListener('pointerdown', e => {
                e.stopPropagation();
                e.preventDefault();
                goTo(s);
            });
            rail.appendChild(dot);
            return dot;
        });
        const place = () => dots.forEach((dot, i) => {
            const y = sections[i].node.getBoundingClientRect().top + scrollY;
            dot.style.top = `${y / document.documentElement.scrollHeight * 100}%`;
        });
        new ResizeObserver(place).observe(document.body);
        place();
    }, 250);

    /* 3. keyboard shortcuts */
    const help = el('dialog', 'x-help');
    help.innerHTML = '<h3>Shortcuts</h3><p><kbd>J</kbd> next section</p><p><kbd>K</kbd> previous section</p><p><kbd>T</kbd> back to top</p><p><kbd>?</kbd> this list</p>';
    help.addEventListener('click', () => help.close());
    document.body.appendChild(help);
    addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey || typing(e.target) || document.body.classList.contains('page-open')) return;
        if (document.querySelector('dialog[open]:not(.x-help)')) return;
        const key = e.key.toLowerCase();
        if (key === '?') help.open ? help.close() : help.showModal();
        else if (key === 't') scrollTo({
            top: 0,
            behavior: calm ? 'auto' : 'smooth'
        });
        else if (key === 'j' || key === 'k') {
            const next = key === 'j' ?
                sections.find(s => s.node.getBoundingClientRect().top > 130) :
                [...sections].reverse().find(s => s.node.getBoundingClientRect().top < 40);
            if (next) goTo(next);
        }
    });

    /* 4. number rain after 45 quiet seconds */
    if (calm) return;
    const rain = el('canvas', 'x-rain'),
        g = rain.getContext('2d');
    document.body.appendChild(rain);
    let wait, loop;
    const begin = () => {
        rain.width = innerWidth;
        rain.height = innerHeight;
        const drops = Array.from({
            length: Math.ceil(innerWidth / 18)
        }, () => Math.random() * -innerHeight);
        const colour = accent();
        rain.classList.add('on');
        loop = setInterval(() => {
            if (document.hidden) return;
            g.globalCompositeOperation = 'destination-out';
            g.fillStyle = 'rgba(0,0,0,.14)';
            g.fillRect(0, 0, rain.width, rain.height);
            g.globalCompositeOperation = 'source-over';
            g.fillStyle = colour;
            g.font = '14px monospace';
            drops.forEach((y, i) => {
                g.fillText(digit(), i * 18, y);
                drops[i] = y > rain.height + Math.random() * 600 ? 0 : y + 18;
            });
        }, 60);
    };
    const wake = () => {
        clearTimeout(wait);
        clearInterval(loop);
        rain.classList.remove('on');
        wait = setTimeout(begin, 45000);
    };
    ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(n => addEventListener(n, wake, {
        passive: true
    }));
    wake();
});

/* Divider: a string of digits obeying the 1D wave equation. Sweep or tap it to pluck it. */
(() => {
    const canvas = document.getElementById('wave-divider');
    if (!canvas) return;
    const g = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, n, u, v, digits, frame = 0,
        last = 0,
        lag = 0,
        nextDrop = 0,
        colour = '#ffe600';

    const resize = () => {
        const ratio = Math.min(2, devicePixelRatio || 1);
        W = canvas.clientWidth;
        H = canvas.clientHeight;
        canvas.width = W * ratio;
        canvas.height = H * ratio;
        g.setTransform(ratio, 0, 0, ratio, 0, 0);
        n = Math.max(24, Math.round(W / 11));
        u = new Float32Array(n);
        v = new Float32Array(n);
        digits = Array.from({
            length: n
        }, () => Math.random() * 10 | 0);
        draw();
    };

    /* push a smooth bump into the string at fraction x of its length */
    const pluck = (x, force) => {
        const centre = Math.round(x * (n - 1));
        for (let j = -4; j <= 4; j++) {
            const i = centre + j;
            if (i > 0 && i < n - 1) v[i] += force * (1 + Math.cos(Math.PI * j / 5)) / 2;
        }
    };

    const step = () => {
        for (let i = 1; i < n - 1; i++) v[i] = (v[i] + .3 * (u[i - 1] - 2 * u[i] + u[i + 1])) * .988;
        for (let i = 1; i < n - 1; i++) {
            u[i] = Math.max(-H * .4, Math.min(H * .4, u[i] + v[i]));
            if (Math.abs(v[i]) > .5 && Math.random() < .08) digits[i] = Math.random() * 10 | 0;
        }
    };

    function draw() {
        g.clearRect(0, 0, W, H);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = colour;
        for (let i = 0; i < n; i++) {
            const energy = Math.min(1, Math.abs(u[i]) / 16);
            const fade = Math.sin(Math.PI * (i + .5) / n); // ends melt into the page
            g.globalAlpha = fade * (.45 + .55 * energy);
            g.font = `600 ${10 + energy * 7}px ui-monospace, monospace`;
            g.fillText(digits[i], (i + .5) * W / n, H / 2 + u[i]);
        }
        g.globalAlpha = 1;
    }

    const tick = now => {
        lag += Math.min(50, now - (last || now));
        last = now;
        if (now > nextDrop) { // a gentle ripple now and then so it feels alive
            colour = getComputedStyle(document.body).getPropertyValue('--accent-blue').trim() || colour;
            pluck(.1 + Math.random() * .8, (Math.random() < .5 ? -1 : 1) * 2.2);
            nextDrop = now + 2200;
        }
        for (; lag >= 16; lag -= 16) step();
        draw();
        frame = requestAnimationFrame(tick);
    };

    new ResizeObserver(resize).observe(canvas);
    if (calm) return;

    let px = null,
        py = 0;
    canvas.addEventListener('pointermove', e => {
        if (px !== null) pluck(e.offsetX / W, Math.max(-3, Math.min(3, (e.offsetY - py) * .35)));
        px = e.offsetX;
        py = e.offsetY;
    });
    canvas.addEventListener('pointerleave', () => {
        px = null;
    });
    canvas.addEventListener('pointerdown', e => pluck(e.offsetX / W, e.offsetY < H / 2 ? 7 : -7));

    /* only animate while on screen */
    new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    }).observe(canvas);
})();

/* nabilai on phones: dragging header down then dismisses the sheet */
(() => {
    const panel = document.getElementById('nabilai-panel');
    const header = panel && panel.querySelector('.nabilai-header');
    if (!header) return;
    let from = null,
        by = 0;
    header.addEventListener('pointerdown', e => {
        if (!matchMedia('(max-width: 768px)').matches || e.target.closest('button')) return;
        from = e.clientY;
        by = 0;
        header.setPointerCapture(e.pointerId);
        panel.style.transition = 'none';
    });
    header.addEventListener('pointermove', e => {
        if (from === null) return;
        by = Math.max(0, e.clientY - from);
        panel.style.translate = `0 ${by}px`;
    });
    const release = () => {
        if (from === null) return;
        from = null;
        panel.style.transition = panel.style.translate = '';
        if (by > 90) document.getElementById('nabilai-close').click();
    };
    header.addEventListener('pointerup', release);
    header.addEventListener('pointercancel', release);
})();
