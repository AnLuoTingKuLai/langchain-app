# src/api

HTTP 封装目录（参考 web-admin-movie-engine）：

- `axios.ts`：get / post 便捷方法
- `interceptor.ts`：baseURL、超时与错误提示
- `modules/aiApi.ts`：Nest AI 接口（translate / query-order / literary-analysis）
- `types/aiApi.ts`：上述接口入参出参类型

环境变量：

| 变量 | 说明 |
|------|------|
| `VITE_API_BASE_URL` | axios baseURL，接口前缀，如 `/api` |
| `API_PROXY_TARGET` | 仅 `.env.develop`：Vite 代理目标，如 `http://localhost:3388` |

- 测试：`.env.develop`（`npm run dev`）→ 请求 `/api/ai/*`，Vite 去掉 `/api` 后转发 Nest
- 正式：`.env.production`（`npm run build`）
