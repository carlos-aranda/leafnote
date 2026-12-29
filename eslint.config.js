const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

const router = { group: ['expo-router', 'expo-router/*'], message: 'Only screens and src/features/navigation may use the router.' };
const layer = (name, reason) => ({ group: [`@/${name}`, `@/${name}/*`, `**/${name}/*`], message: reason });

/** Stops the files in a folder from importing the given patterns. See docs/development.md. */
const forbid = (files, patterns, ignores = []) => ({
  files,
  ignores,
  rules: { 'no-restricted-imports': ['error', { patterns }] },
});

module.exports = defineConfig([
  globalIgnores(['dist/*', 'android/*', 'ios/*', '.expo/*']),
  expoConfig,
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      // Forbids `value as Type`. `as const` is still allowed.
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
    },
  },
  forbid(
    ['src/model/**'],
    [
      router,
      ...['app', 'features', 'ui', 'db'].map((name) => layer(name, 'The model depends on nothing.')),
    ],
  ),
  forbid(
    ['src/db/**'],
    [
      router,
      ...['app', 'features', 'ui'].map((name) => layer(name, 'The database knows no screens.')),
    ],
  ),
  forbid(
    ['src/ui/**'],
    [
      router,
      ...['app', 'features', 'db', 'model'].map((name) => layer(name, 'src/ui knows no plants.')),
    ],
  ),
  forbid(
    ['src/features/**'],
    [router, layer('app', 'Features do not know which screen uses them.')],
    ['src/features/navigation/**'],
  ),
  forbid(
    ['src/features/navigation/**'],
    [layer('app', 'Features do not know which screen uses them.')],
  ),
]);
