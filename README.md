# my-langchain-app

Vue 3 前端 demo：通过 HTTP 调用 Nest AI 服务完成翻译、查订单、文学分析。

LangChain / LangGraph 与模型密钥已迁到后端，本仓库只负责页面与请求。后端仓库：[my-nest-demo](https://github.com/AnLuoTingKuLai/my-nest-demo)（默认监听 `http://localhost:3333`）。

## 系统说明

Vue 3 + Vite + TypeScript。路由用 Vue Router，状态用 Pinia，UI 用 [Arco Design Vue](https://arco.design/vue/docs/start)，HTTP 用 axios。

| 页面 | 路径 | 调用接口 | 做什么 |
|------|------|----------|--------|
| 翻译 | `/translate` | `POST /ai/translate` | 初译；长文再润色，双栏展示 |
| 工具调用 | `/toolCall` | `POST /ai/query-order` 或 `POST /ai/literary-analysis` | 按示例类型查订单或做文学/文档分析 |

```text
src/
├── api/           # axios 封装；modules/aiApi 对接 Nest AI
├── views/         # 翻译页、工具调用页
├── router/        # 路由
├── store/         # Pinia
└── main.ts        # 注册 Arco、Pinia、路由
```

## 启动

需要 Node.js，并先启动后端 [my-nest-demo](https://github.com/AnLuoTingKuLai/my-nest-demo)（默认端口 `3333`）。模型与密钥在后端配置，前端只需指向服务地址。

```bash
npm install
```

两个环境文件的字段相同，以仓库根目录的 `.env` 为准。`.env` 可以提交；本机覆盖写在 `.env.develop`（已在 `.gitignore`，不要提交）。

| 变量 | 说明 |
|------|------|
| `VITE_API_BASE_URL` | Nest 根地址，默认 `http://localhost:3333` |

克隆后如需本机覆盖，把 `.env` 复制为 `.env.develop` 再改值。`npm run dev` 是 `vite --mode develop`，会同时读取这两个文件，同名变量以 `.env.develop` 为准。`npm run build` 与 `npm run preview` 不加载 `.env.develop`。

启动开发服务器：

```bash
npm run dev
```

浏览器打开 [http://localhost:5173](http://localhost:5173)。根路径会进入翻译页。

文学分析示例会拉取后端静态文件 `http://localhost:3333/great-gatsby-excerpt.txt`（`my-nest-demo/public/`），只需 Nest 已启动。

## 其他命令

```bash
npm run build        # 类型检查并构建
npm run preview      # 预览构建结果
npm run type-check   # 只做类型检查
npm run lint         # ESLint
```
