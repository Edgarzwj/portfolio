/**
 * Copies the runnable single-page demos from their public GitHub repositories into public/demos,
 * so the Studio can open them. Run it again whenever one of those repositories changes:
 *   node scripts/sync_demos.js
 */
import { Buffer } from 'node:buffer';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DEMOS = [
    { repo: 'dagongren-ledger', dir: 'ledger', files: { '打工人小账本.html': 'index.html' } },
    { repo: 'recall', dir: 'recall', files: { 'index.html': 'index.html', 'recall-core.js': 'recall-core.js', 'embed.js': 'embed.js', 'graph.js': 'graph.js' } },
];

const read = async (repo, file, attempt = 1) => {
    const res = await fetch(`https://raw.githubusercontent.com/Edgarzwj/${repo}/HEAD/${encodeURI(file)}`);
    if (res.status >= 500 && attempt < 5) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
        return read(repo, file, attempt + 1);
    }
    if (!res.ok) throw new Error(`${repo}/${file}: HTTP ${res.status}`);
    return Buffer.from(await res.arrayBuffer()).toString('utf8');
};

const RECALL_KEY = 'recall.decisions.v1';
const RECALL_MARKER = '<script src="recall-core.js"></script>';

// Download everything first, so a failed request never leaves a half-updated demo behind
const output = await Promise.all(DEMOS.flatMap(({ repo, dir, files }) => Object.entries(files).map(async ([from, to]) => [path.join('public/demos', dir, to), await read(repo, from)])));

// Recall: the first visit starts with the repository's sample decisions instead of an empty list
const recallPage = output.find(([file]) => file === path.join('public/demos/recall/index.html'));
if (!recallPage[1].includes(RECALL_MARKER)) throw new Error('recall: script tag not found, demo data not added');
recallPage[1] = recallPage[1].replace(RECALL_MARKER, `<script src="demo-data.js"></script>\n${RECALL_MARKER}`);
const sample = JSON.parse(await read('recall', 'examples/sample-decisions.json'));
output.push([path.join('public/demos/recall/demo-data.js'), `if (localStorage.getItem('${RECALL_KEY}') === null) localStorage.setItem('${RECALL_KEY}', JSON.stringify(${JSON.stringify(sample)}));\n`]);

for (const [file, text] of output) {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, text);
    console.log(file);
}
