// Skill balloons: reuses the hand-drawn balloon and puts a paper label over its logo.
// Run: node scripts/generate_balloons.js
import { Buffer } from 'node:buffer';
import sharp from 'sharp';

const DIR = 'public/textures/about/';
const W = 512, H = 1024;
// file name: [label, hue shift from the blue original]
const BALLOONS = {
    algorithm: ['算法', 0], fullstack: ['全栈', 200], product: ['产品', 150], python: ['Python', 20],
    modeling: ['数学|建模', 80], ml: ['机器|学习', 270], design: ['产品|设计', 170],
    control: ['运筹与|控制', 230], estimation: ['状态|估计', 40], nummath: ['计算|数学', 300], cfd: ['计算流|体力学', 340],
};

const label = (text) => {
    const lines = text.split('|');
    const size = lines.some((line) => line.length > 2) && lines.length > 1 ? 80 : lines.length > 1 ? 92 : text.length > 3 ? 82 : 128;
    const top = 312 - ((lines.length - 1) * size * 1.12) / 2 + size * 0.36;
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
        <g fill="none" stroke="#1d1d1d" stroke-linecap="round" transform="translate(256 311) scale(1.27) translate(-256 -311)">
            <path d="M112 306 C112 206 180 164 258 166 C346 168 402 218 400 314 C398 410 340 458 254 456 C166 454 110 404 112 306 Z" fill="#fff8e6" stroke-width="7"/>
            <path d="M126 300 C130 220 188 180 256 181 M388 322 C384 396 330 441 262 442" stroke-width="3" opacity="0.6"/>
        </g>
        ${lines.map((line, i) => `<text x="256" y="${top + i * size * 1.12}" font-family="Microsoft YaHei, Noto Sans SC, sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" fill="#2b2b2b">${line}</text>`).join('')}
    </svg>`);
};

await Promise.all(Object.entries(BALLOONS).map(async ([name, [text, hue]]) => {
    const base = await sharp(`${DIR}reactduzybalon_painted.webp`).resize(W, H, { fit: 'fill' })
        .modulate({ hue, saturation: 1.25 }).png().toBuffer();
    await sharp(base).composite([{ input: label(text) }]).webp({ quality: 90 }).toFile(`${DIR}skill_${name}_painted.webp`);
}));
