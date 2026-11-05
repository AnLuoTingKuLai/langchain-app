/**
 * axios 全局拦截器：baseURL、超时与基础错误处理。
 * AI 等长耗时接口可在单次请求里覆盖 timeout。
 */
import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { Message } from '@arco-design/web-vue';

// 接口前缀来自环境变量（develop：/api + Vite 代理；production：见 .env.production）
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
axios.defaults.timeout = 30_000;

axios.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      '网络请求失败';
    Message.error(message);
    return Promise.reject(error);
  }
);
