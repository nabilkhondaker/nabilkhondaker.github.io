/* Liquid number-particle loader: the name ripples in from the left, glides slowly through the centre, then speeds out right. */
(() => {
    const screen = document.getElementById('loading');
    if (!screen) return;
    let done = false;
    const root = document.documentElement;
    root.classList.add('loader-on');
    screen.addEventListener('wheel', e => e.preventDefault(), {
        passive: false
    });

    /* custom page scrollbar; touch screens keep their native fading one */
    let revealScrollbar = () => {};
    if (matchMedia('(pointer: fine)').matches) {
        root.classList.add('own-bar');
        const rail = document.createElement('div'),
            thumb = document.createElement('div');
        rail.className = 'page-bar';
        thumb.className = 'page-thumb';
        rail.setAttribute('aria-hidden', 'true');
        rail.appendChild(thumb);
        let height = 0,
            top = 0,
            grab = null;
        const update = () => {
            const view = innerHeight,
                total = root.scrollHeight;
            rail.hidden = total <= view + 1;
            height = Math.max(48, view * view / total);
            top = total > view ? scrollY / (total - view) * (view - height) : 0;
            thumb.style.height = `${height}px`;
            thumb.style.transform = `translateY(${top}px)`;
        };
        const jump = y => scrollTo({
            top: (y - grab) / (innerHeight - height) * (root.scrollHeight - innerHeight),
            behavior: 'instant'
        });
        rail.addEventListener('pointerdown', e => {
            e.preventDefault();
            grab = e.target === thumb ? e.clientY - top : height / 2;
            rail.setPointerCapture(e.pointerId);
            jump(e.clientY);
        });
        rail.addEventListener('pointermove', e => {
            if (grab !== null) jump(e.clientY);
        });
        rail.addEventListener('lostpointercapture', () => {
            grab = null;
        });

        revealScrollbar = () => {
            document.body.appendChild(rail);
            addEventListener('scroll', update, {
                passive: true
            });
            addEventListener('resize', update);
            new ResizeObserver(update).observe(document.body);
            update();
            rail.classList.add('shown');
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            /* a bead of light that springs open into the thumb */
            const frames = Array.from({
                length: 61
            }, (_, i) => {
                const t = i / 60;
                const spring = i === 60 ? 1 : 1 - Math.exp(-6.5 * t) * Math.cos(11 * t);
                const cut = Math.max(0, (1 - spring) * 46);
                return {
                    clipPath: `inset(${cut}% 0 ${cut}% 0 round 99px)`,
                    scale: `${1 + (1 - spring) * 1.2} ${1 + Math.max(0, spring - 1) * .5}`,
                    filter: `brightness(${1 + 1.6 * (1 - t) ** 3})`,
                    opacity: Math.min(1, t * 8)
                };
            });
            thumb.animate(frames, {
                duration: 1100,
                easing: 'linear'
            });
        };
    }

    const finish = () => {
        if (done) return;
        done = true;
        root.classList.remove('loader-on');
        setTimeout(revealScrollbar, 350); // as the loader finishes fading
        screen.classList.add('done');
        setTimeout(() => screen.remove(), 450);
    };
    const whenReady = fn => document.readyState === 'loading' ?
        addEventListener('DOMContentLoaded', fn, {
            once: true
        }) : fn();

    /* plays on every page load; only reduced motion skips it */
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        whenReady(finish);
        return;
    }

    /* ---- feel: tweak these ---- */
    const DURATION = 2200; // ms for the whole pass (lower = faster)
    const GLIDE = 0.12; // centre speed (lower = slower in the middle)
    const WOBBLE = 1; // liquid strength

    const canvas = screen.querySelector('canvas');
    const gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: false
    });
    if (!gl) {
        whenReady(finish);
        return;
    }
    screen.addEventListener('pointerdown', finish);

    /* fetch the font right away; never wait more than 1.2s for it */
    const FONT = 'Jura';
    const fontReady = new Promise(resolve => {
        const link = Object.assign(document.createElement('link'), {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Jura:wght@700&display=swap'
        });
        link.onload = () => document.fonts.load(`700 100px ${FONT}`).then(resolve, resolve);
        link.onerror = resolve;
        document.head.appendChild(link);
        setTimeout(resolve, 1200);
    });

    const start = () => {
        if (done) return;
        const W = screen.clientWidth,
            H = screen.clientHeight;
        const ratio = Math.min(2, devicePixelRatio || 1);
        canvas.width = W * ratio;
        canvas.height = H * ratio;

        /* draw the name offscreen and sample it: one digit particle per grid cell */
        const lines = ['nabil', 'khondaker'];
        const art = document.createElement('canvas'),
            a = art.getContext('2d', {
                willReadFrequently: true
            });
        const font = s => `700 ${s}px ${FONT}, system-ui, sans-serif`;
        let size = Math.min(184, Math.floor(H * 0.3)),
            textW;
        do {
            size -= 4;
            a.font = font(size);
            textW = Math.max(...lines.map(l => a.measureText(l).width));
        } while (textW > W * (W < 600 ? 0.88 : 0.7) && size > 20);
        const boxW = Math.ceil(textW + size),
            boxH = Math.ceil(size * (lines.length * 1.05 + 1));
        art.width = boxW;
        art.height = boxH;
        a.font = font(size);
        a.textAlign = 'center';
        a.textBaseline = 'middle';
        lines.forEach((l, i) => a.fillText(l, boxW / 2, boxH / 2 + (i - (lines.length - 1) / 2) * size * 1.02));
        const data = a.getImageData(0, 0, boxW, boxH).data;
        const gap = Math.max(2.7, size / 30),
            dots = [];
        for (let y = gap / 2; y < boxH; y += gap)
            for (let x = gap / 2; x < boxW; x += gap)
                if (data[((y | 0) * boxW + (x | 0)) * 4 + 3] > 128)
                    dots.push(x - boxW / 2, y - boxH / 2, Math.random(), Math.random());

        /* sprite strip holding the digits 0-9 */
        const atlas = document.createElement('canvas'),
            t = atlas.getContext('2d');
        atlas.width = 1024; // power of two, so it can be mipmapped
        atlas.height = 64;
        t.font = `600 60px ${FONT}, system-ui, sans-serif`;
        t.textAlign = 'center';
        t.textBaseline = 'middle';
        t.fillStyle = '#fff';
        for (let i = 0; i < 10; i++) t.fillText(i, i * 64 + 32, 35);

        /* theme accent colour as RGB */
        a.fillStyle = '#e8e8e8';
        a.fillStyle = getComputedStyle(document.body).getPropertyValue('--accent-blue').trim() || '#e8e8e8';
        a.clearRect(0, 0, 1, 1);
        a.fillRect(0, 0, 1, 1);
        const [r, g, bl] = a.getImageData(0, 0, 1, 1).data;

        const vertex = `
      attribute vec2 home, seed;
      uniform vec2 view;
      uniform float ratio, s, time, dist, size, textW, point, glide, wobble;
      varying float digit, light, alpha;

      float path(float v){ return dist * (glide * v + (1. - glide) * v * v * v * v * v); }

      void main(){
        /* the front leads and each particle lags a little, so it pours like liquid */
        float v = s + home.x / textW * .07 - seed.x * .035;
        float fast = min(1., s * s * s * s);
        vec2 q = home;

        /* travelling waves through the whole word */
        float amp = size * wobble * (.035 + .075 * fast);
        float k = 6.2832 / (size * 2.4);
        q.y += amp * (sin(home.x * k - time * 5.5) + .45 * sin(home.x * k * 2.1 + home.y * k * 1.3 + time * 4.));
        q.x += amp * (.55 * sin(home.y * k * 1.8 + time * 4.5) + .3 * sin(home.x * k * 1.4 - time * 4.));

        /* loose spray at speed, tight letters in the centre */
        float angle = seed.y * 6.2832 + time * 2.;
        q += vec2(cos(angle), sin(angle)) * size * (.02 * seed.x + .4 * seed.x * seed.x * fast);

        vec2 p = view * .5 + q + vec2(path(v), 0.);
        gl_Position = vec4(p.x / view.x * 2. - 1., 1. - p.y / view.y * 2., 0., 1.);

        light = pow(.5 + .5 * sin(home.x * k * .9 + home.y * k * 1.6 - time * 4.5), 6.);
        gl_PointSize = point * ratio * (.85 + .3 * seed.y + .25 * light);
        digit = mod(seed.y * 97. + time * (1. + 2. * seed.x), 10.);
        alpha = .8 + .2 * seed.x;
      }`;

        const fragment = `
      precision mediump float;
      uniform sampler2D tex;
      uniform vec3 colour, shine;
      varying float digit, light, alpha;

      void main(){
        /* cross-fade from one digit to the next instead of snapping */
        float d = floor(digit);
        float x = gl_PointCoord.x, y = gl_PointCoord.y;
        float from = texture2D(tex, vec2((d + x) / 16., y)).a;
        float to = texture2D(tex, vec2((mod(d + 1., 10.) + x) / 16., y)).a;
        float a = mix(from, to, smoothstep(.6, 1., fract(digit))) * alpha;
        gl_FragColor = vec4(mix(colour, shine, light * .85) * a, a);
      }`;

        const program = gl.createProgram();
        for (const [type, source] of [
                [gl.VERTEX_SHADER, vertex],
                [gl.FRAGMENT_SHADER, fragment]
            ]) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        }
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            finish();
            return;
        }
        gl.useProgram(program);

        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dots), gl.STATIC_DRAW);
        [
            ['home', 0],
            ['seed', 8]
        ].forEach(([name, offset]) => {
            const loc = gl.getAttribLocation(program, name);
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 16, offset);
        });

        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        const at = name => gl.getUniformLocation(program, name);
        gl.uniform2f(at('view'), W, H);
        gl.uniform3f(at('colour'), r / 255, g / 255, bl / 255);
        /* a near-white theme (noir) gets a black shine, since a white one would not show */
        const shine = Math.min(r, g, bl) > 225 ? 0 : 1;
        gl.uniform3f(at('shine'), shine, shine, shine);
        gl.uniform1f(at('ratio'), ratio);
        gl.uniform1f(at('size'), size);
        gl.uniform1f(at('textW'), textW);
        gl.uniform1f(at('point'), gap * 1.7);
        gl.uniform1f(at('dist'), (W + textW) / 2 + size);
        gl.uniform1f(at('glide'), GLIDE);
        gl.uniform1f(at('wobble'), WOBBLE);
        const uS = at('s'),
            uTime = at('time');

        let clock = -0.04,
            last = 0,
            time = 0;
        const frame = now => {
            if (done) return;
            /* cap the step so a busy moment never makes the text jump */
            const dt = last ? Math.min(now - last, 34) : 0;
            last = now;
            clock += dt / DURATION;
            time += dt / 1000;
            gl.uniform1f(uS, clock * 2 - 1);
            gl.uniform1f(uTime, time);
            gl.drawArrays(gl.POINTS, 0, dots.length / 4);
            if (clock < 1.06) requestAnimationFrame(frame);
            else finish();
        };
        requestAnimationFrame(frame);
    };

    /* start after the page's own setup has run, so it can't stutter the animation */
    /* wait for a quiet moment so other scripts don't compete with the first frames */
    const idle = window.requestIdleCallback || (fn => setTimeout(fn, 200));
    whenReady(() => fontReady.then(() => idle(() => requestAnimationFrame(start), {
        timeout: 600
    })));
    setTimeout(finish, 8000); // safety net
})();
