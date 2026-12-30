/**
 * AI 接口类型：翻译、查订单、文学分析。
 * 与 aiApi 模块各方法一一对应；拦截器已剥离 { code, data, message }，Result 只描述 data 本体。
 */

// ====== 翻译 ======

/** POST /ai/translate 入参 */
export interface PostAiTranslateParams {
  /** 目标语言 */
  language: string
  /** 原文 */
  text: string
}

/** POST /ai/translate 出参：初译 + 润色 */
export interface PostAiTranslateResult {
  /** 初译译文 */
  translation: string
  /** 润色译文；未走润色时为空串 */
  polished: string
}

// ====== 结构化回复（订单 / 文学 / 追问） ======

/** 订单查询结构化回复 */
export interface AiOrderReply {
  kind: 'order'
  /** 订单编号 */
  orderId: string
  /** 订单状态文案 */
  status: string
  /** 面向用户的 Markdown 正文 */
  markdown: string
}

/** 文学/文档分析结构化回复 */
export interface AiLiteraryReply {
  kind: 'literary'
  /** 包含子串 Gatsby 的行数（同行多次只计 1） */
  gatsbyLineCount: number
  /** 第一个包含 Daisy 的行号；未找到时可能省略 */
  daisyFirstLine?: number
  /** 两句中性语言概要 */
  summary: string
  /** 面向用户的 Markdown 正文 */
  markdown: string
}

/** 缺参追问结构化回复 */
export interface AiClarifyReply {
  kind: 'clarify'
  /** 向用户追问的简短问题 */
  question: string
}

/** Agent 最终结构化回复（三选一） */
export type AiAgentStructuredResponse =
  | AiOrderReply
  | AiLiteraryReply
  | AiClarifyReply

/** 查订单 / 文学分析共用出参形状 */
export interface AiAgentResult {
  /** 结构化对象；未产出时为 null */
  structuredResponse: AiAgentStructuredResponse | null
  /** 可直接展示的文本（优先 markdown） */
  agentOutput: string
}

// ====== 查订单 ======

/** POST /ai/query-order 入参 */
export interface PostAiQueryOrderParams {
  /** 用户原问题（含订单号时可直接查） */
  content: string
}

/** POST /ai/query-order 出参 */
export type PostAiQueryOrderResult = AiAgentResult

// ====== 文学分析 ======

/** POST /ai/literary-analysis 入参 */
export interface PostAiLiteraryAnalysisParams {
  /** 用户原问题（含文档 URL/路径时可直接分析） */
  content: string
}

/** POST /ai/literary-analysis 出参 */
export type PostAiLiteraryAnalysisResult = AiAgentResult
