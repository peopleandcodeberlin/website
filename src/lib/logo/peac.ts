/** Pixel and field generators for the PeaC logo explorations. Browser only (uses canvas). */
export type Cube = { x: number; y: number; z: number; lime?: boolean };

const FONT = "700 {s}px 'Space Grotesk Variable', 'Space Grotesk', sans-serif";

/** "PeaC" rasterised to a boolean grid, `rows` pixels tall. */
export function letterGrid(rows: number, text = 'PeaC') {
	const s = rows * 1.32;
	const c = document.createElement('canvas');
	const ctx = c.getContext('2d')!;
	ctx.font = FONT.replace('{s}', String(s));
	const w = Math.ceil(ctx.measureText(text).width) + 2;
	c.width = w;
	c.height = rows;
	ctx.font = FONT.replace('{s}', String(s));
	ctx.textBaseline = 'alphabetic';
	ctx.fillText(text, 1, rows * 0.97);
	const d = ctx.getImageData(0, 0, w, rows).data;
	const grid: boolean[][] = [];
	for (let y = 0; y < rows; y++) {
		grid.push([]);
		for (let x = 0; x < w; x++) grid[y].push(d[(y * w + x) * 4 + 3] > 110);
	}
	// trim empty columns
	let l = 0, r = w - 1;
	while (l < w && grid.every((row) => !row[l])) l++;
	while (r > l && grid.every((row) => !row[r])) r--;
	return grid.map((row) => row.slice(l, r + 1));
}

/** Staircase mountain: one column of height per x, a peak with a smaller side peak. */
export function peakHeights(n = 15) {
	const h: number[] = [];
	for (let x = 0; x < n; x++) {
		const main = 8 - Math.abs(x - n * 0.55) * 1.05;
		const side = 5 - Math.abs(x - n * 0.2) * 1.2;
		h.push(Math.max(1, Math.round(Math.max(main, side))));
	}
	return h;
}

/** Cubes for the pixel peak, seen from the front (stacked columns). */
export function peakCubes(n = 15): Cube[] {
	const h = peakHeights(n), max = Math.max(...h);
	return h.flatMap((hh, x) => Array.from({ length: hh }, (_, y) => ({ x, y, z: 0, lime: y === hh - 1 && hh === max })));
}

/** Step pyramid seen in 3D: square rings, each one layer higher. */
export function pyramidCubes(n = 5): Cube[] {
	const out: Cube[] = [];
	for (let x = -n; x <= n; x++)
		for (let z = -n; z <= n; z++) {
			const hh = n + 1 - Math.max(Math.abs(x), Math.abs(z));
			for (let y = 0; y < hh; y++) out.push({ x, y, z, lime: hh === n + 1 && y === hh - 1 });
		}
	return out;
}

/** Distance (in cells) from each filled cell to the nearest empty one: letters as ridges. */
export function ridge(grid: boolean[][]) {
	const H = grid.length, W = grid[0].length;
	const d: number[][] = grid.map((row) => row.map((v) => (v ? 99 : 0)));
	for (let k = 0; k < 2; k++)
		for (let y = 0; y < H; y++)
			for (let x = 0; x < W; x++) {
				const yy = k ? H - 1 - y : y, xx = k ? W - 1 - x : x;
				if (!d[yy][xx]) continue;
				const s = k ? 1 : -1;
				const a = d[yy + s]?.[xx] ?? 0, b = d[yy]?.[xx + s] ?? 0;
				d[yy][xx] = Math.min(d[yy][xx], a + 1, b + 1);
			}
	return d;
}

/** Letters lying flat, each filled cell a column as tall as its ridge distance. */
export function letterRidgeCubes(rows = 11): Cube[] {
	const g = letterGrid(rows), d = ridge(g), out: Cube[] = [];
	const max = Math.max(...d.flat());
	d.forEach((row, y) =>
		row.forEach((v, x) => {
			for (let k = 0; k < v; k++) out.push({ x, y: k, z: y, lime: v === max && k === v - 1 });
		})
	);
	return out;
}

/** Letters standing up, one cube per pixel. */
export function letterCubes(rows = 11, limeLetters = false): Cube[] {
	const g = letterGrid(rows), out: Cube[] = [];
	g.forEach((row, y) => row.forEach((v, x) => v && out.push({ x, y: rows - 1 - y, z: 0, lime: limeLetters })));
	return out;
}

/** Letters standing on a pixel peak: the mountain grows out of the word. */
export function letterOnPeakCubes(rows = 9): Cube[] {
	const g = letterGrid(rows), W = g[0].length, out: Cube[] = [];
	g.forEach((row, y) => row.forEach((v, x) => v && out.push({ x, y: rows - 1 - y, z: 0, lime: true })));
	// a terrain under the word, highest in the middle
	for (let x = -3; x < W + 3; x++)
		for (let z = -4; z <= 3; z++) {
			const hh = Math.max(0, Math.round(3 - Math.abs(x - W / 2) / (W / 5) - Math.abs(z) * 0.6));
			for (let y = 0; y < hh; y++) out.push({ x, y: y - hh, z, lime: false });
		}
	return out;
}

/** Smooth height field for contour lines: blurred letter mask on gentle noise. */
export function contourField(cols = 260) {
	const rows = Math.round(cols * 0.42);
	const g = letterGrid(Math.round(rows * 0.5));
	const f = Array.from({ length: rows }, () => new Float32Array(cols));
	const ox = Math.round((cols - g[0].length) / 2), oy = Math.round((rows - g.length) / 2);
	g.forEach((row, y) => row.forEach((v, x) => v && (f[y + oy][x + ox] = 1)));
	const blur = (r: number) => {
		for (let pass = 0; pass < 2; pass++)
			for (let y = 0; y < rows; y++)
				for (let x = 0; x < cols; x++) {
					let s = 0, n = 0;
					for (let k = -r; k <= r; k++) {
						const v = pass ? f[y + k]?.[x] : f[y][x + k];
						if (v !== undefined) (s += v), n++;
					}
					f[y][x] = s / n;
				}
	};
	const mask = f.map((r) => r.slice());
	for (const r of [3, 5]) blur(r);
	f.forEach((r, y) => r.forEach((v, x) => (r[x] = v * 0.7 + mask[y][x] * 0.3)));
	blur(1);
	for (let y = 0; y < rows; y++)
		for (let x = 0; x < cols; x++)
			f[y][x] += 0.08 * Math.sin(x * 0.05 + Math.sin(y * 0.09) * 2) * Math.cos(y * 0.07 - x * 0.013);
	return f;
}

/** Marching squares: line segments for one level of a field. */
export function isoLines(f: Float32Array[], level: number) {
	const segs: number[][] = [];
	const lerp = (a: number, b: number) => (level - a) / (b - a);
	for (let y = 0; y < f.length - 1; y++)
		for (let x = 0; x < f[0].length - 1; x++) {
			const a = f[y][x], b = f[y][x + 1], c = f[y + 1][x + 1], d = f[y + 1][x];
			const pts: number[][] = [];
			if (a < level !== b < level) pts.push([x + lerp(a, b), y]);
			if (b < level !== c < level) pts.push([x + 1, y + lerp(b, c)]);
			if (c < level !== d < level) pts.push([x + 1 - lerp(c, d), y + 1]);
			if (d < level !== a < level) pts.push([x, y + 1 - lerp(d, a)]);
			if (pts.length >= 2) segs.push([...pts[0], ...pts[1]]);
			if (pts.length === 4) segs.push([...pts[2], ...pts[3]]);
		}
	return segs;
}
