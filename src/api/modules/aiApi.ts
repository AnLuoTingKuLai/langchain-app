/**
 * AI 接口：翻译、查订单、文学分析。
 * 路径为 /ai/*；完整地址由 VITE_API_BASE_URL（如 /api）拼接，开发态经 Vite 代理到 Nest。
 * 响应信封由拦截器剥离，调用方拿到的是 data 本体。
 */
import type {
  PostAiTranslateParams,
  PostAiTranslateResult,
  PostAiQueryOrderParams,
  PostAiQueryOrderResult,
  PostAiLiteraryAnalysisParams,
  PostAiLiteraryAnalysisResult
} from '@/api/types/aiApi';

import axios from '@/api/axios';

/** LLM 请求可能较久，单独放宽超时，避免被全局 30s 打断 */
const AI_REQUEST_TIMEOUT_MS = 180_000;

/**
 * 翻译：初译 + 润色。
 * @param params language 为目标语；text 为原文
 */
export function postAiTranslate (params: PostAiTranslateParams) {
  return axios.post<PostAiTranslateResult, PostAiTranslateParams>(
    '/ai/translate',
    params,
    { timeout: AI_REQUEST_TIMEOUT_MS }
  );
}

/**
 * 按用户问题查订单状态。
 * @param params content 为用户原问题
 */
export function postAiQueryOrder (params: PostAiQueryOrderParams) {
  return axios.post<PostAiQueryOrderResult, PostAiQueryOrderParams>(
    '/ai/query-order',
    params,
    { timeout: AI_REQUEST_TIMEOUT_MS }
  );
}

/**
 * 按 URL/路径做文学/文档分析。
 * @param params content 为用户原问题
 */
export function postAiLiteraryAnalysis (params: PostAiLiteraryAnalysisParams) {
  return axios.post<PostAiLiteraryAnalysisResult, PostAiLiteraryAnalysisParams>(
    '/ai/literary-analysis',
    params,
    { timeout: AI_REQUEST_TIMEOUT_MS }
  );
}
