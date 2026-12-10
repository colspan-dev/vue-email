import antfu from '@antfu/eslint-config'

export default antfu({
  typescript: true,
  vue: true,
}, {
  files: ['packages/components/test/ssr.test.mjs'],
  rules: {
    'antfu/no-import-dist': 'off',
    'test/no-import-node-test': 'off',
  },
})
