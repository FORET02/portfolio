import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://foret02.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // 작은 파일도 따로 내보냅니다. 페이지 안에 끼워 넣은 스크립트는 실행을 막아 두었기 때문입니다.
  vite: { build: { assetsInlineLimit: 0 } }
});
