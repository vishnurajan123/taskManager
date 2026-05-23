import axios, { InternalAxiosRequestConfig } from 'axios';
import { StorageKey } from '../constants/Storage';
import Config from 'react-native-config';
import { getUniqueId } from 'react-native-device-info';
import { authStorage } from './storage';

export const Service = axios.create({
  baseURL: Config.API_BASE_URL,
  timeout: 60000,
});

Service.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const uniqueId = await getUniqueId();

    const token = authStorage.getString(StorageKey.AUTH_ACCESS_TOKEN);

    config.headers.set('Accept', '*/*');
    config.headers.set('device-id', uniqueId);
    config.headers.set('app-type', 'mobile');

    // Automatically use multipart/form-data whenever the body is FormData
    if (config.data instanceof FormData) {
      config.headers.set('Content-Type', 'multipart/form-data');
    }

    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
  },
  (error: any) => Promise.reject(error),
);
