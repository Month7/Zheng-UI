import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  target: 'node18',
  platform: 'node',
  clean: true,
  // bin 入口需要 shebang；依赖保持外部，由 node_modules 解析
  banner: { js: '#!/usr/bin/env node' }
})
