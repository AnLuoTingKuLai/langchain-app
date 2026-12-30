/**
 * HTTP 封装：基于 axios 的 get / post 便捷方法。
 * 拦截器已剥离 { code, data, message }，这里返回的 data 即为业务数据。
 */
import type { AxiosRequestConfig, AxiosResponse } from 'axios';
import axios from 'axios';

/**
 * GET 请求，返回响应 data。
 * @param url 接口路径
 * @param config axios 配置（含 params）
 */
async function get<T = unknown> (url: string, config?: AxiosRequestConfig) {
  const res: AxiosResponse<T> = await axios.get<T>(url, config);
  return res.data;
}

/**
 * POST 请求，返回响应 data。
 * @param url 接口路径
 * @param data 请求体
 * @param config axios 配置
 */
async function post<T = unknown, D = unknown> (
  url: string,
  data?: D,
  config?: AxiosRequestConfig<D>
) {
  const res: AxiosResponse<T> = await axios.post<T>(url, data, config);
  return res.data;
}

export default {
  get,
  post
};
