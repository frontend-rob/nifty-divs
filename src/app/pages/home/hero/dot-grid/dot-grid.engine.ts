export type DotGridShape = 'circle' | 'square';

export interface DotGridSettings {
    dotSize: number;
    gap: number;
    baseColor: string;
    activeColor: string;
    proximity: number;
    strength: number;
    bounce: number;
    tension: number;
    returnDuration: number;
    shockRadius: number;
    shockStrength: number;
    swell: number;
    stretch: number;
    glow: number;
    shape: DotGridShape;
    fade: number;
    opacity: number;
    intro: boolean;
    mouseInteraction: boolean;
    clickShock: boolean;
    paused: boolean;
    dpr?: number;
}

export const DEFAULT_DOT_GRID_SETTINGS: DotGridSettings = {
    shape: 'circle',
    baseColor: '#d4d4d8',
    activeColor: '#18181b',
    dotSize: 5,
    gap: 18,
    proximity: 200,
    strength: 0.5,
    bounce: 0.3,
    tension: 0.4,
    returnDuration: 1.4,
    shockRadius: 400,
    shockStrength: 3,
    clickShock: true,
    swell: 0.4,
    stretch: 0.2,
    glow: 0.5,
    fade: 0,
    opacity: 0.3,
    intro: true,
    mouseInteraction: true,
    paused: false,
};

interface Shock {
    x: number;
    y: number;
    start: number;
}

interface PointerState {
    x: number;
    y: number;
    vx: number;
    vy: number;
    time: number;
    inside: boolean;
    presence: number;
}

interface GridState {
    count: number;
    cols: number;
    rows: number;
    cell: number;
    centerX: number;
    centerY: number;
    reach: number;
}

const VERTEX_SHADER = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec2 aState;

uniform vec2 uResolution;
uniform float uSize;
uniform float uSwell;
uniform float uStretch;
uniform float uGlow;

out vec2 vLocal;
out vec2 vPoint;
out float vLength;
out float vRadius;
out float vEnergy;

