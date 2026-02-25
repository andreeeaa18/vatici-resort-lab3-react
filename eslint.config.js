import js from '@eslint/js';
import pluginReact from 'eslint-plugin-react';

export default [
  js.configs.recommended,
  {
    ...pluginReact.configs.flat.recommended,
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      ...pluginReact.configs.flat.recommended.rules,
      'react/prop-types': 'off',
    },
  },
];
