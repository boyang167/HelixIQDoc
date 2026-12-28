import { defineConfig } from 'astro/config';

/**
 * 本地 dev 用根路径；生产构建带 /HelixIQDoc 前缀，便于按项目页部署。
 * 站点内链接与静态资源通过 import.meta.env.BASE_URL 拼装。
 */
const PROD_BASE = '/HelixIQDoc';
const isDevCommand = process.argv.includes('dev');

export default defineConfig({
  site: 'https://boyang167.github.io',
  base: isDevCommand ? '/' : PROD_BASE,
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
  },
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
