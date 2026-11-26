import { createHash } from 'node:crypto';
import { relative } from 'node:path';
import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
import Symfony from '@symfony/reprise/vite';
const require = createRequire(import.meta.url);
const AtomicAssets = require('./vendor/mak/atomic-asset-bundle/Resources/vite/TwigPlugin.js');

export default defineConfig(({ command }) => ({
    base: '/build/',
    optimizeDeps: {
        exclude: ['@symfony/reprise/stimulus'],
    },
    build: {
        rollupOptions: { input: { app: './assets/vite.js' } },
    },
    css: {
        modules: {
            generateScopedName(name, filename) {
                const path = relative(process.cwd(), filename).replaceAll('\\', '/');
                let result = '';
                for (let tier = 0; result.length < 5; tier++) {
                    const salt = Buffer.alloc(4);
                    salt.writeUInt32LE(tier);
                    result += createHash('sha256').update(salt).update(`${path}\0${name}`).digest('base64');
                    result = result.replace(/^\d+/, '').replaceAll('/', '_').replace(/[^A-Za-z0-9_]/g, '').slice(0, 5);
                }
                return result;
            },
        },
    },
    plugins: [AtomicAssets(), Symfony({
        copy: command === 'serve' ? [{
            from: 'templates',
            to: 'templates',
            pattern: /\.(?:png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|otf|pdf|mp4|webm|mp3|wav)$/i,
        }] : [],
        stimulus: {
            controllersJson: 'assets/controllers.json',
            controllersDirs: { '': 'templates' },
        },
    })],
}));
