import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

/**
 * Lint rules double as architecture guards:
 * - no-magic-numbers: numbers belong in src/config or src/utils/constants
 * - no-restricted-imports: presentational components cannot reach state, services or router hooks
 */

const DUMB_COMPONENT_FILES = [
  'src/components/**/*.{js,jsx}',
  'src/features/*/components/**/*.{js,jsx}',
];
const MAGIC_NUMBER_EXEMPT_FILES = [
  'src/config/**',
  'src/utils/constants/**',
  'src/services/mock/fixtures/**',
  '**/*.test.{js,jsx}',
  'src/test/**',
];

export default [
  { ignores: ['dist', 'coverage', 'node_modules'] },
  js.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      // JSX identifiers (components) count as used
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^_' }],
      'no-console': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
      'no-magic-numbers': [
        'error',
        {
          ignore: [0, 1, -1],
          ignoreArrayIndexes: true,
          ignoreDefaultValues: true,
          enforceConst: true,
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['../../*'], message: 'Use the @/ alias instead of deep relative imports.' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.jsx'],
    rules: {
      'react-refresh/only-export-components': [
        'error',
        { allowConstantExport: true, extraHOCs: ['createIcon'] },
      ],
    },
  },
  {
    files: DUMB_COMPONENT_FILES,
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['../../*'], message: 'Use the @/ alias instead of deep relative imports.' },
            {
              group: ['@/services', '@/services/*', '**/state', '**/state/*'],
              message:
                'Presentational components receive data via props. Move this to a container.',
            },
          ],
          paths: [
            {
              name: 'react-router',
              importNames: [
                'useNavigate',
                'useLocation',
                'useParams',
                'useSearchParams',
                'useBlocker',
              ],
              message: 'Router hooks belong in containers. Pass callbacks via props.',
            },
          ],
        },
      ],
    },
  },
  { files: MAGIC_NUMBER_EXEMPT_FILES, rules: { 'no-magic-numbers': 'off' } },
  {
    files: ['*.config.js', 'src/test/**', '**/*.test.{js,jsx}'],
    languageOptions: { globals: { ...globals.node, ...globals.vitest } },
  },
];
