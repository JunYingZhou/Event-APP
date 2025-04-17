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
    console.log('Base URL:', baseURL);  // Log baseURL
    console.log('Headers:', headers);   // Log headers
    this.client = axios.create({
      baseURL, // Ensure baseURL is set correctly
      headers,
      timeout: 5000,
    });
    console.log('NetworkService initialized:', this.client);  // Log baseURL
    this.client.interceptors.response.use(resInterceptor.onFulfill, resInterceptor.onReject);
  }

  setAccessToken(token: string): void {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  clearAccessToken(): void {
    delete this.client.defaults.headers.common['Authorization'];
  }

  request<T = any>(config: AxiosRequestConfig): Promise<T> {
    console.info('Request Config:', config); 
    const { method, url, data, ...restConfig } = config;
    return this.client.request<T>({
      method,
      url,
      data,
      ...restConfig,
    }).catch((error) => {
      if (error.code === 'ECONNABORTED') {
        console.error('Request timed out');
      }
      throw error;  // Rethrow error after logging
    });
  }
}

export const networkService = new NetworkService();
