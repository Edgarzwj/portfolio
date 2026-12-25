/**
 * Generates the gallery card covers and the studio screens: a pencil version and a painted version
 * (shown on hover) per project. Run from the project root:
 *   node scripts/generate_covers.js
 * The project title is drawn in 3D by GalleryRoom, so covers contain artwork only.
 */
import { Buffer } from 'node:buffer';
import sharp from 'sharp';

const OUT = 'public/textures/gallery';
const INK = '#2b2b2b';

// One soft paper tint per project for the painted version, so neighbouring cards differ but belong together
const TINT = { coral: '#fbe6df', amber: '#fbf0d6', sage: '#e4f0e5', sky: '#e1edf6', lilac: '#ece7f5' };
const COVER_TINT = {
    ppt: TINT.amber, design: TINT.lilac, recall: TINT.sky, flowboard: TINT.sage, ledger: TINT.amber, deaify: TINT.coral, passage: TINT.sky, strata: TINT.sage,
    noveltoscript: TINT.lilac, launcher: TINT.sage, reviews: TINT.coral, storyframe: TINT.lilac, asr: TINT.sky, onestrike: TINT.amber,
};

// Each drawing receives c(color): the colour when painted, paper when sketched.
const COVERS = {
    ppt: (c) => `
        <rect x="196" y="410" width="430" height="290" rx="10" fill="${c('#f7b0a1')}"/>
        <rect x="142" y="460" width="430" height="290" rx="10" fill="${c('#ffffff')}"/>
        <path d="M180 510 h210 M180 545 h130" fill="none"/>
        <rect x="190" y="580" width="250" height="34" fill="${c('#7fbf9c')}"/><rect x="190" y="630" width="165" height="34" fill="${c('#cfe3d6')}"/><rect x="190" y="680" width="105" height="34" fill="${c('#cfe3d6')}"/>
        <path d="M190 566 v160" fill="none"/>
        <circle cx="560" cy="790" r="82" fill="${c('#ffd35c')}"/><path d="M560 790 v-82 a82 82 0 0 1 71 123 z" fill="${c('#f2705c')}"/>
        <path d="M150 830 h260 M150 870 h170" fill="none"/>`,
    design: (c) => `
        <rect x="126" y="410" width="236" height="370" rx="26" fill="${c('#ffffff')}"/><rect x="406" y="410" width="236" height="370" rx="26" fill="${c('#ffffff')}"/>
        <rect x="156" y="460" width="176" height="90" rx="8" fill="${c('#cfe0ee')}"/><path d="M156 590 h176 M156 630 h120" fill="none"/><rect x="156" y="690" width="176" height="50" rx="12" fill="${c('#d9d5e6')}"/>
        <rect x="436" y="460" width="176" height="90" rx="8" fill="${c('#a9d8f5')}"/><path d="M436 590 h176 M436 630 h120" fill="none"/><rect x="532" y="690" width="80" height="50" rx="12" fill="${c('#b9a7e6')}"/>
        <circle cx="612" cy="800" r="54" fill="${c('#b5e2b0')}"/><path d="M586 802 l19 20 l34 -40" fill="none" stroke-width="9"/>
        <path d="M150 850 h330 M150 890 h210" fill="none"/>`,
    recall: (c) => `
        <path d="M384 480 L220 610 M384 480 L556 600 M220 610 L330 760 M556 600 L330 760 M556 600 L590 780" fill="none"/>
        <circle cx="384" cy="470" r="66" fill="${c('#8fc4ec')}"/><path d="M362 452 a24 24 0 1 1 34 24 q-12 6 -12 20 M384 512 v2" fill="none" stroke-width="8"/>
        <circle cx="220" cy="610" r="46" fill="${c('#ffe08a')}"/><circle cx="556" cy="600" r="46" fill="${c('#b5e2b0')}"/>
        <circle cx="330" cy="764" r="50" fill="${c('#f7b0a1')}"/><path d="M308 766 l16 16 l28 -34" fill="none"/><circle cx="592" cy="786" r="34" fill="${c('#d9cff2')}"/>
        <path d="M150 870 h468" fill="none" stroke-dasharray="4 20"/>`,
    passage: (c) => `
        <path d="M130 440 l170 -40 l170 40 l170 -40 v330 l-170 40 l-170 -40 l-170 40 z" fill="${c('#dcefd9')}"/>
        <path d="M300 400 v330 M470 440 v330" fill="none"/>
        <path d="M190 660 q60 -150 150 -80 t190 -90" fill="none" stroke-dasharray="16 16"/>
        <path d="M530 480 q-46 -52 0 -84 q46 32 0 84 z" fill="${c('#f2705c')}"/><circle cx="190" cy="664" r="15" fill="${c('#ffd35c')}"/>
        <rect x="180" y="810" width="410" height="90" rx="10" fill="${c('#ffe6b0')}"/><path d="M480 810 v90" fill="none" stroke-dasharray="10 10"/><path d="M215 842 h180 M215 870 h110 M512 855 h46" fill="none"/>`,
    strata: (c) => `
        <path d="M384 400 l230 92 l-230 92 l-230 -92 z" fill="${c('#a9d8f5')}"/>
        <path d="M154 580 l230 92 l230 -92 M154 666 l230 92 l230 -92" fill="none"/>
        <path d="M154 536 l230 92 l230 -92 v44 l-230 92 l-230 -92 z" fill="${c('#ffe08a')}"/><path d="M154 622 l230 92 l230 -92 v44 l-230 92 l-230 -92 z" fill="${c('#f7b0a1')}"/>
        <circle cx="560" cy="780" r="66" fill="${c('#8ccfb0')}"/><path d="M528 782 l24 26 l42 -50" fill="none" stroke-width="11"/>
        <path d="M150 830 h270 M150 875 h170" fill="none"/>`,
    launcher: (c) => `
        <path d="M384 400 q110 100 82 290 h-164 q-28 -190 82 -290 z" fill="${c('#ffffff')}"/>
        <circle cx="384" cy="545" r="38" fill="${c('#a9d8f5')}"/>
        <path d="M304 620 l-74 90 l84 -12 z M464 620 l74 90 l-84 -12 z" fill="${c('#8ccfb0')}"/>
        <path d="M340 700 q-8 70 44 120 q52 -50 44 -120 z" fill="${c('#ffd35c')}"/>
        <path d="M150 860 q60 -50 110 -10 q60 -50 124 0 q64 -50 124 0 q56 -40 110 10" fill="none"/>
        <path d="M150 460 h50 M175 435 v50 M590 520 h44 M612 498 v44" fill="none"/>`,
    reviews: (c) => `
        <rect x="160" y="400" width="350" height="450" rx="10" fill="${c('#ffffff')}"/>
        <path d="M200 460 h200 M200 510 h270 M200 550 h270 M200 590 h180 M200 690 h270 M200 730 h210" fill="none"/>
        <rect x="396" y="574" width="42" height="34" rx="6" fill="${c('#ffd35c')}"/><rect x="424" y="714" width="42" height="34" rx="6" fill="${c('#a9d8f5')}"/>
        <circle cx="530" cy="740" r="92" fill="${c('#dff0fb')}"/><path d="M596 806 l62 66" fill="none" stroke-width="18"/><path d="M490 740 h80 M490 770 h50 M490 710 h64" fill="none"/>`,
    storyframe: (c) => `
        <rect x="126" y="410" width="516" height="300" rx="14" fill="${c('#4b5d78')}"/>
        <rect x="190" y="440" width="388" height="240" fill="${c('#fff3d6')}"/>
        <path d="M158 440 v2 M158 490 v2 M158 540 v2 M158 590 v2 M158 640 v2 M610 440 v2 M610 490 v2 M610 540 v2 M610 590 v2 M610 640 v2" stroke-width="20" stroke="${c('#ffffff')}" fill="none"/>
        <circle cx="500" cy="510" r="34" fill="${c('#ffd35c')}"/><path d="M190 680 l110 -130 l80 90 l60 -60 l138 100 z" fill="${c('#b9a7e6')}"/>
        <path d="M130 800 h508" fill="none"/><rect x="150" y="770" width="120" height="60" fill="${c('#f7b0a1')}"/><rect x="290" y="770" width="190" height="60" fill="${c('#a9d8f5')}"/><rect x="500" y="770" width="110" height="60" fill="${c('#b5e2b0')}"/>
        <path d="M380 750 v110 M366 744 h28" fill="none"/>`,
    flowboard: (c) => `
        <rect x="150" y="440" width="200" height="150" fill="${c('#ffe08a')}"/>
        <rect x="430" y="400" width="190" height="150" fill="${c('#a9d8f5')}"/>
        <path d="M530 690 l95 80 l-95 80 l-95 -80 z" fill="${c('#f7b0a1')}"/>
        <circle cx="240" cy="780" r="80" fill="${c('#b5e2b0')}"/>
        <path d="M350 500 h65 m-16 -13 l16 13 l-16 13 M528 550 v125 m-13 -16 l13 16 l13 -16 M435 772 h-100 m16 -13 l-16 13 l16 13" fill="none"/>
        <path d="M180 485 h130 M180 520 h100 M460 445 h120 M460 480 h85" fill="none"/>`,
    deaify: (c) => `
        <rect x="140" y="400" width="488" height="340" rx="14" fill="${c('#dcecff')}"/>
        <path d="M140 460 h488" fill="none"/>
        <circle cx="175" cy="430" r="9" fill="${c('#ff7a6b')}"/><circle cx="205" cy="430" r="9" fill="${c('#ffd35c')}"/><circle cx="235" cy="430" r="9" fill="${c('#7fcf7a')}"/>
        <path d="M185 510 h150 M215 550 h210 M215 590 h120 M185 630 h180 M215 670 h90" fill="none"/>
        <path d="M455 800 l130 -190 l55 38 l-130 190 z" fill="${c('#f7b0a1')}"/>
        <path d="M498 738 l55 38" fill="none"/>
        <path d="M330 850 h200 M380 875 h90" fill="none"/>`,
    ledger: (c) => `
        <rect x="180" y="400" width="330" height="450" rx="16" fill="${c('#ffe6b0')}"/>
        <path d="M235 400 v450 M275 480 h190 M275 540 h190 M275 600 h130 M275 660 h190 M275 720 h100" fill="none"/>
        <circle cx="530" cy="760" r="100" fill="${c('#ffd35c')}"/><circle cx="530" cy="760" r="78" fill="none"/>
        <path d="M497 712 l33 42 l33 -42 M530 754 v62 M500 768 h60 M500 792 h60" fill="none"/>`,
    onestrike: (c) => `
        <circle cx="384" cy="590" r="175" fill="${c('#f2705c')}"/>
        <path d="M120 830 q130 -70 264 -20 t264 -30" fill="none"/>
        <path d="M170 800 L590 400 L606 414 L192 822 z" fill="${c('#eef3f7')}"/>
        <path d="M222 716 l58 62" stroke-width="16" fill="none"/>
        <path d="M170 800 l-42 42 l22 22 l42 -42 z" fill="${c('#4b5d78')}"/>
        <path d="M480 760 h110 M510 790 h120 M150 460 h80 M130 490 h70" fill="none"/>`,
    noveltoscript: (c) => `
        <path d="M130 440 q75 -40 150 0 v250 q-75 -40 -150 0 z" fill="${c('#ffe6b0')}"/>
        <path d="M280 440 q75 -40 150 0 v250 q-75 -40 -150 0 z" fill="${c('#fff3d6')}"/>
        <path d="M160 490 h85 M160 530 h85 M160 570 h60 M315 490 h85 M315 530 h85 M315 570 h60" fill="none"/>
        <path d="M455 580 q70 0 75 60 m-16 -14 l16 18 l14 -20" fill="none"/>
        <rect x="370" y="720" width="270" height="160" fill="${c('#a9d8f5')}"/>
        <path d="M370 720 l262 -46 l-7 -42 l-262 46 z" fill="${c('#4b5d78')}"/>
        <path d="M425 708 l20 -44 M490 697 l20 -44 M555 685 l20 -44 M400 770 h200 M400 810 h200 M400 850 h120" fill="none"/>`,
    asr: (c) => `
        <rect x="314" y="390" width="140" height="250" rx="70" fill="${c('#f7b0a1')}"/>
        <path d="M314 470 h60 M314 510 h60 M314 550 h60" fill="none"/>
        <path d="M264 550 v20 a120 120 0 0 0 240 0 v-20 M384 690 v60 M314 750 h140" fill="none"/>
        <path d="M130 540 v60 M165 500 v140 M200 530 v80 M568 530 v80 M603 500 v140 M638 540 v60" fill="none" stroke="${c('#3d8fd1') === '#e7e5df' ? INK : '#3d8fd1'}" stroke-width="12"/>
        <path d="M150 860 h110 l40 -40 h170 l40 40 h110" fill="none"/>
        <circle cx="150" cy="860" r="15" fill="${c('#7fcf7a')}"/><circle cx="384" cy="820" r="15" fill="${c('#ffd35c')}"/><circle cx="620" cy="860" r="15" fill="${c('#ff7a6b')}"/>`,
};

