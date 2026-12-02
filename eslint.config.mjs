import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    'dist/**',
    '.astro/**',
    'node_modules/**',
    '.local-tools/**',
    '.npm-cache/**',
    'coverage/**',
    'design-variants/**',
    'docs/design-references/**',
  ]),
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['src/**/*.{ts,astro}'],
    extends: [tseslint.configs.recommended],
    languageOptions: { globals: globals.browser },
  },
  ...astro.configs.recommended,
  prettier,
]);
