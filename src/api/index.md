# src/api

HTTP 封装目录（参考 web-admin-movie-engine）：

- `axios.ts`：get / post 便捷方法
- `interceptor.ts`：baseURL、超时与错误提示
- `modules/aiApi.ts`：Nest AI 接口（translate / query-order / literary-analysis）
- `types/aiApi.ts`：上述接口入参出参类型

环境变量：`VITE_API_BASE_URL`（默认 `http://localhost:3333`）。