void main() {
    float energy = aState.x;
    float radius = 0.5 * uSize * aState.y * (1.0 + uSwell * energy);
    float speed = length(aMotion.zw);
    float angle = speed > 0.001 ? atan(aMotion.w, aMotion.z) : 0.0;

    float axis = floor(angle / 1.5707963 + 0.5) * 1.5707963;
    angle = axis + (angle - axis) * smoothstep(8.0, 70.0, speed);

    vec2 dir = vec2(cos(angle), sin(angle));
    float halfLength = min(uSize * 2.0, speed * uStretch * 0.02);
    float pad = radius * (1.0 + uGlow * energy * 2.5) + 2.0;

    vec2 local = aCorner * vec2(halfLength + pad, pad);
    vec2 point = aMotion.xy + dir * local.x
        + vec2(-dir.y, dir.x) * local.y;

    vLocal = local;
    vPoint = point;
    vLength = halfLength;
    vRadius = radius;
    vEnergy = energy;

    vec2 clip = point / uResolution * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vLocal;
in vec2 vPoint;
in float vLength;
in float vRadius;
in float vEnergy;

uniform vec2 uResolution;
uniform vec3 uBase;
uniform vec3 uActive;
uniform float uGlow;
uniform float uOpacity;
uniform float uFade;
uniform int uShape;

out vec4 outColor;

float smootherstep01(float t) {
    t = clamp(t, 0.0, 1.0);
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
    float d;

    if (uShape == 1) {
        float corner = vRadius * 0.3;
        vec2 q = abs(vLocal) - vec2(vLength + vRadius, vRadius) + corner;
        d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
    } else {
        d = length(vec2(max(abs(vLocal.x) - vLength, 0.0), vLocal.y)) - vRadius;
    }

    float aa = max(fwidth(d), 0.0001);
    float body = clamp(0.5 - d / aa, 0.0, 1.0);
    float halo = uGlow * vEnergy * 0.5
        * exp(-max(d, 0.0) / max(vRadius * 1.3, 0.6));

    float alpha = body + (1.0 - body) * halo;
    vec3 color = mix(uBase, uActive, clamp(vEnergy * 1.2, 0.0, 1.0));

    float fade = 1.0;

    if (uFade > 0.0) {
        vec2 edge = min(vPoint, uResolution - vPoint)
            / (uFade * 0.4 * min(uResolution.x, uResolution.y));

        fade = smootherstep01(edge.x) * smootherstep01(edge.y);
    }

    alpha *= uOpacity * fade;
    outColor = vec4(color * alpha, alpha);
}
`;

function resolveCssColor(color: string): string {
    const element = document.createElement('span');

    element.style.color = color;
    element.style.position = 'absolute';
    element.style.visibility = 'hidden';

    document.body.appendChild(element);

    const resolvedColor = getComputedStyle(element).color;

    element.remove();

    return resolvedColor;
}

function toRgb(color: string): [number, number, number] {
    const resolved = resolveCssColor(color);
    const match = resolved.match(/[\d.]+/g);

    if (!match || match.length < 3) {
        return [1, 1, 1];
    }

    return [
        Number(match[0]) / 255,
        Number(match[1]) / 255,
        Number(match[2]) / 255,
    ];
}

const smootherstep = (value: number): number => {
    const t = Math.min(1, Math.max(0, value));
    return t * t * t * (t * (t * 6 - 15) + 10);
};

const compileShader = (
    gl: WebGL2RenderingContext,
    type: number,
    source: string,
): WebGLShader => {
    const shader = gl.createShader(type);

    if (!shader) {
        throw new Error('WebGL shader konnte nicht erstellt werden.');
    }

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(`Shader compilation failed: ${message}`);
    }

    return shader;
};

export class DotGridEngine {
    private readonly gl: WebGL2RenderingContext;
    private readonly program: WebGLProgram;
    private readonly vao: WebGLVertexArrayObject;
    private readonly cornerBuffer: WebGLBuffer;
    private readonly instanceBuffer: WebGLBuffer;
    private readonly uniforms: Map<string, WebGLUniformLocation>;

    private settings: DotGridSettings;

    private readonly pointer: PointerState = {
        x: 0, y: 0, vx: 0, vy: 0,
        time: 0, inside: false, presence: 0,
    };

    private readonly grid: GridState = {
        count: 0, cols: 1, rows: 1, cell: 1,
        centerX: 0, centerY: 0, reach: 1,
    };

    private readonly shocks: Shock[] = [];

    private rest = new Float32Array(0);
    private offset = new Float32Array(0);
    private velocity = new Float32Array(0);
    private force = new Float32Array(0);
    private next = new Float32Array(0);
    private wave = new Float32Array(0);
    private energy = new Float32Array(0);
    private instances = new Float32Array(0);

    private width = 0;
    private height = 0;
    private ratio = 1;

    private raf = 0;
    private last = 0;
    private visible = true;
    private destroyed = false;

    private introStart: number | null;
    private readonly reducedMotion: boolean;

    private readonly resizeObserver: ResizeObserver;
    private readonly intersectionObserver: IntersectionObserver;

    constructor(
        private readonly canvas: HTMLCanvasElement,
        settings: DotGridSettings,
    ) {
        this.settings = { ...settings };

        this.reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        this.introStart = settings.intro && !this.reducedMotion ? -1 : null;

        const gl = canvas.getContext('webgl2', {
            alpha: true,
            premultipliedAlpha: true,
            antialias: false,
        });

        if (!gl) {
            throw new Error('WebGL2 wird von diesem Browser nicht unterstützt.');
        }

        this.gl = gl;

        const program = gl.createProgram();

        if (!program) {
            throw new Error('WebGL program konnte nicht erstellt werden.');
        }

        this.program = program;

        const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.linkProgram(program);

        gl.deleteShader(vertex);
        gl.deleteShader(fragment);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            const message = gl.getProgramInfoLog(program);
            throw new Error(`WebGL program linking failed: ${message}`);
        }

        this.uniforms = new Map();

        for (const name of [
            'uResolution', 'uSize', 'uSwell', 'uStretch', 'uGlow',
            'uBase', 'uActive', 'uOpacity', 'uFade', 'uShape',
        ]) {
            const location = gl.getUniformLocation(program, name);

            if (location) {
                this.uniforms.set(name, location);
            }
        }

        const vao = gl.createVertexArray();
        const cornerBuffer = gl.createBuffer();
        const instanceBuffer = gl.createBuffer();

        if (!vao || !cornerBuffer || !instanceBuffer) {
            throw new Error('WebGL buffers konnten nicht erstellt werden.');
        }

        this.vao = vao;
        this.cornerBuffer = cornerBuffer;
        this.instanceBuffer = instanceBuffer;

        this.setupBuffers();

        this.resizeObserver = new ResizeObserver(() => {
            this.resize();
            this.wake();
        });

        this.intersectionObserver = new IntersectionObserver(([entry]) => {
            this.visible = entry.isIntersecting;

            if (this.visible) {
                this.wake();
            } else {
                this.stop();
            }
        });

        this.resizeObserver.observe(canvas);
        this.intersectionObserver.observe(canvas);

        window.addEventListener('pointermove', this.onPointerMove, { passive: true });
        window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
        window.addEventListener('pointerout', this.onPointerOut);
        window.addEventListener('blur', this.onPointerLeave);

        document.addEventListener('visibilitychange', this.onVisibilityChange);

        this.resize();
        this.wake();
    }

    updateSettings(settings: DotGridSettings): void {
        const rebuild = settings.dotSize !== this.settings.dotSize
            || settings.gap !== this.settings.gap;

        const wasPaused = this.settings.paused;
        this.settings = { ...settings };

        if (rebuild) {
            this.rebuild();
        }

        if (settings.paused) {
            this.stop();
            this.render(performance.now());
            return;
        }

        if (wasPaused || !settings.paused) {
            this.render(performance.now());
            this.wake();
        }
    }

    destroy(): void {
        if (this.destroyed) {
            return;
        }

        this.destroyed = true;
        this.stop();

        this.resizeObserver.disconnect();
        this.intersectionObserver.disconnect();

        window.removeEventListener('pointermove', this.onPointerMove);
        window.removeEventListener('pointerdown', this.onPointerDown);
        window.removeEventListener('pointerout', this.onPointerOut);
        window.removeEventListener('blur', this.onPointerLeave);

        document.removeEventListener('visibilitychange', this.onVisibilityChange);

        this.gl.deleteBuffer(this.cornerBuffer);
        this.gl.deleteBuffer(this.instanceBuffer);
        this.gl.deleteVertexArray(this.vao);
        this.gl.deleteProgram(this.program);
    }

    private setupBuffers(): void {
        const gl = this.gl;

        gl.bindVertexArray(this.vao);

        gl.bindBuffer(gl.ARRAY_BUFFER, this.cornerBuffer);
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW,
        );

        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, this.instanceBuffer);

        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 0);
        gl.vertexAttribDivisor(1, 1);

        gl.enableVertexAttribArray(2);
        gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
        gl.vertexAttribDivisor(2, 1);

        gl.bindVertexArray(null);
    }

    private resize = (): void => {
        const rect = this.canvas.getBoundingClientRect();

        this.width = Math.max(1, Math.round(rect.width));
        this.height = Math.max(1, Math.round(rect.height));

        this.ratio = Math.min(
            this.settings.dpr ?? window.devicePixelRatio ?? 1,
            2,
        );

        this.canvas.width = Math.round(this.width * this.ratio);
        this.canvas.height = Math.round(this.height * this.ratio);

        this.rebuild();
        this.render(performance.now());
    };

    private rebuild(): void {
        const { dotSize, gap } = this.settings;
        const cell = Math.max(2, dotSize + gap);

        const cols = Math.max(1, Math.floor((this.width + gap) / cell));
        const rows = Math.max(1, Math.floor((this.height + gap) / cell));

        const startX = (this.width - (cols * cell - gap)) / 2 + dotSize / 2;
        const startY = (this.height - (rows * cell - gap)) / 2 + dotSize / 2;

        const count = cols * rows;

        this.rest = new Float32Array(count * 2);
        this.offset = new Float32Array(count * 2);
        this.velocity = new Float32Array(count * 2);
        this.force = new Float32Array(count * 2);
        this.next = new Float32Array(count * 2);
        this.wave = new Float32Array(count * 4);
        this.energy = new Float32Array(count);
        this.instances = new Float32Array(count * 6);

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const index = (row * cols + col) * 2;

                this.rest[index] = startX + col * cell;
                this.rest[index + 1] = startY + row * cell;
            }
        }

        Object.assign(this.grid, {
            count,
            cols,
            rows,
            cell,
            centerX: this.width / 2,
            centerY: this.height / 2,
            reach: Math.hypot(this.width, this.height) / 2,
        });

        this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceBuffer);
        this.gl.bufferData(
            this.gl.ARRAY_BUFFER,
            this.instances.byteLength,
            this.gl.DYNAMIC_DRAW,
        );
    }

    private wake(): void {
        if (this.raf || this.settings.paused || !this.visible || this.destroyed) {
            return;
        }

        this.last = performance.now();
        this.raf = requestAnimationFrame(this.frame);
    }

    private stop(): void {
        if (this.raf) {
            cancelAnimationFrame(this.raf);
            this.raf = 0;
        }
    }

    private frame = (now: number): void => {
        this.raf = 0;

        if (this.settings.paused || !this.visible || this.destroyed) {
            return;
        }

        if (this.introStart !== null && this.introStart < 0) {
            this.introStart = now;
        }

        const dt = Math.min(0.05, (now - this.last) / 1000 || 0);
        this.last = now;

        this.step(dt, now);
        this.render(now);

        if (!this.settled(now)) {
            this.raf = requestAnimationFrame(this.frame);
        }
    };

    private step(dt: number, now: number): void {
        const s = this.settings;
        const motion = this.reducedMotion ? 0 : 1;

        const zeta = 1 - 0.85 * Math.min(1, Math.max(0, s.bounce));
        const omega = 4 / (zeta * Math.max(0.2, s.returnDuration));
        const stiffness = omega * omega;
        const damping = 2 * zeta * omega;

        const radius = Math.max(1, s.proximity);
        const speed = Math.hypot(this.pointer.vx, this.pointer.vy);

        const drive = s.mouseInteraction && this.pointer.inside
            ? 6500 * Math.tanh(speed / 900) * s.strength * motion
            : 0;

        const dirX = speed > 0.001 ? this.pointer.vx / speed : 0;
        const dirY = speed > 0.001 ? this.pointer.vy / speed : 0;

        const width = this.grid.cell * 1.4;
        const travel = 650;

        const active = this.shocks.map(shock => {
            const front = ((now - shock.start) / 1000) * travel;
            const power = smootherstep(1 - front / Math.max(1, s.shockRadius));

            return {
                ...shock,
                front,
                amplitude: power * s.shockStrength * this.grid.cell * 0.24 * motion,
            };
        });

        const coupling = (Math.max(0, s.tension) * 900) ** 2
            / (this.grid.cell * this.grid.cell);

        const viscosity = Math.sqrt(coupling) * 0.06;
        const limit = Math.sqrt(stiffness + 8 * coupling) + damping + 8 * viscosity;

        const steps = Math.min(
            24,
            Math.max(1, Math.ceil(dt / Math.min(1 / 120, 1.2 / limit))),
        );

        const h = dt / steps;

        for (let i = 0; i < this.grid.count; i++) {
            const index = i * 2;
            const rx = this.rest[index];
            const ry = this.rest[index + 1];

            let ax = 0;
            let ay = 0;

            if (drive > 0) {
                const ex = rx + this.offset[index] - this.pointer.x;
                const ey = ry + this.offset[index + 1] - this.pointer.y;
                const distance = Math.hypot(ex, ey);

                if (distance < radius) {
                    const weight = smootherstep(1 - distance / radius) * drive;
                    const nx = distance > 0.001 ? ex / distance : 0;
                    const ny = distance > 0.001 ? ey / distance : 0;

                    ax += weight * (dirX + nx * 0.6);
                    ay += weight * (dirY + ny * 0.6);
                }
            }

            let wx = 0;
            let wy = 0;
            let wvx = 0;
            let wvy = 0;

            for (const shock of active) {
                if (shock.amplitude <= 0) {
                    continue;
                }

                const ex = rx - shock.x;
                const ey = ry - shock.y;
                const distance = Math.hypot(ex, ey);
                const u = (distance - shock.front) / width;

                if (Math.abs(u) < 3 && distance > 0.001) {
                    const nx = ex / distance;
                    const ny = ey / distance;
                    const profile = Math.exp(-u * u);
                    const push = shock.amplitude * profile;
                    const rate = (shock.amplitude * 2 * u * profile / width) * travel;

                    wx += nx * push;
                    wy += ny * push;
                    wvx += nx * rate;
                    wvy += ny * rate;

                    ax += nx * push * stiffness * 0.35;
                    ay += ny * push * stiffness * 0.35;
                }
            }

            this.force[index] = ax;
            this.force[index + 1] = ay;

            const target = i * 4;
            this.wave[target] = wx;
            this.wave[target + 1] = wy;
            this.wave[target + 2] = wvx;
            this.wave[target + 3] = wvy;
        }

        const { cols, rows } = this.grid;
        const stride = cols * 2;

        for (let n = 0; n < steps; n++) {
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const index = (row * cols + col) * 2;

                    let ax = this.force[index]
                        - stiffness * this.offset[index]
                        - damping * this.velocity[index];

                    let ay = this.force[index + 1]
                        - stiffness * this.offset[index + 1]
                        - damping * this.velocity[index + 1];

                    if (coupling > 0) {
                        let lx = -4 * this.offset[index];
                        let ly = -4 * this.offset[index + 1];
                        let mx = -4 * this.velocity[index];
                        let my = -4 * this.velocity[index + 1];

                        if (col > 0) {
                            lx += this.offset[index - 2];
                            ly += this.offset[index - 1];
                            mx += this.velocity[index - 2];
                            my += this.velocity[index - 1];
                        }

                        if (col < cols - 1) {
                            lx += this.offset[index + 2];
                            ly += this.offset[index + 3];
                            mx += this.velocity[index + 2];
                            my += this.velocity[index + 3];
                        }

                        if (row > 0) {
                            lx += this.offset[index - stride];
                            ly += this.offset[index - stride + 1];
                            mx += this.velocity[index - stride];
                            my += this.velocity[index - stride + 1];
                        }

                        if (row < rows - 1) {
                            lx += this.offset[index + stride];
                            ly += this.offset[index + stride + 1];
                            mx += this.velocity[index + stride];
                            my += this.velocity[index + stride + 1];
                        }

                        ax += coupling * lx + viscosity * mx;
                        ay += coupling * ly + viscosity * my;
                    }

                    this.next[index] = this.velocity[index] + ax * h;
                    this.next[index + 1] = this.velocity[index + 1] + ay * h;
                }
            }

            for (let i = 0; i < this.offset.length; i++) {
                this.velocity[i] = this.next[i];
                this.offset[i] += this.velocity[i] * h;
            }
        }

        for (let i = 0; i < this.grid.count; i++) {
            const index = i * 2;
            const target = i * 4;

            this.energy[i] = Math.min(
                1,
                Math.hypot(
                    this.velocity[index] + this.wave[target + 2],
                    this.velocity[index + 1] + this.wave[target + 3],
                ) / 380 * 0.85
                + Math.hypot(
                    this.offset[index] + this.wave[target],
                    this.offset[index + 1] + this.wave[target + 1],
                ) / (this.grid.cell * 2.2) * 0.35,
            );
        }

        for (let i = this.shocks.length - 1; i >= 0; i--) {
            if (active[i].front > s.shockRadius + width * 3) {
                this.shocks.splice(i, 1);
            }
        }

        const decay = 1 - Math.exp(-dt / 0.08);
        this.pointer.vx -= this.pointer.vx * decay;
        this.pointer.vy -= this.pointer.vy * decay;

        const presenceTarget = s.mouseInteraction && this.pointer.inside ? 1 : 0;

        this.pointer.presence += (
            presenceTarget - this.pointer.presence
        ) * (1 - Math.exp(-dt / 0.2));
    }

    private render(now: number): void {
        const gl = this.gl;
        const s = this.settings;
        const radius = Math.max(1, s.proximity);

        const introAge = this.introStart === null
            ? Infinity
            : this.introStart < 0 ? 0 : (now - this.introStart) / 1000;

        const introFront = introAge * this.grid.reach * 1.25;
        const introBand = this.grid.cell * 4;

        for (let i = 0; i < this.grid.count; i++) {
            const index = i * 2;
            const source = i * 4;

            const x = this.rest[index] + this.offset[index] + this.wave[source];
            const y = this.rest[index + 1] + this.offset[index + 1] + this.wave[source + 1];

            let glowing = this.energy[i];

            if (this.pointer.presence > 0.001) {
                const distance = Math.hypot(
                    x - this.pointer.x,
                    y - this.pointer.y,
                );

                if (distance < radius) {
                    glowing = Math.max(
                        glowing,
                        smootherstep(1 - distance / radius)
                        * 0.4 * this.pointer.presence,
                    );
                }
            }

            let scale = 1;

            if (this.introStart !== null) {
                const distance = Math.hypot(
                    this.rest[index] - this.grid.centerX,
                    this.rest[index + 1] - this.grid.centerY,
                );

                const appear = Math.min(
                    1,
                    Math.max(0, (introFront - distance) / introBand),
                );

                scale = appear >= 1 ? 1 : Math.max(0, 1.9 + (appear - 1)
                    * (appear - 1) * (2.9 * (appear - 1) + 1.9));

                glowing = Math.max(glowing, Math.sin(appear * Math.PI) * 0.6);
            }

            const target = i * 6;

            this.instances[target] = x;
            this.instances[target + 1] = y;
            this.instances[target + 2] = this.velocity[index] + this.wave[source + 2];
            this.instances[target + 3] = this.velocity[index + 1] + this.wave[source + 3];
            this.instances[target + 4] = glowing;
            this.instances[target + 5] = scale;
        }

        const base = toRgb(s.baseColor);
        const accent = toRgb(s.activeColor);

        gl.viewport(0, 0, this.canvas.width, this.canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        gl.useProgram(this.program);

        this.setUniform2f('uResolution', this.width, this.height);
        this.setUniform1f('uSize', Math.max(0.5, s.dotSize));
        this.setUniform1f('uSwell', this.reducedMotion ? 0 : Math.max(0, s.swell));
        this.setUniform1f('uStretch', this.reducedMotion ? 0 : Math.max(0, s.stretch));
        this.setUniform1f('uGlow', Math.max(0, s.glow));
        this.setUniform3f('uBase', ...base);
        this.setUniform3f('uActive', ...accent);
        this.setUniform1f('uOpacity', Math.min(1, Math.max(0, s.opacity)));
        this.setUniform1f('uFade', Math.min(1, Math.max(0, s.fade)));
        this.setUniform1i('uShape', s.shape === 'square' ? 1 : 0);

        gl.bindVertexArray(this.vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.instanceBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.instances);

        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.grid.count);
        gl.bindVertexArray(null);
    }

    private settled(now: number): boolean {
        if (this.shocks.length) {
            return false;
        }

        if (this.introStart !== null) {
            if (this.introStart < 0 || (now - this.introStart) / 1000 < 1.6) {
                return false;
            }

            this.introStart = null;
        }

        if (Math.abs(this.pointer.vx) + Math.abs(this.pointer.vy) > 1) {
            return false;
        }

        const presenceTarget = this.settings.mouseInteraction && this.pointer.inside ? 1 : 0;

        if (Math.abs(presenceTarget - this.pointer.presence) > 0.002) {
            return false;
        }

        for (let i = 0; i < this.offset.length; i++) {
            if (Math.abs(this.offset[i]) > 0.02 || Math.abs(this.velocity[i]) > 0.5) {
                return false;
            }
        }

        return true;
    }

    private locate(event: PointerEvent): [number, number] {
        const rect = this.canvas.getBoundingClientRect();

        return [
            event.clientX - rect.left,
            event.clientY - rect.top,
        ];
    }

    private onPointerMove = (event: PointerEvent): void => {
        if (!this.settings.mouseInteraction) {
            return;
        }

        const [x, y] = this.locate(event);
        const inside = x >= 0 && y >= 0 && x <= this.width && y <= this.height;
        const time = event.timeStamp || performance.now();

        if (inside && this.pointer.inside && this.pointer.time) {
            const elapsed = Math.max(4, time - this.pointer.time) / 1000;
            const vx = (x - this.pointer.x) / elapsed;
            const vy = (y - this.pointer.y) / elapsed;

            this.pointer.vx += (vx - this.pointer.vx) * 0.6;
            this.pointer.vy += (vy - this.pointer.vy) * 0.6;
        } else {
            this.pointer.vx = 0;
            this.pointer.vy = 0;
        }

        this.pointer.x = x;
        this.pointer.y = y;
        this.pointer.time = time;

        if (inside !== this.pointer.inside || inside) {
            this.pointer.inside = inside;
            this.wake();
        }
    };

    private onPointerDown = (event: PointerEvent): void => {
        if (!this.settings.clickShock || this.reducedMotion) {
            return;
        }

        const [x, y] = this.locate(event);

        if (x < 0 || y < 0 || x > this.width || y > this.height) {
            return;
        }

        this.shocks.push({ x, y, start: performance.now() });

        if (this.shocks.length > 6) {
            this.shocks.shift();
        }

        this.wake();
    };

    private onPointerLeave = (): void => {
        this.pointer.inside = false;
        this.pointer.time = 0;
        this.wake();
    };

    private onPointerOut = (event: PointerEvent): void => {
        if (!event.relatedTarget) {
            this.onPointerLeave();
        }
    };

    private onVisibilityChange = (): void => {
        if (document.hidden) {
            this.stop();
        } else {
            this.wake();
        }
    };

    private setUniform1f(name: string, value: number): void {
        const location = this.uniforms.get(name);

        if (location) {
            this.gl.uniform1f(location, value);
        }
    }

    private setUniform1i(name: string, value: number): void {
        const location = this.uniforms.get(name);

        if (location) {
            this.gl.uniform1i(location, value);
        }
    }

    private setUniform2f(name: string, x: number, y: number): void {
        const location = this.uniforms.get(name);

        if (location) {
            this.gl.uniform2f(location, x, y);
        }
    }

    private setUniform3f(
        name: string,
        x: number,
        y: number,
        z: number,
    ): void {
        const location = this.uniforms.get(name);

        if (location) {
            this.gl.uniform3f(location, x, y, z);
        }
    }
}
