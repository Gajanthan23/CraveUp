const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const globals = require('globals');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'docs/*'],
  },
  {
    files: ['jest.setup.js', '**/*.test.{ts,tsx}'],
    languageOptions: {
      globals: globals.jest,
    },
  },
]);