const PAPER = '#e7e5df';

const svg = (draw, painted, tint) => `<svg xmlns="http://www.w3.org/2000/svg" width="768" height="1024" viewBox="0 0 768 1024">
    <rect width="768" height="1024" fill="${painted ? tint : PAPER}"/>
    <rect x="36" y="36" width="696" height="952" fill="none" stroke="#777" stroke-width="3" stroke-dasharray="12 9"/>
    <g stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${draw((color) => (painted ? color : PAPER))}</g>
</svg>`;

for (const [name, draw] of Object.entries(COVERS)) {
    for (const painted of [false, true]) {
        const file = `${OUT}/${name}_cover${painted ? '_painted' : ''}.webp`;
        await sharp(Buffer.from(svg(draw, painted, COVER_TINT[name]))).webp({ quality: 88 }).toFile(file);
        console.log(file);
    }
}

// Tech tiles for tools without a ready-made logo
for (const [name, label, color, size] of [['pylogo', 'PY', '#a9d8f5', 58], ['pptlogo', 'PPT', '#f7b0a1', 44], ['skilllogo', 'SKILL', '#d9cff2', 32], ['mdlogo', 'MD', '#b5e2b0', 52]]) {
    for (const painted of [false, true]) {
        const file = `${OUT}/${name}${painted ? '_painted' : ''}.webp`;
        await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect x="6" y="6" width="116" height="116" rx="16" fill="${painted ? color : '#f2f2f2'}" stroke="${painted ? INK : '#8a8a8a'}" stroke-width="5"/>
            <text x="64" y="${64 + size * 0.36}" font-family="Arial, sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" fill="${painted ? INK : '#8a8a8a'}">${label}</text></svg>`)).webp({ quality: 92 }).toFile(file);
        console.log(file);
    }
}

// Studio screens with a real picture inside: [width, height, screenshot, crop position]
const SHOTS = {
    screen_flowboard: [810, 600, 'flowboard_screen'],
    screen_ledger: [810, 600, 'ledger_screen'],
    screen_recall: [810, 600, 'recall_screen'],
    screen_ppt: [960, 600, 'ppt_case'],
    screen_recall_video: [810, 600, 'recall_demo_frame', true, '#f7f3e6'],
    screen_paradise: [810, 600, 'paradise_frame', true],
};
for (const [name, [w, h, source, isVideo, band]] of Object.entries(SHOTS)) {
    for (const painted of [false, true]) {
        const file = `public/textures/studio/${name}${painted ? '_painted' : ''}.webp`;
        // Whole picture for the slide, top-left part of the page for the apps (still readable when small)
        let shot = sharp(`scripts/assets/${source}.webp`).resize(w - 60, h - 60, band || name === 'screen_ppt' ? { fit: 'contain', background: band || '#fdfcf8' } : { fit: 'cover', position: isVideo ? 'centre' : 'left top' });
        if (!painted) shot = shot.grayscale().linear(0.82, 34);
        await sharp({ create: { width: w, height: h, channels: 3, background: PAPER } })
            .composite([{ input: await shot.png().toBuffer(), left: 30, top: 30 }, { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="28" y="28" width="${w - 56}" height="${h - 56}" fill="none" stroke="${INK}" stroke-width="5"/>${isVideo ? `<circle cx="${w / 2}" cy="${h / 2}" r="74" fill="#fff" fill-opacity="0.88" stroke="${INK}" stroke-width="6"/><path d="M${w / 2 - 22} ${h / 2 - 38} l66 38 l-66 38 z" fill="${painted ? '#f2705c' : '#9a9a9a'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` : ''}</svg>`), left: 0, top: 0 }])
            .webp({ quality: 88 }).toFile(file);
        console.log(file);
    }
}

