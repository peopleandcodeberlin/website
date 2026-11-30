<script lang="ts">
	/**
	 * Live oil-on-pearl field (same shader family as the rendered artwork).
	 * The pointer pushes the oil around; it settles back slowly.
	 */
	let { speed = 0.05, scale = 1.25, children }: { speed?: number; scale?: number; children?: import('svelte').Snippet } =
		$props();

	let canvas = $state<HTMLCanvasElement>();
	let wrap = $state<HTMLElement>();

	const FRAG = `precision highp float;
uniform vec2 uRes; uniform float uTime, uScale; uniform vec3 uMouse;
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy; i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw); vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3))); p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*snoise(p); p*=2.03; a*=0.5; } return s; }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5*uRes)/uRes.y;
  vec2 m = (uMouse.xy - 0.5*uRes)/uRes.y;
  vec2 dm = uv - m; float infl = uMouse.z*exp(-dot(dm,dm)*14.0);
  vec2 p = uv*uScale + dm*infl*-0.9 + 3.7;
  float t = uTime;
  vec2 q = vec2(fbm(vec3(p, t)), fbm(vec3(p + vec2(5.2,1.3), t)));
  vec2 r = vec2(fbm(vec3(p + 1.4*q + vec2(1.7,9.2), t*1.2)), fbm(vec3(p + 1.4*q + vec2(8.3,2.8), t*1.2)));
  float h = fbm(vec3(p + 1.4*r, t*0.7));
  float th = 0.35 + h*2.4 + infl*0.6;
  vec3 film = 0.5 + 0.5*cos(6.28318*(th*vec3(1.0,1.17,1.36) + vec3(0.0,0.22,0.48)));
  float l = dot(film, vec3(0.299,0.587,0.114));
  film = mix(vec3(l), film, 0.7);
  film = mix(film, vec3(1.0), 0.6);
  float v = r.y*0.9 + 0.5;
  float mask = smoothstep(0.55, 0.73, v);
  vec3 base = vec3(0.925,0.933,0.945)*(0.95 + 0.07*h);
  vec3 col = mix(base, film, mask);
  float rim = 1.0 - smoothstep(0.0, 0.012, abs(v - 0.57));
  col = mix(col, col*0.72, 0.5*rim);
  vec2 g = floor(gl_FragCoord.xy / max(1.0, uRes.y/600.0));
  col += step(0.991, hash(g)) * (0.35 + 0.4*hash(g*1.7));
  col += (hash(gl_FragCoord.xy + fract(uTime)*91.0) - 0.5)*0.03;
  gl_FragColor = vec4(clamp(col,0.0,1.0),1.0);
}`;

	$effect(() => {
		if (!canvas || !wrap) return;
		const gl = canvas.getContext('webgl', { antialias: false });
		if (!gl) return;
		const mk = (type: number, src: string) => {
			const s = gl.createShader(type)!;
			gl.shaderSource(s, src);
			gl.compileShader(s);
			return s;
		};
		const prog = gl.createProgram()!;
		gl.attachShader(prog, mk(gl.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }'));
		gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, FRAG));
		gl.linkProgram(prog);
		gl.useProgram(prog);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		const uRes = gl.getUniformLocation(prog, 'uRes'), uTime = gl.getUniformLocation(prog, 'uTime');
		const uScale = gl.getUniformLocation(prog, 'uScale'), uMouse = gl.getUniformLocation(prog, 'uMouse');

		let raf = 0, visible = false, t = 0, last = 0, mx = 0, my = 0, tx = 0, ty = 0, inf = 0, tinf = 0;
		const dprCap = 1.5;
		const resize = () => {
			const d = Math.min(devicePixelRatio || 1, dprCap);
			canvas!.width = Math.round(wrap!.clientWidth * d);
			canvas!.height = Math.round(wrap!.clientHeight * d);
			gl.viewport(0, 0, canvas!.width, canvas!.height);
		};
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const frame = (now: number) => {
			raf = requestAnimationFrame(frame);
			if (!visible) return;
			const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
			last = now;
			t += dt * (reduced ? 0 : speed);
			mx += (tx - mx) * 0.08;
			my += (ty - my) * 0.08;
			inf += (tinf - inf) * 0.04;
			gl.uniform2f(uRes, canvas!.width, canvas!.height);
			gl.uniform1f(uTime, t + 3);
			gl.uniform1f(uScale, scale);
			gl.uniform3f(uMouse, mx, my, inf);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};
		// listens on the window, so the oil still reacts when text or buttons are layered over it
		const move = (e: PointerEvent) => {
			const r = wrap!.getBoundingClientRect(), d = canvas!.width / r.width;
			const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
			tinf = inside ? 1 : 0;
			if (!inside) return;
			tx = (e.clientX - r.left) * d;
			ty = (r.bottom - e.clientY) * d;
		};
		const leave = () => (tinf = 0);
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(wrap);
		const ro = new ResizeObserver(resize);
		ro.observe(wrap);
		addEventListener('pointermove', move);
		document.addEventListener('pointerleave', leave);
		resize();
		raf = requestAnimationFrame(frame);
		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			ro.disconnect();
			removeEventListener('pointermove', move);
			document.removeEventListener('pointerleave', leave);
		};
	});
</script>

<div class="oil" bind:this={wrap}>
	<canvas bind:this={canvas} aria-hidden="true"></canvas>
	{#if children}<div class="over">{@render children()}</div>{/if}
</div>

<style>
	.oil {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 240px;
		background: #eceef1;
		overflow: hidden;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.over {
		position: relative;
		height: 100%;
	}
</style>
