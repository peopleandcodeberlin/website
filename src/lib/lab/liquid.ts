/**
 * Liquid metal surfaces.
 *
 * One shared WebGL2 context renders every instance into its own 2D canvas, so a page can hold
 * many liquid buttons/cards without hitting the browser's WebGL context limit.
 *
 * Each surface is a rounded-rect "cushion" height field (like the pillow render), shaded as
 * chrome reflecting a procedural daylight studio, with thin-film iridescence. Pointer input drives
 * springs (hover bulge, press dent, squash & stretch) and click ripples, so the surface wobbles.
 */

export type LiquidOptions = {
	/** corner radius in css px, or 'pill' */
	radius: number | 'pill';
	/** width of the rounded edge in css px (also the cushion height) */
	bevel: number;
	/** 0..1 extra doming of the top surface */
	dome: number;
	/** 0..1 thin-film iridescence */
	film: number;
	/** metal tint, linear-ish rgb 0..1 */
	tint: [number, number, number];
	/** subtle idle flow so it always looks liquid */
	idle: number;
	/** squash & stretch strength on press (0 disables) */
	squash: number;
	/** follow the cursor a little */
	magnetic: number;
	/** reflections slide with the cursor */
	parallax: number;
};

export const defaults: LiquidOptions = {
	radius: 'pill',
	bevel: 0,
	dome: 0.35,
	film: 0.55,
	tint: [0.93, 0.93, 0.96],
	idle: 1,
	squash: 1,
	magnetic: 0,
	parallax: 1
};

const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes, uSize, uMouse, uEnv;
uniform float uRadius, uBevel, uDome, uHover, uPress, uTime, uFilm, uScale, uIdle;
uniform vec3 uTint;
uniform vec4 uRip[4];

float sdRR(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }

float heightAt(vec2 p){
  float d = sdRR(p, uSize, uRadius);
  float e = clamp(-d / uBevel, 0.0, 1.0);
  float prof = sqrt(max(0.0, 1.0 - (1.0 - e) * (1.0 - e)));
  float H = uBevel;
  vec2 q = p / uSize;
  float h = prof * H + uDome * H * (1.0 - 0.6 * dot(q, q)) * prof;
  // the liquid follows the cursor and dents when pressed
  vec2 dm = p - uMouse;
  float sig = uBevel * 1.7;
  float g = exp(-dot(dm, dm) / (2.0 * sig * sig));
  h += (0.35 * uHover - 0.9 * uPress) * H * g * e;
  // click ripples
  for (int i = 0; i < 4; i++) {
    vec4 R = uRip[i];
    if (R.w <= 0.0) continue;
    float dist = length(p - R.xy);
    float front = R.z * 240.0 * uScale;
    float env = exp(-R.z * 2.2) * exp(-pow((dist - front) / (80.0 * uScale), 2.0));
    h += R.w * 0.5 * H * sin(dist / (8.0 * uScale) - R.z * 18.0) * env * e;
  }
  // idle flow
  h += uIdle * 0.07 * H * sin(p.x / (26.0 * uScale) + uTime * 1.3) * sin(p.y / (19.0 * uScale) - uTime * 1.1) * e;
  return h;
}

vec3 envMap(vec3 r){
  float y = r.y;
  float az = atan(r.x, r.z);
  vec3 wall = vec3(0.93, 0.935, 0.95);
  vec3 col = mix(wall, vec3(1.04), smoothstep(0.05, 0.7, y));
  col = mix(col, vec3(0.34, 0.35, 0.4), smoothstep(-0.12, -0.7, y));
  col *= 1.0 - 0.45 * exp(-pow((y + 0.3) * 6.0, 2.0));
  col += 0.8 * smoothstep(0.6, 0.82, y) * smoothstep(1.2, 0.5, abs(az));
  vec3 lilac = vec3(0.79, 0.70, 1.0), cyan = vec3(0.64, 0.93, 0.96), blush = vec3(1.0, 0.78, 0.87);
  float band = smoothstep(-0.3, 0.1, y) * smoothstep(0.8, 0.35, y);
  col = mix(col, lilac * 1.05, 0.8 * band * smoothstep(0.5, 0.15, abs(az - 1.2)));
  col = mix(col, cyan, 0.7 * band * smoothstep(0.5, 0.15, abs(az + 1.25)));
  col = mix(col, blush, 0.6 * smoothstep(0.55, 0.2, abs(abs(az) - 2.5)) * smoothstep(-0.3, 0.3, y));
  col *= 1.0 - 0.55 * smoothstep(0.14, 0.03, abs(az - 0.55)) * smoothstep(-0.4, 0.2, y) * smoothstep(0.7, 0.35, y);
  return col;
}

