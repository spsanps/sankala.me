module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  // Design prototypes are standalone classic-script studies, not site source.
  // public/paper-robots is the archived Paper Robots site, a build copied from the paper-robots-site repo: lint it there.
  ignorePatterns: ['dist', '.eslintrc.cjs', 'design/prototypes', 'public/paper-robots'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // Content-heavy site: raw quotes/apostrophes in JSX prose are fine.
    'react/no-unescaped-entities': 'off',
    // PropTypes aren't used in this codebase.
    'react/prop-types': 'off',
  },
}
