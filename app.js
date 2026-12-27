(() => {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const make = (tag, props) => Object.assign(document.createElement(tag), props);
    const text = html => make('div', {
        innerHTML: html
    }).textContent.trim();

    /* Search dock: a pill at the bottom centre that opens into a panel. It drives existing buttons. */
    const el = (tag, cls, txt) => make(tag, {
        className: cls || '',
        textContent: txt || ''
    });
    const dock = make('button', {
        type: 'button',
        className: 'dock',
        innerHTML: '<span class="dock-glyph"></span><span>explore</span><kbd>ctrl k</kbd>'
    });
    const dialog = make('dialog', {
        className: 'finder',
        ariaLabel: 'search'
    });
    const list = make('div', {
        className: 'finder-list'
    });
    const head = el('div', 'finder-head'),
        back = make('button', {
            type: 'button',
            className: 'finder-back',
            innerHTML: '<i class="fa-solid fa-arrow-left"></i>',
            ariaLabel: 'back'
        });
    const prompt = el('p', 'finder-prompt'),
        close = make('button', {
            type: 'button',
            className: 'finder-close',
            textContent: 'esc'
        });
    prompt.setAttribute('aria-live', 'polite');
    head.append(back, el('span', 'finder-orb'), prompt, close);
    /* search: sits under the choices, split off by an "or" */
    const seek = make('div', {
        className: 'seek'
    });
    seek.innerHTML = '<p class="seek-or">or</p><label class="seek-box"><span><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="search projects and pages" aria-label="search projects and pages" enterkeyhint="go" autocomplete="off" spellcheck="false"><kbd>/</kbd></span></label>';
    const field = $('input', seek),
        hits = make('div', {
            className: 'finder-list finder-hits',
            hidden: true
        });
    const tools = make('div', {
        className: 'sorter',
        hidden: true
    });
    dialog.append(head, tools, list, seek, hits);
    document.body.append(dialog, dock);
    /* desktop: the pill lives in the sidebar's bottom-left while it is open, bottom-centre otherwise */
    const wide = matchMedia('(min-width: 769px)');
    const place = animate => {
        const side = wide.matches && document.body.classList.contains('sidebar-open');
        if (side === dock.classList.contains('in-side')) return;
        dock.classList.toggle('in-side', side);
        dialog.classList.toggle('from-side', side);
        if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        dock.animate([{
                opacity: 0,
                scale: .5,
                transform: 'translateY(34px)'
            },
            {
                opacity: 1,
                scale: 1.06,
                transform: 'translateY(-6px)',
                offset: .65
            },
            {
                opacity: 1,
                scale: 1,
                transform: 'none'
            }
        ], {
            duration: 520,
            delay: side ? 200 : 100,
            easing: 'cubic-bezier(.22,1,.36,1)',
            fill: 'backwards'
        });
    };
    place(false);
    new MutationObserver(() => place(true)).observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
    });
    wide.addEventListener('change', () => place(false));
    let items = [],
        selected = 0;
    const commands = () => [
        ...(window.__projectsData || []).map(p => ['projects', text(p.title), p.tag || '', () =>
            window.openOverviewModal(p.title, p.description, p.why, p.learned, p.challenges), p
        ]),
        ...$$('.vs-sidebar-item').map(b => ['pages', b.textContent.trim(), '', () => b.click(), null, b.querySelector('i')?.className]),
        ...$$('.nav-links-main a').map(n => ['home sections', n.textContent.trim(), '', () => {
            if (document.body.classList.contains('page-open')) $('#nav-home-btn').click();
            setTimeout(() => $(n.hash)?.scrollIntoView(), 60);
        }])
    ];
    const shut = then => {
        if (dialog.classList.contains('closing')) return;
        dialog.classList.add('closing');
        setTimeout(() => {
            dialog.classList.remove('closing');
            dialog.close();
            then?.();
        }, 240);
    };
    const ABOUT = {
        education: 'coursework and academic background',
        mentoring: 'mentorship and how to get in touch',
        workflow: 'tools and how the work gets done',
        journal: 'build notes and entries',
        questions: 'open questions worth chasing',
        glossary: 'technical terms, defined',
        toolbox: 'handy utilities',
        trivia: 'test what you know',
        'about me': 'who is behind the work',
        'featured work': 'the highlight projects',
        interests: 'fields being explored',
        contact: 'say hello'
    };
    const CHOICES = [
        ['projects', 'fa-cube', 'builds, simulations and code'],
        ['pages', 'fa-window-restore', 'journal, glossary, toolbox and more'],
        ['home sections', 'fa-house', 'jump around the front page']
    ];
    let typer, chosen = null;

    const say = line => {
        clearInterval(typer);
        let i = 0;
        prompt.setAttribute('aria-label', line);
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            prompt.textContent = line;
            return;
        }
        typer = setInterval(() => {
            prompt.textContent = line.slice(0, i += 2);
            if (i >= line.length) clearInterval(typer);
        }, 18);
    };
    const rows = () => $$('[data-row]', dialog).filter(b => b.offsetParent);
    const card = (cls, i, onclick, into = list) => {
        const b = make('button', {
            type: 'button',
            className: cls,
            onclick
        });
        b.dataset.row = '';
        b.style.setProperty('--i', Math.min(i, 8));
        into.append(b);
        return b;
    };
    /* bold the matching words without ever parsing text as HTML */
    const marked = (tag, value, words) => {
        const node = el(tag);
        if (!words.length) {
            node.textContent = value;
            return node;
        }
        const safe = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
        value.split(new RegExp(`(${safe})`, 'gi')).forEach((part, i) => node.append(i % 2 ? el('mark', '', part) : part));
        return node;
    };
    const entry = ([kind, name, tag, go, p, icon], i, into = list, words = []) => {
        const b = card(p ? 'f-project' : 'f-item', i, () => shut(go), into);
        const top = el('span', 'f-top');
        top.append(marked('b', name, words));
        if (icon) {
            b.classList.add('f-page');
            b.append(make('i', {
                className: icon,
                ariaHidden: 'true'
            }));
        }
        if (p?.inProgress) top.append(el('em', '', 'in progress'));
        b.append(top);
        if (p) {
            if (tag) b.append(marked('span', text(tag), words)), b.lastChild.className = 'f-tag';
            b.append(marked('small', text(p.description || ''), words));
            if (p.techSpecs && !words.length) b.append(el('small', 'f-tech', text(p.techSpecs)));
        } else b.append(el('small', '', ABOUT[name.toLowerCase()] || (kind === 'home sections' ? 'on the front page' : 'open this page')));
    };
    const find = () => {
        const query = field.value.trim().toLowerCase(),
            words = query.split(/\s+/).filter(Boolean);
        dialog.classList.toggle('searching', !!query);
        list.hidden = !!query;
        hits.hidden = !query;
        hits.replaceChildren();
        hits.scrollTop = 0;
        if (!query) return;
        const found = commands().map(c => {
            const [kind, name, tag, , p] = c, title = name.toLowerCase();
            const all = [kind, name, text(tag), ABOUT[title] || '', text(p?.description || ''), text(p?.techSpecs || '')].join(' ').toLowerCase();
            return {
                c,
                hit: words.every(w => all.includes(w)),
                score: words.filter(w => title.includes(w)).length
            };
        }).filter(r => r.hit).sort((a, b) => b.score - a.score);
        found.forEach((r, i) => entry(r.c, i, hits, words));
        if (!found.length) hits.append(el('p', '', `no matches for "${field.value.trim()}". try python, fea or journal.`));
    };
    field.oninput = find;
    field.onfocus = () => dialog.classList.add('typing');

    /* project filters and sorting; topics are matched against each project's name and tag line */
    const TOPICS = {
        all: null,
        mechanics: /\bfea\b|\bcfd\b|fluid|structur|mechanics|vehicle/,
        robotics: /robot|kinematic|\bpid\b|linkage|\bik\b|vehicle/,
        'ai & ml': /\bai\b|neural|machine|equation discovery/,
        finance: /financ|market|order|pricing|\blob\b/,
        energy: /energy|grid|climate|power/,
        'live demo': null
    };
    const SORTS = ['newest', 'oldest', 'a to z'];
    let topic = 'all',
        order = SORTS[0];
    const dated = p => Date.parse(text(p.tag || '').split(' - ').pop()) || 0;
    const matches = (c, name) => {
        if (name === 'all') return true;
        if (name === 'live demo') return !!c[4].link;
        return TOPICS[name].test(`${c[1]} ${text(c[2]).split(' - ')[0]}`.toLowerCase());
    };
    const projects = () => {
        const all = commands().filter(c => c[0] === 'projects');
        const found = all.filter(c => matches(c, topic)).sort((a, b) =>
            order === 'a to z' ? a[1].localeCompare(b[1]) : (order === 'newest' ? -1 : 1) * (dated(a[4]) - dated(b[4])));
        const focused = tools.contains(document.activeElement) && document.activeElement.dataset.key;
        const chip = (row, label, on, pick, count) => {
            const b = make('button', {
                type: 'button',
                textContent: label,
                onclick: () => {
                    pick();
                    projects();
                }
            });
            b.dataset.key = label;
            b.setAttribute('aria-pressed', on);
            if (count !== undefined) b.append(el('span', '', String(count)));
            row.append(b);
        };
        const topics = el('div', 'sorter-topics'),
            sorts = el('div', 'sorter-order');
        Object.keys(TOPICS).forEach(name => chip(topics, name, name === topic, () => {
            topic = name;
        }, all.filter(c => matches(c, name)).length));
        SORTS.forEach(name => chip(sorts, name, name === order, () => {
            order = name;
        }));
        const scrolled = tools.firstChild?.scrollLeft || 0;
        tools.replaceChildren(topics, sorts);
        topics.scrollLeft = scrolled;
        if (focused) $(`[data-key="${focused}"]`, tools)?.focus({
            preventScroll: true
        });
        list.replaceChildren();
        list.scrollTop = 0;
        found.forEach((c, i) => entry(c, i));
        if (!found.length) list.append(el('p', '', 'no projects in this group yet. pick all to see everything.'));
    };

    const show = kind => {
        chosen = kind;
        field.value = '';
        find();
        seek.hidden = !!kind;
        tools.hidden = kind !== 'projects';
        dialog.classList.toggle('sorting', kind === 'projects');
        dialog.classList.remove('typing');
        back.hidden = !kind;
        list.replaceChildren();
        list.scrollTop = 0;
        say(kind ? `browsing through ${kind}..` : 'where would you like to go?');
        if (!kind) {
            CHOICES.forEach(([name, icon, note], i) => {
                const b = card('f-choice', i, () => show(name));
                b.innerHTML = `<i class="fa-solid ${icon}"></i><b>${name}</b><small>${note}</small>`;
            });
        } else {
            if (kind === 'projects') projects();
            else commands().filter(c => c[0] === kind).forEach((c, i) => entry(c, i));
            if (!list.querySelector('[data-row]')) list.append(el('p', '', 'nothing here yet. try again in a moment.'));
        }
        rows()[0]?.focus({
            preventScroll: true
        });
    };
    back.onclick = () => show(null);
    const open = () => {
        if (dialog.open) return shut();
        dialog.showModal();
        show(null);
    };
    dock.onclick = open;

    /* Phone tab bar: the four sections plus search (hidden on desktop by CSS) */
    const tabbar = make('nav', {
        className: 'tabbar',
        ariaLabel: 'sections'
    });
    const links0 = $$('.nav-links-main a');
    const tab = (icon, label, onclick) => {
        const b = make('button', {
            type: 'button',
            innerHTML: `<i class="fa-solid ${icon}"></i><span>${label}</span>`,
            onclick
        });
        tabbar.append(b);
        return b;
    };
    const sectionTabs = [
            ['#about', 'fa-user', 'about'],
            ['#featured', 'fa-layer-group', 'work'],
            ['#expertise', 'fa-compass', 'interests'],
            ['#contact', 'fa-paper-plane', 'contact']
        ]
        .map(([hash, icon, label]) => [hash, tab(icon, label, () => {
            if (document.body.classList.contains('page-open')) $('#nav-home-btn').click();
            setTimeout(() => $(hash)?.scrollIntoView({
                behavior: 'smooth'
            }), 60);
        })]);
    tab('fa-compass-drafting', 'explore', open);
    document.body.append(tabbar);
    const mirror = () => {
        const current = document.body.classList.contains('page-open') ? '' : links0.find(a => a.hasAttribute('aria-current'))?.hash || '#about';
        sectionTabs.forEach(([hash, b]) => b.toggleAttribute('aria-current', hash === current));
    };
    links0.forEach(a => new MutationObserver(mirror).observe(a, {
        attributeFilter: ['aria-current']
    }));
    new MutationObserver(mirror).observe(document.body, {
        attributeFilter: ['class']
    });
    mirror();
    close.onclick = () => shut();
    dialog.onclick = e => {
        if (e.target === dialog) shut();
    };
    dialog.oncancel = e => {
        e.preventDefault();
        shut();
    };
    addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            e.stopPropagation();
            open();
            return;
        }
        if (!dialog.open) return;
        e.stopPropagation();
        const inField = e.target === field;
        if (e.key === 'Escape') {
            e.preventDefault();
            if (field.value) {
                field.value = '';
                find();
            } else shut();
        }
        if (e.key === '/' && !chosen && !inField) {
            e.preventDefault();
            field.focus();
        }
        if (e.key === 'Enter' && inField && !e.isComposing) {
            e.preventDefault();
            if (field.value.trim()) hits.querySelector('[data-row]')?.click();
        }
        if (!inField && (e.key === 'ArrowLeft' || e.key === 'Backspace')) {
            e.preventDefault();
            if (chosen) show(null);
        }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const all = rows(),
                at = all.indexOf(document.activeElement);
            const step = e.key === 'ArrowDown' ? 1 : -1;
            if (inField) all[step > 0 ? (field.value ? 0 : -1) : all.length - 1]?.focus();
            else if (field.value && at === 0 && step < 0) field.focus();
            else all[(at + step + all.length) % all.length]?.focus();
        }
    }, true);

    /* Filter the full project list */
    const grid = $('#all-projects-grid');
    if (grid) {
        const filter = make('input', {
            className: 'filter',
            type: 'search',
            placeholder: 'filter projects, e.g. python or fea',
            ariaLabel: 'filter projects'
        });
        filter.oninput = () => {
            const q = filter.value.trim().toLowerCase();
            $$('.project-card', grid).forEach(card => card.classList.toggle('filtered', !card.textContent.toLowerCase().includes(q)));
        };
        grid.before(filter);
    }

    /* Highlight the section being read */
    const links = $$('.nav-links-main a');
    const spy = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + en.target.id));
    }), {
        rootMargin: '-30% 0px -60% 0px'
    });
    links.forEach(a => {
        const s = $(a.hash);
        if (s) spy.observe(s);
    });
})();

