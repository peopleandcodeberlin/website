import * as THREE from 'three';

/**
 * The daylight studio used for all chrome renders (same lights as Chrome Lab):
 * gradient sky, an overhead softbox, pastel side lights and dark streaks for contrast.
 * Returns a PMREM environment texture for `scene.environment`.
 */
export function studioEnvironment(renderer: THREE.WebGLRenderer, opts: { rotation?: number; tint?: number } = {}) {
	const { rotation = 0, tint = 1.15 } = opts;
	const scene = new THREE.Scene();
	const sky = new THREE.ShaderMaterial({
		side: THREE.BackSide,
		depthWrite: false,
		uniforms: {
			top: { value: new THREE.Color('#ffffff') },
			horizon: { value: new THREE.Color('#e7e9ee') },
			bottom: { value: new THREE.Color('#5c5f68') }
		},
		vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
		fragmentShader: `uniform vec3 top, horizon, bottom; varying vec3 vP;
			void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(horizon, top, pow(h, 0.6)) : mix(horizon, bottom, pow(-h, 0.45)); gl_FragColor = vec4(c, 1.0); }`
	});
	scene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), sky));
	const group = new THREE.Group();
	scene.add(group);
	const panel = (w: number, h: number, x: number, y: number, z: number, color: string, k: number) => {
		const m = new THREE.Mesh(
			new THREE.PlaneGeometry(w, h),
			new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: new THREE.Color(color).multiplyScalar(k) })
		);
		m.position.set(x, y, z);
		m.lookAt(0, 0, 0);
		group.add(m);
	};
	const key = new THREE.Mesh(
		new THREE.PlaneGeometry(16, 16),
		new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: new THREE.Color('#ffffff').multiplyScalar(2.4) })
	);
	key.position.set(0, 18, 0);
	key.rotation.x = Math.PI / 2;
	group.add(key);
	panel(6, 18, -16, 3, 5, '#c8b4ff', tint);
	panel(6, 18, 16, 2, -4, '#a6eef4', tint);
	panel(22, 5, 0, 4, -18, '#ffc6d8', tint);
	panel(12, 6, 0, 3, 18, '#ffffff', 0.6 + tint * 0.2);
	const dark = new THREE.Color('#e7e9ee').multiplyScalar(0.08);
	for (const [w, h, x, y, z] of [
		[3.5, 24, -12, 0, -12],
		[2.5, 24, 13, 0, 10],
		[30, 1.6, 0, -0.5, 20]
	] as const) {
		const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: dark }));
		m.position.set(x, y, z);
		m.lookAt(0, 0, 0);
		group.add(m);
	}
	group.rotation.y = rotation;
	const pmrem = new THREE.PMREMGenerator(renderer);
	const rt = pmrem.fromScene(scene, 0.035, 0.1, 100);
	pmrem.dispose();
	scene.traverse((o) => {
		const m = o as THREE.Mesh;
		m.geometry?.dispose();
		(m.material as THREE.Material | undefined)?.dispose();
	});
	return rt;
}

/** Soft contact shadow: a plane with a radial gradient. */
export function contactShadow(opacity = 0.22) {
	const c = document.createElement('canvas');
	c.width = c.height = 256;
	const g = c.getContext('2d')!;
	const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
	gr.addColorStop(0, 'rgba(30,32,42,1)');
	gr.addColorStop(0.45, 'rgba(30,32,42,.45)');
	gr.addColorStop(1, 'rgba(30,32,42,0)');
	g.fillStyle = gr;
	g.fillRect(0, 0, 256, 256);
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	const mesh = new THREE.Mesh(
		new THREE.PlaneGeometry(1, 1),
		new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity })
	);
	mesh.rotation.x = -Math.PI / 2;
	mesh.renderOrder = -1;
	return mesh;
}

export function chromeMaterial(extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) {
	return new THREE.MeshPhysicalMaterial({
		color: '#f3f3f7',
		metalness: 1,
		roughness: 0.06,
		iridescence: 0.55,
		iridescenceIOR: 1.35,
		iridescenceThicknessRange: [120, 560],
		...extra
	});
}

export function makeRenderer(canvas: HTMLCanvasElement) {
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
	renderer.outputColorSpace = THREE.SRGBColorSpace;
	renderer.toneMapping = THREE.NeutralToneMapping;
	renderer.setClearColor(0x000000, 0);
	return renderer;
}
