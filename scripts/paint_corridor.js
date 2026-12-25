// Colours the corridor's line art region by region. The original drawings stay untouched.
// Run: node scripts/paint_corridor.js
import sharp from 'sharp';
import fs from 'node:fs';

const DIR = 'public/textures/corridor/';
const SKIN = '#ffcfa6', HAIR = '#a35c30', SHIRT = '#ff6f52', PANTS = '#5f97e6', SHOES = '#ffc52e', WHITE = '#ffffff';
const LEAVES = ['#6cc96a', '#93dc63', '#54b86b', '#aee26f', '#74d08c'];
const POT = '#f5814a', TRUNK = '#cf9250';

// Each rule gets a region's box and centre in 0..1 of the image, and its area in pixels
const avatar = ({ x0, y0, x1, y1, area }) => {
    if (y0 < 0.01) return HAIR;
    if (y1 < 0.13 && y0 > 0.09 && area < 300) return HAIR; // sideburns
    if (y0 > 0.155 && y1 < 0.19 && x0 > 0.46 && x1 < 0.53) return WHITE; // teeth
    if (y0 > 0.95 && y1 > 0.985) return WHITE; // soles
    if (y0 > 0.91) return SHOES;
    if (y0 > 0.5) return PANTS;
    if (area > 30000) return SHIRT;
    return SKIN;
};
const tree = ({ cx, cy, n }) => {
    if (cy > 0.75) return POT;
    if (cy > 0.5 && Math.abs(cx - 0.48) < 0.15) return TRUNK;
    return LEAVES[n % LEAVES.length];
};
const flower = ({ cx, cy, n }) => {
    if (cy > 0.5) return POT;
    if (cy < 0.2 && Math.abs(cx - 0.5) < 0.12) return '#ff9fb0';
    return LEAVES[n % LEAVES.length];
};

async function paint(from, to, rule, spread) {
    const { data, info } = await sharp(DIR + from).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = info;
    const label = new Int32Array(W * H);
    const colours = [null];
    const paper = (i) => data[i * 4 + 3] > 200 && data[i * 4] > 190;
    const near = (p) => [p % W ? p - 1 : -1, (p + 1) % W ? p + 1 : -1, p - W, p + W].filter((q) => q >= 0 && q < W * H);

    for (let start = 0; start < W * H; start++) {
        if (label[start] || !paper(start)) continue;
        const n = colours.length;
        const box = { x0: W, y0: H, x1: 0, y1: 0, area: 0, cx: 0, cy: 0, n };
        const stack = [start];
        label[start] = n;
        while (stack.length) {
            const p = stack.pop(), x = p % W, y = (p / W) | 0;
            box.area++; box.cx += x; box.cy += y;
            box.x0 = Math.min(box.x0, x); box.x1 = Math.max(box.x1, x);
            box.y0 = Math.min(box.y0, y); box.y1 = Math.max(box.y1, y);
            for (const q of near(p)) if (!label[q] && paper(q)) { label[q] = n; stack.push(q); }
        }
        box.cx /= box.area * W; box.cy /= box.area * H;
        box.x0 /= W; box.x1 /= W; box.y0 /= H; box.y1 /= H;
        colours.push(rule(box));
    }
    // Let each colour run under its outline so no pale fringe is left
    for (let k = 0; k < spread; k++) {
        const next = [];
        for (let p = 0; p < W * H; p++) if (!label[p] && data[p * 4 + 3]) {
            const q = near(p).find((i) => label[i]);
            if (q !== undefined) next.push([p, label[q]]);
        }
        for (const [p, n] of next) label[p] = n;
    }
    for (let p = 0; p < W * H; p++) if (label[p]) {
        const hex = colours[label[p]];
        for (let c = 0; c < 3; c++) data[p * 4 + c] *= parseInt(hex.slice(1 + c * 2, 3 + c * 2), 16) / 255;
    }
    await sharp(data, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90 }).toFile(DIR + to);
}

fs.mkdirSync(DIR + 'avatar_color', { recursive: true });
await Promise.all([
    ...Array.from({ length: 9 }, (_, i) => paint(`avatar_anim/${i + 1}.webp`, `avatar_color/${i + 1}.webp`, avatar, 4)),
    paint('drzewkowdoniczce.webp', 'drzewkowdoniczce_painted.webp', tree, 5),
    paint('kwiatekwdoniczce.webp', 'kwiatekwdoniczce_painted.webp', flower, 6),
]);