// Drawn studio screens, incl. the empty slots: [width, height, drawing]
const SCREENS = {
    screen_design: [960, 600, (c) => `
        ${[150, 270, 390].map((y, i) => `<rect x="110" y="${y}" width="740" height="88" rx="12" fill="${c(i === 1 ? '#fbe6df' : '#ffffff')}"/><circle cx="160" cy="${y + 44}" r="20" fill="${c(i === 1 ? '#f2705c' : '#8ccfb0')}"/><path d="M210 ${y + 44} h230" fill="none"/>`).join('')}
        <rect x="690" y="288" width="130" height="52" rx="12" fill="${c('#b9a7e6')}"/><path d="M725 314 a18 18 0 1 1 8 15 M724 300 v15 h15 M765 314 h30" fill="none" stroke-width="5"/>
        <path d="M110 105 h260" fill="none"/>`],
    screen_video: [810, 600, (c) => `
        <rect x="150" y="110" width="510" height="310" rx="24" fill="${c('#ffd9d2')}"/>
        <path d="M360 195 l120 70 l-120 70 z" fill="${c('#f2705c')}"/>
        <path d="M150 490 h510" fill="none"/><circle cx="330" cy="490" r="14" fill="${c('#f2705c')}"/>`],
    screen_post: [960, 600, (c) => `
        <rect x="130" y="110" width="280" height="240" fill="${c('#a9d8f5')}"/>
        <path d="M130 350 l90 -110 l65 70 l50 -50 l75 90 z" fill="${c('#b5e2b0')}"/><circle cx="350" cy="170" r="24" fill="${c('#ffd35c')}"/>
        <path d="M470 130 h360 M470 190 h360 M470 250 h270 M470 330 h360 M130 420 h700 M130 480 h520" fill="none"/>`],
    screen_reel: [500, 950, (c) => `
        <circle cx="250" cy="400" r="120" fill="${c('#b9f0ea')}"/><path d="M215 335 l105 65 l-105 65 z" fill="${c('#ff7a9a')}"/>
        <path d="M90 760 h230 M90 810 h160" fill="none"/>
        <path d="M400 790 c-70 -50 -45 -100 0 -65 c45 -35 70 15 0 65 z" fill="${c('#ff7a9a')}"/>`],
};