/* Theme studio: preset / custom tabs and a picker for both colours.
   Writes to the hidden colour inputs and fires "input", so script.js still applies and saves. */
(() => {
    const $ = s => document.querySelector(s),
        $$ = s => [...document.querySelectorAll(s)];
    const panel = $('#theme-panel'),
        sv = $('.picker-sv');
    const inputs = {
        primary: $('#color-picker'),
        secondary: $('#color-picker-secondary')
    };
    if (!panel || !sv || !inputs.primary || !inputs.secondary) return;
    const hue = $('.picker-hue'),
        hex = $('.picker-hex'),
        dot = sv.firstElementChild,
        drop = $('.picker-drop');
    const slots = $$('.ts-slot'),
        tabs = $$('.ts-tabs button');
    let slot = 'primary',
        h = 0,
        s = 0,
        v = 0;
    const toHex = () => '#' + [5, 3, 1].map(n => {
        const k = (n + h / 60) % 6;
        return Math.round(255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0');
    }).join('');
    /* WCAG contrast against the #0a0a0b background */
    const contrast = value => {
        const [r, g, b] = [1, 3, 5].map(i => {
            const c = parseInt(value.slice(i, i + 2), 16) / 255;
            return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
        });
        return (.2126 * r + .7152 * g + .0722 * b + .05) / .053;
    };
    /* slot chips, preview swatch, theme name and warning */
    const labels = () => {
        slots.forEach(b => {
            const value = inputs[b.dataset.slot].value;
            b.style.setProperty('--c', value);
            b.querySelector('small').textContent = value;
        });
        $('.picker .color-preview-circle').style.background = inputs[slot].value;
        $('#ts-name').textContent = $('.preset-btn.active')?.textContent.trim().toLowerCase() || 'custom';
        $('.ts-warn').hidden = contrast(inputs.secondary.value) >= 3;
    };
    const paint = () => {
        sv.style.setProperty('--h', h);
        dot.style.left = s * 100 + '%';
        dot.style.top = (1 - v) * 100 + '%';
        dot.style.background = toHex();
        hue.value = h;
        sv.setAttribute('aria-valuetext', toHex());
        if (document.activeElement !== hex) hex.value = toHex();
    };
    const read = value => {
        const [r, g, b] = [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16) / 255);
        const max = Math.max(r, g, b),
            d = max - Math.min(r, g, b);
        if (d) h = Math.round(60 * (max === r ? (g - b) / d + 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4)) % 360;
        s = max ? d / max : 0;
        v = max;
        paint();
    };
    const commit = () => {
        paint();
        inputs[slot].value = toHex();
        inputs[slot].dispatchEvent(new Event('input'));
        labels();
    };
    const pick = name => {
        slot = name;
        slots.forEach(b => b.setAttribute('aria-pressed', b.dataset.slot === slot));
        hex.blur();
        read(inputs[slot].value);
        labels();
    };
    slots.forEach(b => b.addEventListener('click', () => pick(b.dataset.slot)));
    $('.ts-swap').addEventListener('click', () => {
        const {
            primary,
            secondary
        } = inputs;
        [primary.value, secondary.value] = [secondary.value, primary.value];
        primary.dispatchEvent(new Event('input'));
        read(inputs[slot].value);
        labels();
    });
    tabs.forEach(tab => tab.addEventListener('click', () => {
        tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
        $$('#theme-panel [data-view]').forEach(view => {
            view.hidden = view.dataset.view !== tab.dataset.tab;
        });
    }));

    const clamp = n => Math.min(1, Math.max(0, n));
    const drag = e => {
        const r = sv.getBoundingClientRect();
        s = clamp((e.clientX - r.left) / r.width);
        v = 1 - clamp((e.clientY - r.top) / r.height);
        commit();
    };
    sv.addEventListener('pointerdown', e => {
        sv.setPointerCapture(e.pointerId);
        drag(e);
    });
    sv.addEventListener('pointermove', e => {
        if (sv.hasPointerCapture(e.pointerId)) drag(e);
    });
    sv.addEventListener('keydown', e => {
        const move = {
            ArrowLeft: [-.02, 0],
            ArrowRight: [.02, 0],
            ArrowUp: [0, .02],
            ArrowDown: [0, -.02]
        } [e.key];
        if (!move) return;
        e.preventDefault();
        s = clamp(s + move[0]);
        v = clamp(v + move[1]);
        commit();
    });
    hue.addEventListener('input', () => {
        h = +hue.value;
        commit();
    });
    hex.addEventListener('input', () => {
        const value = '#' + hex.value.replace('#', '');
        if (/^#[0-9a-f]{6}$/i.test(value)) {
            read(value);
            commit();
        }
    });
    hex.addEventListener('blur', paint);
    if (window.EyeDropper) drop.onclick = async () => {
        try {
            read((await new EyeDropper().open()).sRGBHex);
            commit();
        } catch {
            /* cancelled */ }
    };
    else drop.hidden = true;

    /* a preset or saved theme was applied: the active class lands just after the event */
    document.addEventListener('themechange', e => queueMicrotask(() => {
        if (e.detail.external) read(inputs[slot].value);
        labels();
    }));
    addEventListener('keydown', e => {
        if (e.key === 'Escape') panel.classList.add('hidden');
    });

    /* phones: drag the sheet down by its header to dismiss it */
    const handle = $('.ts-handle');
    let from = null;
    handle.addEventListener('pointerdown', e => {
        if (!matchMedia('(max-width: 768px)').matches || e.target.closest('button')) return;
        from = e.clientY;
        handle.setPointerCapture(e.pointerId);
        panel.style.transition = 'none';
    });
    handle.addEventListener('pointermove', e => {
        if (from !== null) panel.style.translate = `0 ${Math.max(0, e.clientY - from)}px`;
    });
    const release = e => {
        if (from === null) return;
        const far = e.type === 'pointerup' && e.clientY - from > 90;
        from = null;
        panel.style.transition = panel.style.translate = '';
        if (far) panel.classList.add('hidden');
    };
    handle.addEventListener('pointerup', release);
    handle.addEventListener('pointercancel', release);

    read(inputs[slot].value);
    labels();
})();

