import { createHash } from 'node:crypto';
import { defineConfig, fontProviders } from 'astro/config';
import { SCRIPT_INICIAL } from './src/lib/tema.ts';

const hash = createHash('sha256').update(SCRIPT_INICIAL).digest('base64');

export default defineConfig({
  site: 'https://pages.uexle.me',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
      scriptDirective: { hashes: [`sha256-${hash}`] },
    },
  },
  fonts: [
    {
      name: 'JetBrains Mono',
      cssVariable: '--fonte',
      provider: fontProviders.local(),
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: [
              './node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
            ],
            weight: '100 800',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
