import js from '@eslint/js'
import ts from 'typescript-eslint'
import vue from 'eslint-plugin-vue'
import parser from 'vue-eslint-parser'

export default [
  { ignores: ['.nuxt/**', '.output/**', '.data/**', 'public/**'] },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['**/*.vue'],
    // vue-tsc checks identifiers against Nuxt's generated auto-import types.
    rules: { 'no-undef': 'off' },
    languageOptions: { parser, parserOptions: { parser: ts.parser, extraFileExtensions: ['.vue'] } },
  },
  {
    files: ['app/pages/**/*.vue', 'app/layouts/**/*.vue'],
    rules: { 'vue/multi-word-component-names': 'off' },
  },
]
