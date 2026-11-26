import { resolve } from 'node:path';
import { defineConfig } from '@rsbuild/core';
import Symfony from '@symfony/reprise/rsbuild';
import { pluginSass } from '@rsbuild/plugin-sass';
import { globSync } from 'glob';
import assetFilename from './vendor/mak/atomic-asset-bundle/Resources/AssetFilename.js';

export default defineConfig({
    source: {
        entry: {
            app: {
                import: [
                    resolve('./assets/app.js'),
                    ...globSync('./templates/**/*.html.twig').map((file) => resolve(file)),
                ],
                html: false,
            },
        },
    },
    output: {
        filename: {
            image: assetFilename(),
            svg: assetFilename(),
        },
        cssModules: {
            localIdentName: '[hash:base64:5]',
        },
    },
    plugins: [Symfony({
        stimulus: {
            controllersJson: 'assets/controllers.json',
            controllersDirs: {
                '': 'templates'
            }
        }
    }), pluginSass()],
    tools: {
        rspack: (config, { appendRules }) => {
            config.output.hashFunction = 'sha256';
            appendRules({
                test: /\.twig$/,
                sideEffects: true,
                loader: resolve(
                    './vendor/mak/atomic-asset-bundle/Resources/webpack/TwigLoader.js',
                ),
            });
            appendRules({
                test: /\.(?:png|jpe?g|gif|svg|webp|avif|ico)$/i,
                sideEffects: true,
            });
        },
    },
});
