/** 2D drawing routines for the logo explorations. Each fits its art into w×h. */
import { letterGrid, peakHeights, contourField, isoLines } from './peac.ts';

const LIME = '#d5f55c', INK = '#141814';
const font = (s: number) => `700 ${s}px 'Space Grotesk Variable', 'Space Grotesk', sans-serif`;

type Glyph = { ch: string; x: number; y: number };

/** Places glyphs (in em units) and fits them into the box, lime with a black outline or solid. */
function glyphs(ctx: CanvasRenderingContext2D, w: number, h: number, list: Glyph[], style: 'outline' | 'ink' | 'lime') {
	ctx.font = font(100);
	let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
	for (const g of list) {
		const m = ctx.measureText(g.ch);
		minX = Math.min(minX, g.x * 100);
		maxX = Math.max(maxX, g.x * 100 + m.width);
		minY = Math.min(minY, g.y * 100 - m.actualBoundingBoxAscent);
		maxY = Math.max(maxY, g.y * 100 + m.actualBoundingBoxDescent);
	}
	const s = Math.min((w * 0.82) / (maxX - minX), (h * 0.78) / (maxY - minY));
	const ox = (w - (maxX - minX) * s) / 2 - minX * s, oy = (h - (maxY - minY) * s) / 2 - minY * s;
	ctx.font = font(100 * s);
	ctx.lineJoin = 'round';
	for (const g of list) {
		const x = ox + g.x * 100 * s, y = oy + g.y * 100 * s;
		ctx.fillStyle = style === 'ink' ? INK : LIME;
		ctx.fillText(g.ch, x, y);
		if (style === 'outline') {
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2.4 * s;
			ctx.strokeText(g.ch, x, y);
		}
	}
}

export const wordLine = (style: 'outline' | 'ink' | 'lime') => (ctx: CanvasRenderingContext2D, w: number, h: number) =>
	glyphs(ctx, w, h, [{ ch: 'PeaC', x: 0, y: 0 }], style);

/** P and C big, e stacked on a between them (the summit). */
export const wordSummit = (ctx: CanvasRenderingContext2D, w: number, h: number) =>
	glyphs(ctx, w, h, [{ ch: 'P', x: 0, y: 0 }, { ch: 'e', x: 0.66, y: -0.5 }, { ch: 'a', x: 0.66, y: 0.02 }, { ch: 'C', x: 1.25, y: 0 }], 'outline');

/** Two by two block. */
export const wordStack = (ctx: CanvasRenderingContext2D, w: number, h: number) =>
	glyphs(ctx, w, h, [{ ch: 'P', x: 0, y: 0 }, { ch: 'e', x: 0.62, y: 0 }, { ch: 'a', x: 0.04, y: 0.72 }, { ch: 'C', x: 0.58, y: 0.72 }], 'outline');

/** Letters climbing up to the C. */
export const wordClimb = (ctx: CanvasRenderingContext2D, w: number, h: number) =>
	glyphs(ctx, w, h, [{ ch: 'P', x: 0, y: 0.45 }, { ch: 'e', x: 0.6, y: 0.3 }, { ch: 'a', x: 1.14, y: 0.15 }, { ch: 'C', x: 1.66, y: 0 }], 'outline');

function cells(ctx: CanvasRenderingContext2D, w: number, h: number, list: [number, number, string][], cols: number, rows: number) {
	const step = Math.min((w * 0.8) / cols, (h * 0.8) / rows), cell = step * 0.84;
	const ox = (w - cols * step) / 2, oy = (h - rows * step) / 2;
	for (const [x, y, fill] of list) {
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.roundRect(ox + x * step, oy + y * step, cell, cell, cell * 0.14);
		ctx.fill();
	}
}

/** Pixel mountain, lime, summit cube in ink. */
export const pixelPeak = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
	const hs = peakHeights(15), max = Math.max(...hs);
	const list: [number, number, string][] = [];
	hs.forEach((hh, x) => {
		for (let y = 0; y < hh; y++) list.push([x, max - 1 - y, hh === max && y === hh - 1 ? INK : LIME]);
	});
	cells(ctx, w, h, list, hs.length, max);
};

/** "PeaC" in pixels, the e and a lifted into a peak. */
export const pixelWord = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
	const g = letterGrid(16), W = g[0].length, list: [number, number, string][] = [];
	g.forEach((row, y) =>
		row.forEach((v, x) => {
			const lift = Math.round(3 - Math.abs(x - W / 2) / (W / 6));
			if (v) list.push([x, y + 3 - Math.max(0, lift), LIME]);
		})
	);
	cells(ctx, w, h, list, W, 19);
};

/** Topographic map: the word as a mountain range. */
export const contour = (opts: { paper?: boolean } = {}) => (ctx: CanvasRenderingContext2D, w: number, h: number) => {
	const f = contourField(300), cols = f[0].length, rows = f.length;
	const s = Math.max(w / cols, h / rows), ox = (w - cols * s) / 2, oy = (h - rows * s) / 2;
	if (opts.paper) {
		ctx.fillStyle = '#efe9dc';
		ctx.fillRect(0, 0, w, h);
	}
	ctx.lineCap = ctx.lineJoin = 'round';
	for (let i = 0; i < 30; i++) {
		const level = -0.06 + i * 0.03;
		const major = i % 5 === 0;
		ctx.strokeStyle = level > 0.5 ? '#4a6b00' : INK;
		ctx.lineWidth = (major ? 1.6 : 0.8) * (w / 900);
		ctx.beginPath();
		for (const [x1, y1, x2, y2] of isoLines(f, level)) {
			ctx.moveTo(ox + x1 * s, oy + y1 * s);
			ctx.lineTo(ox + x2 * s, oy + y2 * s);
		}
		ctx.stroke();
	}
	// fill the summits
	ctx.fillStyle = LIME;
	for (let y = 0; y < rows; y++)
		for (let x = 0; x < cols; x++) if (f[y][x] > 0.62) ctx.fillRect(ox + x * s, oy + y * s, s + 0.5, s + 0.5);
};
