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

后端默认监听 `http://localhost:3333`。

## 页面

| 页面 | 路径 | 调用接口 | 说明 |
|------|------|----------|------|
| 翻译 | `/translate` | `POST /ai/translate` | 初译；长文再润色，双栏展示 |
| 工具调用 | `/toolCall` | `POST /ai/query-order` / `POST /ai/literary-analysis` | 查订单或文学/文档分析 |

## 启动

需先启动后端 [nest-ai](https://github.com/AnLuoTingKuLai/nest-ai)（默认端口 `3333`），并确保本机 Ollama 已拉取 `deepseek-r1:8b`。

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:5173](http://localhost:5173)。

| 变量 | 说明 |
|------|------|
| `VITE_API_BASE_URL` | Nest 根地址，默认 `http://localhost:3333` |

环境变量以仓库根目录 `.env` 为准；本机覆盖写在 `.env.develop`（已 gitignore）。`npm run dev` 使用 `vite --mode develop`，同名变量以 `.env.develop` 优先。

## 其他命令

```bash
npm run build        # 类型检查并构建
npm run preview      # 预览构建结果
npm run type-check   # 只做类型检查
npm run lint         # ESLint
```
