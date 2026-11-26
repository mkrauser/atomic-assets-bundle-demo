# Atomic Assets demo

Symfony demo using AtomicAssetsBundle with either Rsbuild or Vite. Run commands from the project root.

```sh
composer install
npm install
symfony serve -d
```

Use a supported Node version for the installed packages (for example Node 24.11 or later within the 24.x line).

## Choose a builder

| Command | Purpose |
| --- | --- |
| `npm run rsbuild:dev-server` | Rsbuild development server |
| `npm run rsbuild:dev` | One development build |
| `npm run rsbuild:watch` | Development build with watch |
| `npm run rsbuild:build` | Production build |
| `npm run vite:dev` | Vite development server |
| `npm run vite:watch` | Production build with watch |
| `npm run vite:build` | Production build |

Both builders write Reprise metadata to `public/build`; use one at a time. When switching, run the desired builder again. In production, clear Symfony's cache after rebuilding because Reprise caches entrypoints.

## Component assets

Place styles and assets next to the Twig component. For example, `templates/components/Button/index.html.twig` uses:

```twig
{% importModule './button.module.scss' %}
<button class="{{ scope('button') }}">
    <img src="{{ atomic_asset('./sf-logo.png') }}" alt="">
</button>
```

`importModule` registers the stylesheet, `scope` produces its CSS module class, and `atomic_asset` resolves the image through Symfony's asset manifest. The path must be relative to the template.

## Configuration

- `rsbuild.config.js` adds Twig templates to the `app` entry, uses the bundle's Twig loader, and enables Sass and Reprise. Its SHA-256 hash setting matches Symfony's CSS module names.
- `vite.config.js` uses the bundle's Twig plugin and matching CSS module hashing. `assets/vite.js` includes all Twig templates in Vite's module graph. The Reprise Stimulus entry is excluded from Vite dependency pre-bundling.
- `config/packages/mak_atomic_assets.yaml` sets the CSS module hash format. Keep it aligned with both builder configurations. Clear Symfony's cache after changing it.
- `config/packages/reprise.yaml` points Symfony's asset component at `public/build/manifest.json`. The base template renders Reprise's `app` entry.
- Both builders discover Stimulus controllers under `templates`; `assets/stimulus_bootstrap.js` starts Stimulus.

Vite's dev server copies supported colocated assets to `public/build/templates` for Symfony to serve. Restart `vite:dev` after adding or changing one. Production builds emit fingerprinted assets through the Twig plugin.
