// src/networking/NetworkService.ts
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { baseURL, headers } from '../networking/config';
import { resInterceptor } from './interceptors';

interface Config {
  baseURL: string;
  headers: Record<string, string>;
}

interface ResponseInterceptor {
  onFulfill: (response: AxiosResponse) => AxiosResponse | Promise<AxiosResponse>;
  onReject: (error: any) => any;
}

export class NetworkService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL,
      headers,
      timeout: 5000,
    });

    this.client.interceptors.response.use(resInterceptor.onFulfill, resInterceptor.onReject);
  }

  setAccessToken(token: string): void {
    this.client.defaults.headers.common.authorization = `Bearer ${token}`;
  }

  clearAccessToken(): void {
    delete this.client.defaults.headers.common.authorization;
  }

  request<T = any>(config: AxiosRequestConfig & { method: string; url: string }): Promise<T> {
    const { method, url, data, ...restConfig } = config;
    return this.client.request<T>({
      method,
      url,
      data,
      ...restConfig,
    });
  }
}

export const networkService = new NetworkService();