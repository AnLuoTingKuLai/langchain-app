# langchain-app

Vue 3 翻译助手前端：通过 HTTP 调用 Nest AI 服务完成翻译、查订单、文学分析。

## 技术栈

| 端 | 技术 |
|----|------|
| 前端 | Vue 3 + Vite + Arco Design Vue + Pinia + Axios + Less |
| 后端 | NestJS + LangChain + LangGraph |
| 本地 AI | Ollama + `deepseek-r1:8b` |

## 仓库

| 项目 | 地址 |
|------|------|
| 前端 | https://github.com/AnLuoTingKuLai/langchain-app |
| 服务端 | https://github.com/AnLuoTingKuLai/nest-ai |

后端默认监听 `http://localhost:3388`。

## 页面

| 页面 | 路径 | 调用接口 | 说明 |
|------|------|----------|------|
| 翻译 | `/translate` | `POST /api/ai/translate` | 初译；长文再润色，双栏展示 |
| 工具调用 | `/toolCall` | `POST /api/ai/query-order` / `POST /api/ai/literary-analysis` | 查订单或文学/文档分析 |

## 启动

需先启动后端 [nest-ai](https://github.com/AnLuoTingKuLai/nest-ai)（默认端口 `3388`），并确保本机 Ollama 已拉取 `deepseek-r1:8b`。

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3366](http://localhost:3366)。

| 环境 | 文件 | 说明 |
|------|------|------|
| 测试 | `.env.develop` | `VITE_API_BASE_URL=/api`，Vite 代理到 `API_PROXY_TARGET` |
| 正式 | `.env.production` | `VITE_API_BASE_URL=/api`（按部署修改） |

`npm run dev` 使用 `vite --mode develop`：浏览器请求 `/api/ai/*`，开发服务器去掉 `/api` 后转发到 Nest（`/ai/*`）。

## 其他命令

```bash
npm run build        # 类型检查并构建（production）
npm run preview      # 预览构建结果
npm run type-check   # 只做类型检查
npm run lint         # ESLint
```