/* Phones: swipe the sidebar drawer (or the dimmed page) left to close it */
(() => {
    let start = null;
    const areas = ['vs-sidebar', 'vs-sidebar-backdrop'].map(id => document.getElementById(id)).filter(Boolean);
    areas.forEach(el => {
        el.addEventListener('touchstart', e => {
            start = e.touches[0];
        }, {
            passive: true
        });
        el.addEventListener('touchend', e => {
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.clientX,
                dy = e.changedTouches[0].clientY - start.clientY;
            start = null;
            if (dx < -55 && Math.abs(dx) > Math.abs(dy) && document.body.classList.contains('sidebar-open')) document.getElementById('sidebar-trigger').click();
        }, {
            passive: true
        });
    });
})();

/* Motion layer. Transform, opacity and clip-path only; off when reduced motion is requested. */
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const EASE = 'cubic-bezier(.16,1,.3,1)';
    const origin = (x, y) => {
        root.style.setProperty('--x', x + 'px');
        root.style.setProperty('--y', y + 'px');
        root.style.setProperty('--dx', (x - innerWidth / 2) * .45 + 'px');
        root.style.setProperty('--dy', (y - innerHeight / 2) * .45 + 'px');
    };

    /* Where the last press happened: dialogs and pages grow from there */
    addEventListener('pointerdown', e => origin(e.clientX, e.clientY), {
        capture: true,
        passive: true
    });

    /* Theme presets: the new palette floods outward from the swatch */
    let replay = false;
    document.addEventListener('click', e => {
        const btn = e.target.closest('.preset-btn');
        if (!btn || replay || !document.startViewTransition) return;
        e.stopPropagation();
        const r = btn.getBoundingClientRect();
        origin(r.x + r.width / 2, r.y + r.height / 2);
        root.classList.add('theme-wave');
        document.startViewTransition(() => {
                replay = true;
                btn.click();
                replay = false;
            })
            .finished.finally(() => root.classList.remove('theme-wave'));
    }, true);

    /* Nav indicator that stretches between sections */
    const nav = document.querySelector('.nav-links-main');
    if (nav) {
        const ink = document.createElement('i');
        ink.className = 'nav-ink';
        nav.append(ink);
        const move = () => {
            const a = nav.querySelector('[aria-current]');
            ink.style.opacity = a ? 1 : 0;
            if (a) {
                ink.style.width = a.offsetWidth + 'px';
                ink.style.transform = `translateX(${a.offsetLeft}px)`;
            }
        };
        new MutationObserver(move).observe(nav, {
            subtree: true,
            attributeFilter: ['aria-current']
        });
        addEventListener('resize', move);
    }

    /* Cards: staggered rise on first sight, and a light that follows the pointer */
    const seen = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, i) => {
        seen.unobserve(e.target);
        e.target.animate([{
            opacity: 0,
            transform: 'perspective(800px) translateY(36px) rotateX(-12deg)'
        }, {
            opacity: 1,
            transform: 'none'
        }], {
            duration: 1000,
            delay: i * 80,
            easing: EASE,
            fill: 'backwards'
        });
    }), {
        threshold: .1
    });
    const watch = () => $$('.project-card:not([data-seen])').forEach(c => {
        c.dataset.seen = 1;
        seen.observe(c);
    });
    $$('.projects-grid').forEach(g => new MutationObserver(watch).observe(g, {
        childList: true
    }));
    watch();
    addEventListener('pointermove', e => {
        const card = e.target.closest?.('.project-card');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', e.clientX - r.left + 'px');
        card.style.setProperty('--my', e.clientY - r.top + 'px');
    }, {
        passive: true
    });

    /* Filtering: cards glide to their new places (FLIP) */
    let before;
    const cards = () => $$('#all-projects-grid .project-card');
    document.addEventListener('input', e => {
        if (e.target.matches('.filter')) before = new Map(cards().map(c => [c, c.getBoundingClientRect()]));
    }, true);
    document.addEventListener('input', e => {
        if (!e.target.matches('.filter')) return;
        cards().forEach(c => {
            const a = before.get(c),
                b = c.getBoundingClientRect();
            if (!b.width || b.top > innerHeight || b.bottom < 0) return;
            c.animate(a.width ?
                [{
                    transform: `translate(${a.x - b.x}px,${a.y - b.y}px)`
                }, {
                    transform: 'none'
                }] :
                [{
                    opacity: 0,
                    transform: 'scale(.85)'
                }, {
                    opacity: 1,
                    transform: 'none'
                }], {
                    duration: 500,
                    easing: EASE
                });
        });
    });
})();

