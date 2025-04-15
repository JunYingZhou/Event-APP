import { Config } from 'react-native-config';

export const baseURL = Config.API_BASE_URL;
console.log(baseURL, 'baseURL'); // Log the baseURL for verificatio

export const headers = {
  'Content-Type': 'application/json',
};
