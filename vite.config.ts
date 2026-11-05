import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // 与 axios baseURL 一致；开发态把此前缀代理到 Nest
  const apiBaseUrl = env.VITE_API_BASE_URL || '/api';
  const apiProxyTarget = env.API_PROXY_TARGET || 'http://localhost:3388';

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true
        }
      }
    },
    server: {
      port: 3366,
      // 测试环境：/api/ai/* → Nest /ai/*（去掉 /api 前缀）
      proxy: {
        [apiBaseUrl]: {
          target: apiProxyTarget,
          changeOrigin: true,
          rewrite: (path) => path.replace(new RegExp(`^${apiBaseUrl}`), '')
        }
      }
    }
  };
});