/* Tactile layer: press, sound, selects, validation, toasts, contact card, sim cards. */
(() => {
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const make = (tag, props) => Object.assign(document.createElement(tag), props);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const PRESSABLE = 'button, [role=option], .submit-btn, .pc-foot > a, .nav-links a, .contact-info a';
    const pop = (el, from = .94) => !calm && el.animate([{
        scale: 1
    }, {
        scale: from,
        offset: .3
    }, {
        scale: 1.012,
        offset: .72
    }, {
        scale: 1
    }], {
        duration: 520,
        easing: 'cubic-bezier(.22,1,.36,1)'
    });

    addEventListener('pointerdown', e => {
        const el = e.target.closest(PRESSABLE);
        if (el && !el.disabled) pop(el);
    }, true);
    addEventListener('keydown', e => {
        if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) {
            const el = e.target.closest?.(PRESSABLE);
            if (el) pop(el);
        }
    }, true);
    /* Toasts replace alert() */
    const toast = make('div', {
        className: 'toast'
    });
    toast.setAttribute('role', 'status');
    document.body.append(toast);
    let timer;
    window.alert = message => {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove('show'), 3500);
    };

    /* Selects: the native element stays as the source of truth, so existing listeners keep working */
    let ids = 0;
    const syncers = new Set();
    const enhance = select => {
        if (select.dataset.ui || select.multiple) return;
        select.dataset.ui = 1;
        const menu = make('div', {
            className: 'menu',
            id: 'menu' + ++ids,
            popover: 'auto',
            role: 'listbox'
        });
        const btn = make('button', {
            type: 'button',
            className: 'form-input select-btn'
        });
        const name = select.labels?.[0]?.textContent.trim() || select.closest('div')?.querySelector('label')?.textContent.trim() || 'choose';
        btn.setAttribute('aria-haspopup', 'listbox');
        btn.popoverTargetElement = menu;
        menu.setAttribute('aria-label', name);
        select.after(btn, menu);
        select.classList.add('select-native');
        select.tabIndex = -1;
        const sync = () => {
            btn.textContent = select.selectedOptions[0]?.textContent || '';
            btn.setAttribute('aria-label', `${name}: ${btn.textContent}`);
        };
        const choose = i => {
            select.selectedIndex = i;
            ['input', 'change'].forEach(type => select.dispatchEvent(new Event(type, {
                bubbles: true
            })));
            sync();
            menu.hidePopover();
            btn.focus();
        };
        menu.addEventListener('toggle', e => {
            btn.setAttribute('aria-expanded', e.newState === 'open');
            if (e.newState !== 'open') return;
            menu.replaceChildren(...[...select.options].map((o, i) => {
                const item = make('button', {
                    type: 'button',
                    role: 'option',
                    textContent: o.textContent,
                    disabled: o.disabled,
                    onclick: () => choose(i)
                });
                item.setAttribute('aria-selected', i === select.selectedIndex);
                return item;
            }));
            const r = btn.getBoundingClientRect(),
                below = innerHeight - r.bottom - 12,
                up = below < 180 && r.top > below;
            Object.assign(menu.style, {
                left: r.left + 'px',
                width: r.width + 'px',
                top: up ? 'auto' : r.bottom + 4 + 'px',
                bottom: up ? innerHeight - r.top + 4 + 'px' : 'auto',
                maxHeight: Math.min(280, up ? r.top - 12 : below) + 'px'
            });
            menu.children[select.selectedIndex]?.focus();
        });
        btn.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                menu.showPopover();
            }
        });
        menu.addEventListener('keydown', e => {
            e.stopPropagation();
            const items = [...menu.children],
                i = items.indexOf(document.activeElement);
            const next = {
                ArrowDown: i + 1,
                ArrowUp: i - 1,
                Home: 0,
                End: items.length - 1
            } [e.key];
            if (next !== undefined) {
                e.preventDefault();
                items[Math.max(0, Math.min(next, items.length - 1))].focus();
            }
            if (e.key === 'Escape') {
                e.preventDefault();
                menu.hidePopover();
                btn.focus();
            }
            if (e.key === 'Tab') menu.hidePopover();
        });
        addEventListener('scroll', e => {
            if (e.target !== menu && menu.matches(':popover-open')) menu.hidePopover();
        }, true);
        new MutationObserver(sync).observe(select, {
            childList: true,
            subtree: true
        });
        syncers.add(() => select.isConnected && sync());
        sync();
    };
    addEventListener('click', () => setTimeout(() => syncers.forEach(f => f())));

    /* Inline validation instead of the browser bubble */
    addEventListener('invalid', e => {
        e.preventDefault();
        const field = e.target;
        let note = field.parentElement.querySelector('.field-error');
        if (!note) {
            note = make('small', {
                className: 'field-error',
                id: 'err' + ++ids
            });
            field.parentElement.append(note);
        }
        note.textContent = field.validity.valueMissing ? 'fill in this field.' : field.validity.patternMismatch || field.validity.typeMismatch ? 'enter a full email, like name@domain.com.' : field.validationMessage;
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', note.id);
        pop(field.parentElement, .97);
        if (field.form.querySelector(':invalid') === field) field.focus();
    }, true);
    addEventListener('input', e => {
        if (!e.target.getAttribute?.('aria-invalid') || !e.target.validity.valid) return;
        e.target.removeAttribute('aria-invalid');
        e.target.parentElement.querySelector('.field-error')?.remove();
    });

    /* Contact: labels, pop on touch, pointer-following tilt that holds still while typing */
    const card = document.querySelector('#contact .card');
    if (card) {
        card.classList.add('tilt');
        $$('.input-wrapper', card).forEach((wrap, i) => {
            const field = wrap.querySelector('.form-input');
            field.id ||= 'contact-field' + i;
            wrap.prepend(make('label', {
                htmlFor: field.id,
                textContent: {
                    name: 'name',
                    email: 'email',
                    message: 'message'
                } [field.name]
            }));
            field.addEventListener('focus', () => pop(wrap, .98));
        });
        $$('.contact-info p', card).forEach(row => row.addEventListener('click', e => {
            pop(row, .95);
            if (!e.target.closest('a, button')) row.querySelector('a').click();
        }));
        if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
            let x = 0,
                y = 0,
                tx = 0,
                ty = 0,
                raf = 0;
            const run = () => {
                x += (tx - x) * .075;
                y += (ty - y) * .075;
                card.style.transform = `perspective(1100px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
                raf = Math.abs(tx - x) + Math.abs(ty - y) > .002 ? requestAnimationFrame(run) : 0;
            };
            const aim = (a, b) => {
                tx = a;
                ty = b;
                raf ||= requestAnimationFrame(run);
            };
            card.addEventListener('pointermove', e => {
                const r = card.parentElement.getBoundingClientRect();
                card.style.setProperty('--mx', e.clientX - r.left + 'px');
                card.style.setProperty('--my', e.clientY - r.top + 'px');
                if (!card.querySelector('.form-input:focus')) aim((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
            });
            card.addEventListener('pointerleave', () => aim(0, 0));
            card.addEventListener('focusin', e => {
                if (e.target.matches('.form-input')) aim(0, 0);
            });
        }
    }

    /* Sim cards: move the description and button out of the hover overlay (listeners travel with the node) */
    const sims = () => $$('.sim-card').forEach(sim => {
        const bubble = sim.querySelector('.glass-bubble'),
            info = sim.querySelector('.sim-info');
        if (!bubble || !info) return;
        info.append(...bubble.querySelectorAll('p, .overview-btn'));
        bubble.remove();
        sim.addEventListener('pointermove', e => {
            const r = sim.getBoundingClientRect();
            sim.style.setProperty('--mx', e.clientX - r.left + 'px');
            sim.style.setProperty('--my', e.clientY - r.top + 'px');
        });
    });
    const scan = () => {
        $$('select').forEach(enhance);
        sims();
    };
    let queued = 0;
    new MutationObserver(() => {
        queued ||= requestAnimationFrame(() => {
            queued = 0;
            scan();
        });
    }).observe(document.body, {
        childList: true,
        subtree: true
    });
    scan();
})();

/* Moving parts: scroll bar, methods ticker, decoding section titles */
(() => {
    const make = (tag, props) => Object.assign(document.createElement(tag), props);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bar = make('div', {
        className: 'progress'
    });
    document.body.append(bar);
    addEventListener('scroll', () => {
        bar.style.scale = `${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)} 1`;
    }, {
        passive: true
    });

    const hero = document.querySelector('.hero-card');
    if (!hero) return;
    const words = ['finite element analysis', 'lattice boltzmann', 'physics-informed neural networks', 'topology optimization', 'monte carlo methods', 'inverse kinematics', 'stochastic pdes', 'control systems'];
    const ticker = make('div', {
        className: 'ticker',
        innerHTML: `<div>${words.concat(words).map(w => `<span>${w}</span>`).join('')}</div>`
    });
    hero.append(ticker);

    if (calm) return;
    const seen = new IntersectionObserver(entries => entries.forEach(({
        target,
        isIntersecting
    }) => {
        if (!isIntersecting) return;
        seen.unobserve(target);
        const node = [...target.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim());
        if (!node) return;
        const final = node.textContent;
        let i = 0;
        const id = setInterval(() => {
            node.textContent = [...final].map((ch, j) => j < i || /\s/.test(ch) ? ch : 'λ∂∇Σφψωμ' [Math.random() * 9 | 0]).join('');
            if (i++ >= final.length) {
                node.textContent = final;
                clearInterval(id);
            }
        }, 40);
    }), {
        threshold: 1
    });
    document.querySelectorAll('.main-content .section-title').forEach(t => seen.observe(t));
})();


/* Each section title carries the next vibration mode of a string. Scrolling or hovering plucks it. */
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const NS = 'http://www.w3.org/2000/svg',
        live = new Set();
    let raf = 0,
        lastY = scrollY,
        t = 0;
    const set = (el, attrs) => {
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        return el;
    };
    const strings = [...document.querySelectorAll('.main-content .section-title')].map((title, i) => {
        /* size and paint are set on the element too, so a stale stylesheet can never fill it black */
        const svg = set(document.createElementNS(NS, 'svg'), {
            viewBox: '0 0 160 30',
            width: 160,
            height: 30,
            class: 'mode',
            fill: 'none',
            'stroke-width': 1.5,
            'aria-hidden': 'true'
        });
        svg.style.stroke = 'var(--accent-blue)';
        const paths = [1, .3].map(opacity => svg.appendChild(set(document.createElementNS(NS, 'path'), {
            opacity
        })));
        title.append(svg);
        return {
            title,
            paths,
            n: i % 5 + 1,
            amp: 0
        };
    });
    const draw = s => [1, -1].forEach((side, i) => {
        const a = side * (4 + s.amp * Math.cos(t * (1 + s.n * .35)));
        s.paths[i].setAttribute('d', 'M' + Array.from({
            length: 41
        }, (_, x) => `${x * 4} ${(15 + a * Math.sin(s.n * Math.PI * x / 40)).toFixed(1)}`).join('L'));
    });
    const step = () => {
        t += .22;
        let moving = false;
        strings.forEach(s => {
            if (!live.has(s.title) || s.amp < .15) return;
            s.amp *= .96;
            moving = true;
            draw(s);
        });
        raf = moving ? requestAnimationFrame(step) : 0;
    };
    const pluck = (s, a) => {
        s.amp = Math.min(10, s.amp + a);
        raf ||= requestAnimationFrame(step);
    };
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return live.delete(e.target);
        live.add(e.target);
        pluck(strings.find(s => s.title === e.target), 10);
    }));
    strings.forEach(s => {
        draw(s);
        seen.observe(s.title);
        s.title.addEventListener('pointerenter', () => pluck(s, 10));
    });
    addEventListener('scroll', () => {
        const v = Math.abs(scrollY - lastY);
        lastY = scrollY;
        strings.forEach(s => {
            if (live.has(s.title)) pluck(s, v * .03);
        });
    }, {
        passive: true
    });
})();

/* Silence: any video that plays stays muted */
['play', 'volumechange'].forEach(type => document.addEventListener(type, e => {
    if (e.target.muted === false) e.target.muted = true;
}, true));

/* Areas of interest: each description unfolds from its hidden tooltip */
document.querySelectorAll('#expertise .expertise-card').forEach((card, i) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', i === 0);
    card.dataset.n = String(i + 1).padStart(2, '0');
    const toggle = on => card.setAttribute('aria-expanded', on);
    const only = () => card.parentElement.querySelectorAll('.expertise-card').forEach(c => c.setAttribute('aria-expanded', c === card));
    card.addEventListener('click', () => card.getAttribute('aria-expanded') === 'true' ? toggle(false) : only());
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            only();
        }
    });
});

/* Secondary pages: content rises in sequence, on open and as it scrolls into view */
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const still = '.about-text, .questions-intro, .trivia-intro';
    const parts = '.overlay-content > *:not(.card), .card-content > *, .mentoring-grid > *, .workflow-step, .tool-category-card, .questions-entry, .toolbox-grid-ui > *';
    document.querySelectorAll('.page-overlay-right').forEach(page => {
        new MutationObserver(() => {
            const on = page.classList.contains('active');
            if (on === !!page.dataset.on) return;
            page.dataset.on = on ? 1 : '';
            if (!on) return;
            [...page.querySelectorAll(parts)].filter(n => n.offsetParent && !n.matches(still) && !n.querySelector(still) && !n.closest(still) && n.getBoundingClientRect().top < innerHeight).slice(0, 14).forEach((n, i) =>
                n.animate([{
                    opacity: .2,
                    translate: '0 22px'
                }, {
                    opacity: 1,
                    translate: '0 0'
                }], {
                    duration: 800,
                    delay: 60 + i * 55,
                    easing: 'cubic-bezier(.16,1,.3,1)',
                    fill: 'backwards'
                }));
        }).observe(page, {
            attributeFilter: ['class']
        });
    });
})();

/* Calculator results: a copy button in the corner of every result block */
(() => {
    const host = document.getElementById('page-toolbox');
    if (!host) return;
    const icon = '<i class="fa-regular fa-copy"></i>';
    const add = () => host.querySelectorAll('.calc-results').forEach(box => {
        if (box.querySelector(':scope > .result-copy')) return;
        const btn = Object.assign(document.createElement('button'), {
            type: 'button',
            className: 'result-copy',
            title: 'copy to clipboard',
            innerHTML: icon
        });
        btn.setAttribute('aria-label', 'copy result');
        btn.onclick = async () => {
            const value = box.innerText.trim();
            try {
                await navigator.clipboard.writeText(value);
            } catch {
                window.alert('copy was blocked. select the result and copy it.');
                return;
            }
            btn.innerHTML = '<i class="fa-solid fa-check" style="color:#23a55a"></i>';
            setTimeout(() => {
                btn.innerHTML = icon;
            }, 1500);
        };
        box.append(btn);
    });
    new MutationObserver(add).observe(host, {
        childList: true,
        subtree: true
    });
    add();
})();

/* Headshot: three mode shapes of a vibrating ring, each turning at its own speed (CSS transforms only) */
(() => {
    const holder = document.querySelector('.hero-card .avatar-container');
    if (!holder) return;
    const ring = (n, amp) => 'M' + Array.from({
        length: 121
    }, (_, i) => {
        const t = i / 120 * Math.PI * 2,
            r = 62 + amp * Math.sin(n * t);
        return `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    }).join('L') + 'Z';
    holder.insertAdjacentHTML('beforeend', `<svg class="orbit" viewBox="-80 -80 160 160" fill="none" aria-hidden="true">
    <g><path d="${ring(3, 5)}"/></g><g><path d="${ring(5, 4)}"/></g><g><path d="${ring(7, 3)}"/></g>
    <g><circle cx="73" r="3.5"/><circle cx="-73" r="2"/></g></svg>`);
})();

