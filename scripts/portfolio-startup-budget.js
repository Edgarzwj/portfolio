import { statSync } from 'node:fs';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { entranceTextures } from '../src/config/texturePreloadList.js';

function chunkClosure(roots, bundle) {
    const visited = new Set();
    function visit(chunk) {
        if (chunk?.type !== 'chunk' || visited.has(chunk)) return;
        visited.add(chunk);
        chunk.imports.forEach(file => visit(bundle[file]));
    }
    roots.forEach(visit);
    return [...visited];
}

export function portfolioStartupBudget() {
    let publicDir;
    return {
        name: 'portfolio-startup-budget',
        apply: 'build',
        configResolved(config) { publicDir = config.publicDir; },
        generateBundle(_options, bundle) {
            const chunks = Object.values(bundle).filter(item => item.type === 'chunk');
            const find = suffix => chunks.find(chunk => Object.keys(chunk.modules).some(
                id => id.replaceAll('\\', '/').endsWith(suffix),
            ));
            const entrance = find('/canvas/Experience.jsx');
            const corridor = find('/corridor/InfiniteCorridorManager.jsx');
            if (!entrance || !corridor) {
                this.error(`Keep the entrance and corridor in separate load stages. Found: ${chunks.map(chunk => chunk.name).join(', ')}`);
            }

            const initial = chunkClosure([...chunks.filter(chunk => chunk.isEntry), entrance], bundle);
            const startupFiles = initial.flatMap(chunk => Object.keys(chunk.modules));
            if (startupFiles.some(file => /\/canvas\/(corridor|rooms)\//.test(file.replaceAll('\\', '/')))) {
                this.error('The initial 3D stage must not statically import the corridor or the rooms.');
            }

            const corridorFiles = chunkClosure([corridor], bundle).flatMap(chunk => Object.keys(chunk.modules));
            if (corridorFiles.some(file => file.replaceAll('\\', '/').includes('/canvas/rooms/'))) {
                this.error('Load each room when its door is requested.');
            }

            const javascriptBytes = initial.reduce((total, chunk) => total + gzipSync(chunk.code).length, 0);
            if (javascriptBytes > 512 * 1024) this.error('Initial JavaScript exceeds 512 KiB gzipped.');

            for (const touchLayout of [false, true]) {
                const textures = [...new Set(entranceTextures(touchLayout))];
                const bytes = textures.reduce((total, path) => total + statSync(resolve(publicDir, `.${path}`)).size, 0);
                if (textures.length > 28 || bytes > 2 * 1024 * 1024) {
                    this.error('Entrance textures exceed 28 files or 2 MiB. Keep corridor and room assets deferred.');
                }
            }
        },
    };
}
