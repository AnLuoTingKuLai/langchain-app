# AgentTaskRunner

## 何时使用

当页面需要输入一段自然语言任务、调用返回 `AiAgentResult` 的 Nest Agent 接口，并左右并排展示「AI 返回（Markdown）」与「格式化数据（JSON）」时使用。

## 组件描述

封装了顶部接口说明、任务输入框与提交按钮、错误提示以及双栏结果展示区。

## 用法

```vue
<AgentTaskRunner
  task-name="订单查询"
  endpoint="/ai/query-order"
  description="缺订单号时由后端追问。"
  :default-content="ORDER_EXAMPLE_CONTENT"
  :submit-task="postAiQueryOrder"
/>
```

## API

| 字段 | 类型 | 描述 | 默认值 |
|------|------|------|--------|
| `taskName` | `string` | 任务名称，用于控制台日志标识 | 必填 |
| `endpoint` | `string` | 后端接口路径，展示在顶部说明中 | 必填 |
| `description` | `string` | 接口路径后的补充说明文案 | 必填 |
| `defaultContent` | `string` | 输入框默认填入的任务文案 | 必填 |
| `submitTask` | `(params: { content: string }) => Promise<AiAgentResult>` | 提交任务并调用后端接口的函数 | 必填 |