/* Workflow steps stack like a deck: each one needs its index */
document.querySelectorAll('#page-workflow .workflow-step').forEach((step, i) => step.style.setProperty('--i', i));
/* While a sidebar page is open, stop video playing behind it; resume on return */
(() => {
    let paused = [];
    new MutationObserver(() => {
        if (document.body.classList.contains('page-open')) {
            document.querySelectorAll('.main-content video').forEach(v => {
                if (!v.paused) {
                    v.pause();
                    paused.push(v);
                }
            });
        } else {
            paused.forEach(v => v.play().catch(() => {}));
            paused = [];
        }
    }).observe(document.body, {
        attributeFilter: ['class']
    });
})();

/* Project and sim cards: the overview opens out of its button in a burst of particles */
(() => {
    const modal = document.getElementById('overview-modal'),
        show = window.openOverviewModal;
    if (!modal || !show || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = modal.querySelector('.wiki-modal-content');
    const canvas = Object.assign(document.createElement('canvas'), {
        className: 'burst-canvas'
    });
    canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    const g = canvas.getContext('2d'),
        EASE = 'cubic-bezier(.16,1,.3,1)',
        TAU = Math.PI * 2;
    let from = null,
        parts = [],
        raf = 0,
        began = 0;

    document.addEventListener('click', e => {
        const btn = e.target.closest('.jr-link, #featured-projects-grid .overview-btn, .sim-card .overview-btn, .sim-modal-overview-btn, .lab-project-actions .overview-btn, .lab-sim-info .overview-btn');
        if (!btn) return;
        const r = btn.getBoundingClientRect();
        if (!r.width) return; /* clicked from code: keep the visible origin */
        from = {
            x: r.left + r.width / 2,
            y: r.top + r.height / 2
        };
    }, true);

    /* a point a fraction u of the way round a rectangle */
    const edge = (r, u) => {
        let d = u * 2 * (r.width + r.height);
        if (d < r.width) return [r.left + d, r.top];
        d -= r.width;
        if (d < r.height) return [r.right, r.top + d];
        d -= r.height;
        if (d < r.width) return [r.right - d, r.bottom];
        return [r.left, r.bottom - (d - r.width)];
    };

    const frame = now => {
        const t = Math.max(0, now - began);
        g.clearRect(0, 0, innerWidth, innerHeight);
        g.globalCompositeOperation = 'lighter';
        /* shockwave */
        const w = Math.min(1, t / 500);
        if (w < 1) {
            g.globalAlpha = (1 - w) ** 2;
            g.strokeStyle = parts.color;
            g.lineWidth = 3 * (1 - w) + 1;
            g.beginPath();
            g.arc(parts.x, parts.y, 12 + 220 * (1 - (1 - w) ** 3), 0, TAU);
            g.stroke();
        }
        let alive = false;
        for (const p of parts) {
            const u = (t - p.delay) / p.life;
            if (u >= 1) continue;
            alive = true;
            if (u < 0) continue;
            /* curved flight along a quadratic bezier, drawn as a short streak */
            const at = k => {
                const q = 1 - (1 - Math.max(0, k)) ** 3,
                    i = 1 - q;
                return [i * i * p.x0 + 2 * i * q * p.cx + q * q * p.x1, i * i * p.y0 + 2 * i * q * p.cy + q * q * p.y1];
            };
            const [x, y] = at(u), [px, py] = at(u - .07);
            g.globalAlpha = Math.min(1, (1 - u) * 1.8) * (.75 + .25 * Math.sin(now * .02 + p.delay));
            g.strokeStyle = g.fillStyle = p.color;
            g.lineCap = 'round';
            g.lineWidth = p.size;
            g.beginPath();
            g.moveTo(px, py);
            g.lineTo(x, y);
            g.stroke();
            g.beginPath();
            g.arc(x, y, p.size * .8, 0, TAU);
            g.fill();
        }
        g.globalAlpha = 1;
        raf = alive ? requestAnimationFrame(frame) : 0;
        if (!alive) g.clearRect(0, 0, innerWidth, innerHeight);
    };

    /* sized ahead of time: reallocating the canvas on click costs a frame */
    const size = () => {
        const ratio = Math.min(1.5, devicePixelRatio || 1);
        canvas.width = innerWidth * ratio;
        canvas.height = innerHeight * ratio;
        g.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    size();
    addEventListener('resize', size);

    const burst = ({
        x,
        y
    }) => {
        const css = getComputedStyle(document.documentElement);
        const colors = [css.getPropertyValue('--accent-blue').trim(), css.getPropertyValue('--accent').trim(), css.getPropertyValue('--accent-blue').trim(), '#fff'];
        const r = box.getBoundingClientRect(),
            total = innerWidth < 600 ? 54 : 96;
        parts = Array.from({
            length: total
        }, (_, i) => {
            const spark = i % 3 === 0; /* a third fly free, the rest settle on the card's outline */
            const a = Math.random() * TAU,
                far = 80 + Math.random() * 200;
            const [ex, ey] = spark ? [x + Math.cos(a) * far, y + Math.sin(a) * far] : edge(r, i / total);
            return {
                x0: x,
                y0: y,
                x1: ex,
                y1: ey,
                cx: (x + ex) / 2 + Math.cos(a) * 140,
                cy: (y + ey) / 2 + Math.sin(a) * 140,
                size: 1 + Math.random() * 2.2,
                delay: Math.random() * 90,
                life: 500 + Math.random() * 450,
                color: colors[i % colors.length]
            };
        });
        Object.assign(parts, {
            x,
            y,
            color: colors[0]
        });
        began = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
    };

    window.openOverviewModal = (...args) => {
        const origin = from;
        from = null;
        if (!origin) return show(...args);
        modal.classList.add('burst');
        show(...args);
        box.getAnimations().forEach(a => a.cancel());
        const r = box.getBoundingClientRect();
        /* transform and opacity only, so the compositor can run it without repainting */
        const open = box.animate([{
                transformOrigin: `${origin.x - r.left}px ${origin.y - r.top}px`,
                transform: 'scale(.55)',
                opacity: 0
            },
            {
                opacity: 1,
                offset: .35
            },
            {
                transformOrigin: `${origin.x - r.left}px ${origin.y - r.top}px`,
                transform: 'none',
                opacity: 1
            }
        ], {
            duration: 380,
            easing: EASE
        });
        open.finished.then(() => modal.classList.remove('burst'), () => {});
        burst(origin);
    };
})();

/* Lab journal: search, "sort by", chapters you can jump between, and pages that unfold */
(() => {
    const page = document.getElementById('page-journal'),
        feed = document.getElementById('journal-feed');
    const filters = document.getElementById('journal-filters');
    if (!page || !feed || !filters) return;
    const make = (tag, props) => Object.assign(document.createElement(tag), props);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const EASE = 'cubic-bezier(.22,1,.36,1)';
    const TYPES = ['experiment', 'debug', 'question', 'broke'];

    const entries = [...feed.querySelectorAll('.journal-entry')].map((el, order) => {
        const time = el.querySelector('time'),
            iso = time.getAttribute('datetime');
        const date = new Date(iso + 'T12:00');
        const say = options => date.toLocaleDateString('en-US', options).toLowerCase();
        time.replaceChildren(make('b', {
            textContent: iso.slice(8)
        }), make('span', {
            textContent: say({
                month: 'short'
            })
        }), make('small', {
            textContent: say({
                weekday: 'short'
            })
        }));
        time.title = iso;
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
        el.setAttribute('aria-expanded', 'false');
        const project = el.querySelector('.journal-note')?.textContent.replace(/^\s*related:\s*/i, '').trim() || 'other';
        return {
            el,
            order,
            iso,
            project,
            type: el.dataset.tags.trim().split(/\s+/)[0],
            month: say({
                month: 'long',
                year: 'numeric'
            }),
            short: say({
                month: 'short'
            }) + ' ' + iso.slice(2, 4),
            text: (iso + ' ' + el.textContent).toLowerCase()
        };
    });

    /* "related:" names open that project's (or simulation's) overview */
    const key = name => {
        const t = document.createElement('div');
        t.innerHTML = name;
        return t.textContent.toLowerCase().replace(/[^a-z0-9]/g, '');
    };
    /* journal spellings that differ from the titles in projects.json */
    const ALIASES = {
        adaptivemeshmontecarloengine: 'adaptivemontecarloengine',
        aicybersecurityresearchlaboratory: 'aicybersecuritylab',
        aimachinefailureinvestigator: 'aimachinefailureanalyst',
        climateinfrastructureresiliencesimulator: 'climateinfrastructuresim'
    };
    const openRelated = name => {
        const sim = name.match(/\(ds(\d+)\)/i);
        if (sim) return document.querySelector(`#all-sims-grid source[src$="/ds${sim[1]}.mp4"]`)?.closest('.sim-card').querySelector('.overview-btn').click();
        const wanted = ALIASES[key(name)] || key(name);
        const p = (window.__projectsData || []).find(x => key(x.title) === wanted);
        if (p) window.openOverviewModal(p.title, p.description, p.why, p.learned, p.challenges);
    };
    entries.forEach(({
        el,
        project
    }) => {
        const note = el.querySelector('.journal-note');
        if (!note) return;
        const link = make('button', {
            type: 'button',
            className: 'jr-link',
            textContent: project,
            title: 'open the overview'
        });
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', () => openRelated(project));
        note.replaceChildren('related: ', link);
    });

    /* toolbar */
    const bar = make('div', {
        className: 'jr-bar'
    });
    const search = make('input', {
        type: 'search',
        className: 'filter jr-search',
        placeholder: 'search the journal',
        ariaLabel: 'search the journal'
    });
    const sortWrap = make('div', {
        className: 'jr-sort'
    });
    const sort = make('select', {
        id: 'journal-sort',
        className: 'form-input'
    });
    [
        ['newest', 'date: newest'],
        ['oldest', 'date: oldest'],
        ['type', 'type'],
        ['project', 'project']
    ].forEach(([value, label]) => sort.add(new Option(label, value)));
    sortWrap.append(make('label', {
        htmlFor: 'journal-sort',
        textContent: 'sort by'
    }), sort);
    const openAll = make('button', {
        type: 'button',
        className: 'jr-all',
        textContent: 'expand all'
    });
    const jump = make('div', {
        className: 'jr-jump'
    });
    const count = make('p', {
        className: 'jr-count'
    });
    count.setAttribute('role', 'status');
    const top = make('div', {
        className: 'jr-row'
    });
    top.append(search, sortWrap, openAll);
    bar.append(top, filters, jump);
    /* contribution chart: one square per day, built from whatever entries are in the HTML */
    const chart = make('div', {
            className: 'jr-heat'
        }),
        years = make('div', {
            className: 'jr-years'
        });
    const total = make('span', {}),
        scroller = make('div', {
            className: 'jr-heat-scroll'
        }),
        head = make('div', {
            className: 'jr-heat-head'
        });
    head.append(total, years);
    chart.append(head, scroller);
    const yearList = [...new Set(entries.map(e => e.iso.slice(0, 4)))].sort().reverse();
    let year = yearList[0];
    const phone = matchMedia('(max-width: 700px)');
    phone.addEventListener('change', () => paint());
    const visit = entry => {
        toggle(entry.el, true);
        page.scrollBy({
            top: entry.el.getBoundingClientRect().top - stuck() - 50,
            behavior: calm ? 'auto' : 'smooth'
        });
        entry.el.focus({
            preventScroll: true
        });
    };
    const paint = () => {
        const days = new Map();
        entries.filter(e => e.iso.startsWith(year) && !e.el.matches('.journal-hidden, .jr-miss'))
            .forEach(e => days.set(e.iso, [...(days.get(e.iso) || []), e]));
        let sum = 0;
        /* phones get two half-year blocks, so nothing has to scroll sideways */
        const span = phone.matches ? 6 : 12;
        const shown = [year, span, ...[...days].map(([d, l]) => d + l.length + l[0].order)].join();
        if (scroller.dataset.shown === shown) return; /* nothing changed: skip the rebuild */
        scroller.dataset.shown = shown;
        const grids = (phone.matches ? [0, 6] : [0]).map(from => {
            const grid = make('div', {
                className: 'jr-heat-grid'
            });
            const first = new Date(+year, from, 1, 12),
                lead = first.getDay();
            for (let d = new Date(first), i = 0; d.getFullYear() === +year && d.getMonth() < from + span; d.setDate(d.getDate() + 1), i++) {
                const iso = `${year}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                const list = days.get(iso) || [],
                    n = list.length,
                    column = Math.floor((i + lead) / 7) + 1;
                if (d.getDate() === 1) {
                    const month = make('small', {
                        textContent: d.toLocaleDateString('en-US', {
                            month: 'short'
                        }).toLowerCase()
                    });
                    month.style.gridArea = `1 / ${column}`;
                    grid.append(month);
                }
                const label = `${iso}: ${n} ${n === 1 ? 'entry' : 'entries'}`;
                const cell = make(n ? 'button' : 'i', {
                    className: 'jr-day',
                    title: label
                });
                cell.dataset.level = Math.min(n, 4);
                cell.style.gridArea = `${d.getDay() + 2} / ${column}`;
                if (n) {
                    sum += n;
                    cell.type = 'button';
                    cell.setAttribute('aria-label', label);
                    cell.addEventListener('click', () => visit(list[0]));
                }
                grid.append(cell);
            }
            return grid;
        });
        total.textContent = `${sum} ${sum === 1 ? 'entry' : 'entries'} in ${year}`;
        scroller.replaceChildren(...grids);
    };
    if (yearList.length > 1) years.append(...yearList.map(y => {
        const b = make('button', {
            type: 'button',
            textContent: y
        });
        b.setAttribute('aria-pressed', y === year);
        b.addEventListener('click', () => {
            year = y;
            [...years.children].forEach(c => c.setAttribute('aria-pressed', c === b));
            paint();
        });
        return b;
    }));
    feed.before(chart, bar, count);
    filters.querySelectorAll('.journal-filter').forEach(b => {
        const n = b.dataset.filter === 'all' ? entries.length : entries.filter(e => e.el.dataset.tags.split(/\s+/).includes(b.dataset.filter)).length;
        b.append(make('em', {
            textContent: n
        }));
    });

    /* each page fades up the first time it is scrolled to */
    const seen = new IntersectionObserver(list => list.filter(x => x.isIntersecting).forEach((x, i) => {
        seen.unobserve(x.target);
        if (!calm) x.target.animate([{
            opacity: 0,
            translate: '0 26px'
        }, {
            opacity: 1,
            translate: '0 0'
        }], {
            duration: 550,
            delay: Math.min(i, 6) * 45,
            easing: EASE,
            fill: 'backwards'
        });
    }), {
        root: page,
        rootMargin: '0px 0px -20px 0px'
    });

    let groups = [];
    /* where the toolbar's bottom edge sits once it is stuck */
    const stuck = () => (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight;
    const mark = () => {
        const limit = stuck() + 60;
        let current = 0;
        groups.forEach((g, i) => {
            if (!g.section.hidden && g.section.getBoundingClientRect().top <= limit) current = i;
        });
        groups.forEach((g, i) => g.chip.toggleAttribute('aria-current', i === current));
        const chip = groups[current]?.chip;
        if (chip) jump.scrollTo({
            left: chip.offsetLeft - jump.clientWidth / 2 + chip.offsetWidth / 2,
            behavior: 'smooth'
        });
    };

    /* search plus the type buttons (script.js toggles .journal-hidden) */
    const refresh = () => {
        const q = search.value.trim().toLowerCase();
        entries.forEach(e => e.el.classList.toggle('jr-miss', !e.text.includes(q)));
        let total = 0;
        groups.forEach(g => {
            const n = g.items.filter(e => !e.el.matches('.journal-hidden, .jr-miss')).length;
            total += n;
            g.section.hidden = g.chip.hidden = !n;
            g.tally.textContent = n + (n === 1 ? ' entry' : ' entries');
        });
        count.textContent = total ? `${total} of ${entries.length} entries` : 'no entries match. try a shorter search or another type.';
        paint();
        mark();
    };

    const build = () => {
        const mode = sort.value,
            byDate = mode === 'newest' || mode === 'oldest';
        const newest = (a, b) => b.iso.localeCompare(a.iso) || a.order - b.order;
        const sorted = [...entries].sort(mode === 'oldest' ? (a, b) => newest(b, a) :
            mode === 'type' ? (a, b) => TYPES.indexOf(a.type) - TYPES.indexOf(b.type) || newest(a, b) :
            mode === 'project' ? (a, b) => a.project.localeCompare(b.project) || newest(a, b) :
            newest);
        const map = new Map();
        sorted.forEach(e => {
            const key = byDate ? e.month : e[mode];
            if (!map.has(key)) map.set(key, []);
            map.get(key).push(e);
        });
        feed.replaceChildren();
        jump.replaceChildren();
        groups = [...map].map(([name, items]) => {
            const section = make('section', {
                    className: 'jr-group'
                }),
                head = make('div', {
                    className: 'jr-head'
                });
            const tally = make('span', {});
            head.append(make('h4', {
                textContent: name
            }), tally);
            section.append(head, ...items.map(e => e.el));
            feed.append(section);
            const chip = make('button', {
                type: 'button',
                textContent: byDate ? items[0].short : name,
                onclick: () => {
                    const offset = section.getBoundingClientRect().top - stuck();
                    page.scrollBy({
                        top: offset,
                        behavior: calm ? 'auto' : 'smooth'
                    });
                }
            });
            jump.append(chip);
            return {
                section,
                chip,
                tally,
                items
            };
        });
        refresh();
    };

    /* unfold one page, gliding from the old height to the new */
    const toggle = (el, open = !el.classList.contains('jr-open')) => {
        const from = el.offsetHeight;
        el.classList.toggle('jr-open', open);
        el.setAttribute('aria-expanded', open);
        if (!calm) el.animate([{
            height: from + 'px'
        }, {
            height: el.offsetHeight + 'px'
        }], {
            duration: 380,
            easing: EASE
        });
    };
    feed.addEventListener('click', e => {
        const el = e.target.closest('.journal-entry');
        if (el && !e.target.closest('.jr-link') && !String(getSelection())) toggle(el);
    });
    feed.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.journal-entry')) {
            e.preventDefault();
            toggle(e.target);
        }
    });
    openAll.addEventListener('click', () => {
        const open = openAll.textContent === 'expand all';
        entries.forEach(({
            el
        }) => {
            el.classList.toggle('jr-open', open);
            el.setAttribute('aria-expanded', open);
        });
        openAll.textContent = open ? 'collapse all' : 'expand all';
    });

    search.addEventListener('input', refresh);
    filters.addEventListener('click', () => refresh());
    sort.addEventListener('change', () => {
        build();
        page.scrollTo({
            top: 0
        });
        if (!calm) feed.animate([{
            opacity: 0,
            translate: '0 18px'
        }, {
            opacity: 1,
            translate: '0 0'
        }], {
            duration: 420,
            easing: EASE
        });
    });
    let queued = 0;
    page.addEventListener('scroll', () => {
        queued ||= requestAnimationFrame(() => {
            queued = 0;
            mark();
        });
    }, {
        passive: true
    });
    /* phones: search and sort scroll away, only the type and chapter rows stay stuck */
    new ResizeObserver(() => {
        page.style.setProperty('--jr-bar', bar.offsetHeight + 'px');
        page.style.setProperty('--jr-hide', matchMedia('(max-width: 768px)').matches ? Math.max(0, filters.offsetTop - 8) + 'px' : '0px');
    }).observe(bar);

    build();
    entries.forEach(e => seen.observe(e.el));

    /* build log: every project overview shows its own journal trail, drawn from the entries */
    const overview = document.getElementById('overview-modal'),
        plainShow = window.openOverviewModal;
    const body = overview?.querySelector('.overview-body');
    if (!body || !plainShow) return;
    const log = make('div', {
        className: 'bl'
    });
    body.append(log);
    const goTo = entry => {
        overview.classList.add('hidden');
        search.value = '';
        filters.querySelector('[data-filter="all"]').click();
        const waiting = !page.classList.contains('active');
        if (waiting) window.openRightPage?.('journal');
        setTimeout(() => visit(entry), waiting ? 320 : 0);
    };
    const row = entry => {
        const b = make('button', {
            type: 'button',
            className: 'bl-row'
        });
        b.dataset.type = entry.type;
        b.append(make('time', {
            textContent: entry.iso
        }), make('span', {
            textContent: entry.el.querySelector('h4')?.textContent || entry.type
        }));
        b.addEventListener('click', () => goTo(entry));
        return b;
    };
    const draw = title => {
        const name = key(title);
        const mine = entries.filter(e => (ALIASES[key(e.project)] || key(e.project)) === name).sort((a, b) => a.iso.localeCompare(b.iso));
        log.hidden = !mine.length;
        if (!mine.length) return;
        const t0 = Date.parse(mine[0].iso),
            range = Date.parse(mine.at(-1).iso) - t0 || 1;
        const points = mine.map((e, i) => [8 + (Date.parse(e.iso) - t0) / range * 384, 72 - (i + 1) / mine.length * 62, e.type]);
        const line = 'M8 72' + points.map(([x, y]) => ` H${x.toFixed(1)} V${y.toFixed(1)}`).join('');
        const plot = make('div', {
            className: 'bl-plot'
        });
        plot.innerHTML = `<svg viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="bl-contour"><stop style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-blue)"/></linearGradient></defs>
      <path class="bl-area" d="${line} V72 Z"/><path class="bl-line" d="${line}"/>
      ${points.map(([x, y, type]) => `<path class="bl-dot" data-type="${type}" d="M${x.toFixed(1)} ${y.toFixed(1)}h.01"/>`).join('')}</svg>`;
        const newest = [...mine].reverse(),
            list = make('div', {});
        list.append(...newest.slice(0, 4).map(row));
        const head = make('h4', {
            textContent: 'build log'
        });
        const sub = make('p', {
            className: 'bl-sub',
            textContent: `${mine.length} journal ${mine.length === 1 ? 'entry' : 'entries'}, ${mine[0].iso} to ${mine.at(-1).iso}`
        });
        log.replaceChildren(head, sub, plot, list);
        if (newest.length > 4) {
            const more = make('button', {
                type: 'button',
                className: 'bl-more',
                textContent: `show all ${newest.length}`
            });
            more.addEventListener('click', () => {
                list.append(...newest.slice(4).map(row));
                more.remove();
            });
            log.append(more);
        }
        if (!calm) plot.animate([{
            clipPath: 'inset(-8px 100% -8px -8px)'
        }, {
            clipPath: 'inset(-8px -8px -8px -8px)'
        }], {
            duration: phone.matches ? 450 : 700,
            easing: EASE,
            fill: 'backwards'
        });
    };
    window.openOverviewModal = (title, ...rest) => {
        plainShow(title, ...rest);
        draw(title);
        body.scrollTop = 0;
    };
})();

/* Shareable links: #journal opens a page, #project-energy-pde opens that project's overview */
(() => {
    const modal = document.getElementById('overview-modal'),
        show = window.openOverviewModal;
    const header = modal?.querySelector('.overview-header');
    if (!header || !show) return;
    const slug = title => {
        const t = document.createElement('div');
        t.innerHTML = title;
        return 'project-' + t.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    };
    const setHash = hash => history.replaceState(history.state, '', hash ? '#' + hash : location.pathname + location.search);
    const activePage = () => document.querySelector('.page-overlay-right.active')?.id.replace(/^page-/, '') || '';

    const copy = Object.assign(document.createElement('button'), {
        type: 'button',
        className: 'share-link',
        textContent: 'copy link',
        hidden: true
    });
    header.append(copy);
    copy.addEventListener('click', () => {
        navigator.clipboard?.writeText(location.href).then(
            () => {
                copy.textContent = 'link copied';
            },
            () => {
                copy.textContent = 'copy it from the address bar';
            });
    });

    window.openOverviewModal = (title, ...rest) => {
        show(title, ...rest);
        const isProject = (window.__projectsData || []).some(p => p.title === title);
        copy.hidden = !isProject;
        copy.textContent = 'copy link';
        setHash(isProject ? slug(title) : activePage());
    };

    const route = () => {
        const hash = location.hash.slice(1);
        if (hash.startsWith('project-')) {
            const p = (window.__projectsData || []).find(x => slug(x.title) === hash);
            if (p) window.openOverviewModal(p.title, p.description, p.why, p.learned, p.challenges);
        } else if (hash && document.getElementById('page-' + hash)) window.openRightPage?.(hash);
    };

    addEventListener('load', () => {
        let tries = 0;
        const start = () => {
            /* projects.json arrives after the page does */
            if (location.hash.startsWith('#project-') && !window.__projectsData && tries++ < 50) return setTimeout(start, 100);
            route();
            addEventListener('hashchange', route);
            const pages = new MutationObserver(() => {
                if (modal.classList.contains('hidden')) setHash(activePage());
            });
            document.querySelectorAll('.page-overlay-right').forEach(p => pages.observe(p, {
                attributeFilter: ['class']
            }));
            let wasOpen = !modal.classList.contains('hidden');
            new MutationObserver(() => {
                const open = !modal.classList.contains('hidden');
                if (wasOpen && !open) setHash(activePage());
                wasOpen = open;
            }).observe(modal, {
                attributeFilter: ['class']
            });
        };
        start();
    });
})();
