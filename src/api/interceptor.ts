/**
 * axios 全局拦截器：baseURL、超时，并按 Python 约定剥离 { code, data, message }。
 * AI 等长耗时接口可在单次请求里覆盖 timeout。
 */
import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { Message } from '@arco-design/web-vue';

// ====== 类型定义 ======

/** 后端统一信封；业务层只消费 data */
interface ApiEnvelope<T = unknown> {
  code: number
  data: T | null
  message: string
}

// ====== 常量 / 配置 ======

/** 与后端 SUCCESS_CODE 对齐，200 表示业务成功 */
const SUCCESS_CODE = 200;

// 接口前缀来自环境变量（develop：/api + Vite 代理；production：见 .env.production）
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
axios.defaults.timeout = 30_000;

/**
 * 判断响应体是否为统一信封。静态资源等非 JSON 接口不走这套结构。
 * @param body axios 解析后的响应体
 */
function isApiEnvelope (body: unknown): body is ApiEnvelope {
  if (!body || typeof body !== 'object') {
    return false;
  }

  const record = body as Record<string, unknown>;
  return (
    typeof record.code === 'number' &&
    typeof record.message === 'string' &&
    'data' in record
  );
}

axios.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response: AxiosResponse) => {
    const body = response.data;
    // 非信封响应保持原样，避免误伤静态文本等接口
    if (!isApiEnvelope(body)) {
      return response;
    }

    if (body.code === SUCCESS_CODE) {
      // 业务层只拿 data，与 Result 类型对齐
      response.data = body.data;
      return response;
    }

    const failMessage = body.message || '请求失败';
    Message.error(failMessage);
    return Promise.reject(new Error(failMessage));
  },
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      '网络请求失败';
    Message.error(message);
    return Promise.reject(error);
  }
);