for (const [name, [w, h, draw]] of Object.entries(SCREENS)) {
    for (const painted of [false, true]) {
        const file = `public/textures/studio/${name}${painted ? '_painted' : ''}.webp`;
        await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
            <rect width="${w}" height="${h}" fill="${PAPER}"/>
            <rect x="26" y="26" width="${w - 52}" height="${h - 52}" fill="none" stroke="#777" stroke-width="4"/>
            <g stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${draw((color) => (painted ? color : PAPER))}</g>
        </svg>`)).webp({ quality: 88 }).toFile(file);
        console.log(file);
    }
}

// ---------------------------------------------------------------- About room
const about = 'public/textures/about';
const save = async (markup, file, layers = []) => {
    await sharp(Buffer.from(markup)).composite(layers).webp({ quality: 90 }).toFile(file);
    console.log(file);
};
const root = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

// Blank certificates and VIEW button: label, count and "VIEW" are drawn in 3D on top
for (const painted of [false, true]) {
    const suffix = painted ? '_painted' : '';
    for (const [name, tint, accent] of [['SOTY', '#fff1cf', '#e0a52b'], ['SOTD', '#ffe3dc', '#e0705c'], ['SOTM', '#dff0fb', '#3d8fd1'], ['FEATURED', '#e4f4e0', '#5aa453']]) {
        const ink = painted ? accent : INK;
        const leaves = [-1, 1].map((side) => [20, 45, 70, 95, 120].map((deg) => {
            const a = (deg * Math.PI) / 180;
            const x = 600 + side * Math.sin(a) * 205;
            const y = 440 + Math.cos(a) * 205;
            return `<ellipse cx="${x}" cy="${y}" rx="34" ry="14" transform="rotate(${side * (55 - deg)} ${x} ${y})" fill="${painted ? tint : '#fff'}"/>`;
        }).join('')).join('');
        await save(root(1200, 880, `
            <rect width="1200" height="880" fill="${painted ? tint : '#f4f2ec'}"/>
            <g fill="none" stroke="${ink}"><rect x="30" y="30" width="1140" height="820" stroke-width="8"/><rect x="52" y="52" width="1096" height="776" stroke-width="3"/>
            <path d="M52 120 q68 0 68 -68 M1148 120 q-68 0 -68 -68 M52 760 q68 0 68 68 M1148 760 q-68 0 -68 68" stroke-width="5"/></g>
            <g stroke="${ink}" stroke-width="5">${leaves}</g>`), `${about}/${name}${suffix}.webp`);
    }
    await save(root(894, 208, `<rect width="894" height="208" fill="${painted ? '#ffe6b0' : '#f4f2ec'}"/>
        <rect x="12" y="12" width="870" height="184" fill="none" stroke="${INK}" stroke-width="7"/><rect x="26" y="26" width="842" height="156" fill="none" stroke="${INK}" stroke-width="2"/>`), `${about}/button${suffix}.webp`);
}

// Avatar: the GitHub profile picture (saved copy) in a hand-drawn round frame, resting on a cloud
const portrait = await sharp('scripts/assets/github_avatar.jpg').resize(460, 460)
    .composite([{ input: Buffer.from(root(460, 460, '<circle cx="230" cy="230" r="226" fill="#fff"/>')), blend: 'dest-in' }]).png().toBuffer();
const frame = `<circle cx="600" cy="255" r="228" fill="none" stroke="${INK}" stroke-width="9"/><path d="M372 270 a229 233 0 0 1 452 -52" fill="none" stroke="${INK}" stroke-width="4"/>`;
const cloud = `<g transform="translate(54 213) scale(1 0.7)"><path d="M250 610 q-120 0 -120 -90 q0 -85 100 -85 q20 -95 130 -85 q70 -60 150 10 q90 -50 170 15 q100 -35 150 55 q130 -5 130 90 q0 90 -120 90 z" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M300 520 q40 -50 95 -25 M620 500 q50 -45 100 -10 M800 560 q45 -35 85 -5" fill="none" stroke="#999" stroke-width="4"/></g>`;
await save(root(1200, 655, ''), `${about}/awatarnachmurce.webp`, [
    { input: portrait, left: 370, top: 25 },
    { input: Buffer.from(root(1200, 655, frame)), left: 0, top: 0 },
    { input: Buffer.from(root(1200, 655, cloud)), left: 0, top: 0 },
]);

// Bachelor island: the original floating island with a graduation cap on books
const bare = await sharp(`${about}/uowyspa.webp`).composite([{ input: Buffer.from(root(1372, 686, '<path d="M440 60 h475 v200 h-475 z"/>')), blend: 'dest-out' }]).png().toBuffer();
await save(root(1372, 686, ''), `${about}/bachelor_island.webp`, [
    { input: bare, left: 0, top: 0 },
    { input: Buffer.from(root(1372, 686, `<g fill="#fff" stroke="${INK}" stroke-width="5">
        <rect x="455" y="270" width="450" height="58" rx="8"/><path d="M480 270 v58 M500 285 h380 M500 312 h380"/>
        <rect x="490" y="216" width="380" height="54" rx="8"/><path d="M515 216 v54 M535 234 h310"/>
        <path d="M585 135 v62 q95 48 190 0 v-62 z"/><path d="M680 62 L880 128 L680 196 L480 128 z"/>
        <path d="M680 128 L835 150 V212" fill="none"/><path d="M835 212 l-14 44 h28 z"/></g>`)), left: 0, top: 0 },
]);
