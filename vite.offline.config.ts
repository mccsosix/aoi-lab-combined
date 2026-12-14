import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

/**
 * 离线版去掉 Google Fonts 外链。
 * 离线版的使用场景是"没网 / 内网电脑"：留着外链不会报错，但浏览器会先等 DNS / 连接超时
 * 才回退到系统字体，内网机器上首屏可能白等好几秒。CSS 里的字体栈本来就有系统字体兜底。
 */
function stripRemoteFonts(): Plugin {
  return {
    name: 'aoi-strip-remote-fonts',
    transformIndexHtml(html) {
      return html.replace(/\s*<link[^>]+(?:fonts\.googleapis\.com|fonts\.gstatic\.com)[^>]*>/g, '');
    },
  };
}

// 离线单文件构建：
// 把全部 JS / CSS / 数据内联进一个 offline/index.html，
// 在任何电脑（无需 Node、无需网络、无需安装任何东西）双击即可在浏览器打开。
// 数据更新后，在开发机上重新运行 `npm run build:offline` 即可重新打包。
// App.tsx 里的 React.lazy 动态 import 会被 viteSingleFile 内联回同一个文件，不会产生额外请求。
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile(), stripRemoteFonts()],
  build: {
    outDir: 'offline',
    emptyOutDir: true,
  },
});
