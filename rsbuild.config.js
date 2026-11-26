import { defineConfig } from '@rsbuild/core';
import Symfony from '@symfony/reprise/rsbuild';
import { pluginSass } from '@rsbuild/plugin-sass';

export default defineConfig({
    source: {
        entry: { app: './assets/app.js' },
    },
    plugins: [Symfony(), pluginSass()],
});
