import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { baseURL, headers } from '../networking/config';
import { networkService } from './NetworkService';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const resInterceptor = {
    onFulfill: (response: AxiosResponse) => {
      console.log('Response fulfilled:', response.status, response.data);
      return response.data;
    },
    onReject: (error: AxiosError) => {
      console.error('Response rejected:', error);
      const errorResponse = {
        message: error.message,
        status: error.response?.status,
        data: error,
      };
      console.log('失败', error, errorResponse)
      // if (error.code === 'ECONNABORTED') {
      //   errorResponse.message = 'Request timed out';
      // } else if (error.response) {
      //   errorResponse.message = `Server error: ${error.response.status}`;
      // } else if (error.request) {
      //   errorResponse.message = 'Network error: No response received';
      // } else if (errorResponse.status === 401){
      //   console.log('need to redirect')
      //   AsyncStorage.removeItem('token')
      // }else {
      //   errorResponse.message = error.message;
      // }

      if(errorResponse.status === 401) {
        console.log('need to redirect')
        AsyncStorage.removeItem('token')
      }
  
      return Promise.reject(errorResponse);
    },
};