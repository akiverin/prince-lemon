import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import importPlugin from 'eslint-plugin-import';
import prettier from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import react from 'eslint-plugin-react';
import sonarjs from 'eslint-plugin-sonarjs';

export default [
  {
    ignores: ['node_modules', 'dist'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        process: 'readonly',
        Atomics: 'readonly',
        SharedArrayBuffer: 'readonly',
        NodeJS: true,
      },
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        createDefaultProgram: true,
      },
    },
    settings: {
      'import/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx', '.scss', '.svg', '.png', '.jpg'],
      },
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
      },
      'import/external-module-folders': ['node_modules', 'node_modules/@types'],
      react: {
        version: 'detect',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      import: importPlugin,
      prettier: prettier,
      react: react,
      sonarjs: sonarjs,
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tseslint.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...prettierConfig.rules,
      'sonarjs/no-duplicate-string': [
        'error',
        { ignoreStrings: 'always-single-line,never-multi-line,flex-start,flex-end' },
      ],
      'sonarjs/cognitive-complexity': ['error', 17],
      'padding-line-between-statements': [
        'warn',
        { blankLine: 'always', prev: ['const', 'let'], next: '*' },
        { blankLine: 'always', prev: '*', next: 'return' },
        { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
      ],
      'max-nested-callbacks': 'warn',
      curly: ['error', 'all'],
      'no-alert': 'error',
      'no-console': 'warn',
      'no-redeclare': 'error',
      'no-var': 'error',
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          alphabetize: { order: 'asc' },
          'newlines-between': 'always',
          pathGroups: [
            {
              pattern: './**/*.scss',
              group: 'sibling',
              position: 'after',
            },
          ],
        },
      ],
      'import/no-cycle': 'warn',
      'import/default': 'off',
      'import/no-named-as-default': 'off',
      'no-template-curly-in-string': 'error',
      'prefer-destructuring': 'off',
      'prefer-const': 'error',
      'prefer-arrow-callback': 'error',
      'prettier/prettier': 'error',
      'react/jsx-uses-react': 'error',
      'react/jsx-uses-vars': 'error',
      'react/jsx-no-target-blank': 'off',
      'react/no-array-index-key': 'warn',
      'react/prefer-stateless-function': 'error',
      'react/display-name': 'off',
      'react/no-danger': 'error',
      'react/no-unused-prop-types': 'error',
      'react/no-multi-comp': 'error',
      'react/jsx-no-bind': [
        'error',
        {
          ignoreDOMComponents: true,
          ignoreRefs: true,
          allowArrowFunctions: false,
          allowFunctions: false,
          allowBind: false,
        },
      ],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/camelcase': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-useless-constructor': 'error',
      '@typescript-eslint/no-restricted-imports': [
        'warn',
        {
          name: 'mobx-react-lite',
          importNames: ['useLocalStore'],
          message: 'import from hooks/useLocalStore',
        },
      ],
    },
  },
  // Правила для слоя pages
  {
    files: ['src/pages/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['app/*', '**/app/*'],
              message: 'Импорт в pages из app запрещен',
            },
          ],
        },
      ],
    },
  },
  // Правила для слоя widgets
  {
    files: ['src/widgets/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['app/*', 'pages/*', '**/app/*', '**/pages/*'],
              message: 'Импорт в widgets из вышестоящих слоев запрещен',
            },
          ],
        },
      ],
    },
  },
  // Правила для слоя features
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['app/*', 'pages/*', 'widgets/*', '**/app/*', '**/pages/*', '**/widgets/*'],
              message: 'Импорт в features из вышестоящих слоев запрещен',
            },
          ],
        },
      ],
    },
  },
  // Правила для слоя contexts
  {
    files: ['src/contexts/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                'app/*',
                'pages/*',
                'widgets/*',
                'features/*',
                '**/app/*',
                '**/pages/*',
                '**/widgets/*',
                '**/features/*',
              ],
              message: 'Импорт в contexts из вышестоящих слоев запрещен',
            },
          ],
        },
      ],
    },
  },
  // Правила для слоя entities
  {
    files: ['src/entities/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                'app/*',
                'pages/*',
                'widgets/*',
                'features/*',
                'contexts/*',
                '**/app/*',
                '**/pages/*',
                '**/widgets/*',
                '**/features/*',
                '**/contexts/*',
              ],
              message:
                'Импорт в entities из вышестоящих слоев запрещен (разрешены только shared и кросс-импорты entities)',
            },
          ],
        },
      ],
    },
  },
  // Правила для слоя shared
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                'app/*',
                'pages/*',
                'widgets/*',
                'features/*',
                'contexts/*',
                'entities/*',
                '**/app/*',
                '**/pages/*',
                '**/widgets/*',
                '**/features/*',
                '**/contexts/*',
                '**/entities/*',
              ],
              message:
                'Слой shared не должен импортировать из бизнес-слоев (только внутренние импорты shared разрешены)',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.tsx'],
    rules: {
      'react/prop-types': 'off',
    },
  },
  {
    files: ['e2e/**/__mocks__/**/*.ts', 'e2e/tests/**/*.spec.ts', 'tests/**/*.test.{ts,tsx}'],
    rules: {
      'sonarjs/no-duplicate-string': 'off',
    },
  },
  // Правила для автогенерированных файлов
  {
    files: ['src/entities/generated/**/*.ts'],
    rules: {
      'sonarjs/no-duplicate-string': 'off',
      'sonarjs/cognitive-complexity': 'off',
      'no-redeclare': 'off',
    },
  },
];