void main(){
  vec2 p = gl_FragCoord.xy - uRes * 0.5;
  float d = sdRR(p, uSize, uRadius);
  float a = clamp(0.5 - d, 0.0, 1.0);

  float off = uBevel * 0.6 + 3.0 * uScale;
  float ds = max(sdRR(p + vec2(0.0, off), uSize * vec2(0.97, 0.92), uRadius), 0.0);
  float sh = 0.26 * exp(-ds / (uBevel * 0.45 + 3.0 * uScale)) * smoothstep(34.0 * uScale, 0.0, ds) * (1.0 - 0.6 * uPress);
  vec4 shadow = vec4(vec3(0.07, 0.08, 0.1) * sh, sh);
  if (a <= 0.0) { o = shadow; return; }

  float e = uScale;
  float hx = heightAt(p + vec2(e, 0.0)) - heightAt(p - vec2(e, 0.0));
  float hy = heightAt(p + vec2(0.0, e)) - heightAt(p - vec2(0.0, e));
  vec3 n = normalize(vec3(-hx / (2.0 * e), -hy / (2.0 * e), 1.0));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  r = normalize(r + vec3(uEnv * 0.35, 0.0));

  float cosT = clamp(n.z, 0.0, 1.0);
  vec3 F0 = uTint * 0.95;
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - cosT, 5.0);
  vec3 col = envMap(r) * F;

  float th = 1.3 + 2.4 * (1.0 - cosT) + 0.002 * (p.x - p.y) / uScale;
  vec3 film = 0.5 + 0.5 * cos(6.2831 * (th * vec3(1.0, 1.17, 1.36) + vec3(0.0, 0.22, 0.48)));
  col *= mix(vec3(1.0), 0.74 + 0.52 * film, uFilm * (0.3 + 0.7 * (1.0 - cosT)));
  col = col / (1.0 + 0.1 * col);

  o = vec4(col * a, a) + shadow * (1.0 - a);
}`;

type Ripple = { x: number; y: number; t0: number; amp: number };

let gl: WebGL2RenderingContext | null = null;
let glCanvas: HTMLCanvasElement | null = null;
let U: Record<string, WebGLUniformLocation | null> = {};
let raf = 0;
let last = 0;
const live = new Set<LiquidSurface>();
const reduced = () =>
	typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function setup(): boolean {
	if (gl) return true;
	glCanvas = document.createElement('canvas');
	glCanvas.width = glCanvas.height = 2;
	const ctx = glCanvas.getContext('webgl2', {
		alpha: true,
		premultipliedAlpha: true,
		antialias: false,
		preserveDrawingBuffer: true
	});
	if (!ctx) return false;
	gl = ctx;
	const sh = (type: number, src: string) => {
		const s = ctx.createShader(type)!;
		ctx.shaderSource(s, src);
		ctx.compileShader(s);
		if (!ctx.getShaderParameter(s, ctx.COMPILE_STATUS)) throw new Error(ctx.getShaderInfoLog(s) ?? 'shader');
		return s;
	};
	const prog = ctx.createProgram()!;
	ctx.attachShader(prog, sh(ctx.VERTEX_SHADER, VERT));
	ctx.attachShader(prog, sh(ctx.FRAGMENT_SHADER, FRAG));
	ctx.linkProgram(prog);
	ctx.useProgram(prog);
	const buf = ctx.createBuffer();
	ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
	ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ctx.STATIC_DRAW);
	const loc = ctx.getAttribLocation(prog, 'aPos');
	ctx.enableVertexAttribArray(loc);
	ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
	for (const n of [
		'uRes', 'uSize', 'uMouse', 'uEnv', 'uRadius', 'uBevel', 'uDome', 'uHover', 'uPress',
		'uTime', 'uFilm', 'uScale', 'uIdle', 'uTint', 'uRip'
	])
		U[n] = ctx.getUniformLocation(prog, n);
	return true;
}

function loop(now: number) {
	raf = requestAnimationFrame(loop);
	const t = now / 1000;
	const dt = Math.min(0.05, last ? t - last : 0.016);
	last = t;
	for (const s of live) s.tick(dt, t);
}

export class LiquidSurface {
	opts: LiquidOptions;
	private host: HTMLElement;
	private canvas: HTMLCanvasElement;
	private ctx: CanvasRenderingContext2D;
	private margin: number;
	private w = 0;
	private h = 0;
	private dpr = 1;
	private visible = false;
	private dirty = true;
	private hover = 0;
	private hoverV = 0;
	private hoverT = 0;
	private press = 0;
	private pressV = 0;
	private pressT = 0;
	private mx = 0;
	private my = 0;
	private tmx = 0;
	private tmy = 0;
	private ripples: Ripple[] = [];
	private now = 0;
	private cleanup: (() => void)[] = [];

	constructor(host: HTMLElement, canvas: HTMLCanvasElement, opts: Partial<LiquidOptions>, margin = 40) {
		this.host = host;
		this.canvas = canvas;
		this.ctx = canvas.getContext('2d')!;
		this.opts = { ...defaults, ...opts };
		this.margin = margin;
		if (!setup()) {
			host.classList.add('liquid-fallback');
			return;
		}
		if (reduced()) this.opts.idle = 0;

		const on = <K extends keyof HTMLElementEventMap>(k: K, f: (e: HTMLElementEventMap[K]) => void) => {
			host.addEventListener(k, f as EventListener);
			this.cleanup.push(() => host.removeEventListener(k, f as EventListener));
		};
		const local = (e: PointerEvent) => {
			const r = host.getBoundingClientRect();
			return [e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)] as const;
		};
		on('pointerenter', (e) => {
			this.hoverT = 1;
			[this.tmx, this.tmy] = local(e);
			this.mx = this.tmx;
			this.my = this.tmy;
		});
		on('pointermove', (e) => {
			[this.tmx, this.tmy] = local(e);
		});
		on('pointerleave', () => {
			this.hoverT = 0;
			this.pressT = 0;
		});
		on('pointerdown', (e) => {
			this.pressT = 1;
			const [x, y] = local(e);
			this.ripple(x, y, 1);
		});
		on('pointerup', () => {
			this.pressT = 0;
			this.pressV -= 4;
		});
		on('keydown', (e) => {
			if (e.key === 'Enter' || e.key === ' ') {
				this.ripple(0, 0, 1);
				this.pressV += 9;
			}
		});

		const ro = new ResizeObserver(() => this.measure());
		ro.observe(host);
		const io = new IntersectionObserver(([en]) => {
			this.visible = en.isIntersecting;
			if (this.visible) this.dirty = true;
		});
		io.observe(host);
		this.cleanup.push(() => ro.disconnect(), () => io.disconnect());
		this.measure();
		live.add(this);
		if (!raf) raf = requestAnimationFrame(loop);
	}

	/** Programmatic poke (e.g. for demos). x/y in css px from the centre, y up. */
	ripple(x: number, y: number, amp = 1) {
		this.ripples.push({ x, y, t0: this.now, amp });
		if (this.ripples.length > 4) this.ripples.shift();
		this.dirty = true;
	}

	set(opts: Partial<LiquidOptions>) {
		Object.assign(this.opts, opts);
		this.measure();
	}

	private measure() {
		this.w = this.host.clientWidth;
		this.h = this.host.clientHeight;
		this.dpr = Math.min(window.devicePixelRatio || 1, 2);
		const W = Math.round((this.w + this.margin * 2) * this.dpr);
		const H = Math.round((this.h + this.margin * 2) * this.dpr);
		if (this.canvas.width !== W || this.canvas.height !== H) {
			this.canvas.width = W;
			this.canvas.height = H;
		}
		this.dirty = true;
	}

	tick(dt: number, t: number) {
		this.now = t;
		if (!this.visible || !this.w) return;
		// springs: hover is smooth, press is underdamped so it wobbles
		const k1 = 90, c1 = 16, k2 = 420, c2 = 11;
		this.hoverV += (k1 * (this.hoverT - this.hover) - c1 * this.hoverV) * dt;
		this.hover += this.hoverV * dt;
		this.pressV += (k2 * (this.pressT - this.press) - c2 * this.pressV) * dt;
		this.press += this.pressV * dt;
		const f = Math.min(1, dt * 10);
		this.mx += (this.tmx - this.mx) * f;
		this.my += (this.tmy - this.my) * f;
		this.ripples = this.ripples.filter((r) => t - r.t0 < 2.5);

		const moving =
			Math.abs(this.hoverV) > 1e-3 ||
			Math.abs(this.pressV) > 1e-3 ||
			Math.abs(this.press - this.pressT) > 1e-3 ||
			Math.abs(this.tmx - this.mx) > 0.05 ||
			Math.abs(this.tmy - this.my) > 0.05 ||
			this.ripples.length > 0;
		if (!(this.dirty || moving || this.opts.idle > 0)) return;
		this.dirty = false;

		const o = this.opts;
		const sx = 1 + this.press * 0.035 * o.squash;
		const sy = 1 - this.press * 0.055 * o.squash;
		const mg = o.magnetic * this.hover;
		this.host.style.transform = `translate(${this.mx * 0.12 * mg}px, ${-this.my * 0.18 * mg}px) scale(${sx}, ${sy})`;
		this.draw(t);
	}

	private draw(t: number) {
		if (!gl || !glCanvas) return;
		const W = this.canvas.width, H = this.canvas.height, d = this.dpr, o = this.opts;
		if (glCanvas.width < W || glCanvas.height < H) {
			glCanvas.width = Math.max(glCanvas.width, W);
			glCanvas.height = Math.max(glCanvas.height, H);
		}
		const halfW = (this.w / 2) * d, halfH = (this.h / 2) * d;
		const radius = o.radius === 'pill' ? Math.min(halfW, halfH) : Math.min(o.radius * d, halfW, halfH);
		const bevel = (o.bevel || Math.min(this.w, this.h) * 0.38) * d;

		gl.viewport(0, 0, W, H);
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.uniform2f(U.uRes, W, H);
		gl.uniform2f(U.uSize, halfW, halfH);
		gl.uniform2f(U.uMouse, this.mx * d, this.my * d);
		gl.uniform2f(
			U.uEnv,
			(this.mx / Math.max(1, this.w)) * o.parallax * this.hover,
			(this.my / Math.max(1, this.h)) * o.parallax * this.hover
		);
		gl.uniform1f(U.uRadius, radius);
		gl.uniform1f(U.uBevel, Math.min(bevel, Math.min(halfW, halfH) * 0.98));
		gl.uniform1f(U.uDome, o.dome);
		gl.uniform1f(U.uHover, this.hover);
		gl.uniform1f(U.uPress, this.press);
		gl.uniform1f(U.uTime, t);
		gl.uniform1f(U.uFilm, o.film);
		gl.uniform1f(U.uScale, d);
		gl.uniform1f(U.uIdle, o.idle);
		gl.uniform3f(U.uTint, ...o.tint);
		const rip = new Float32Array(16);
		this.ripples.forEach((r, i) => rip.set([r.x * d, r.y * d, t - r.t0, r.amp], i * 4));
		gl.uniform4fv(U.uRip, rip);
		gl.drawArrays(gl.TRIANGLES, 0, 3);

		this.ctx.clearRect(0, 0, W, H);
		this.ctx.drawImage(glCanvas, 0, glCanvas.height - H, W, H, 0, 0, W, H);
	}

	destroy() {
		this.cleanup.forEach((f) => f());
		live.delete(this);
		if (live.size === 0 && raf) {
			cancelAnimationFrame(raf);
			raf = 0;
			last = 0;
		}
	}
}
