import { createMMKV } from 'react-native-mmkv';

export const userStorage = createMMKV({ id: 'user-storage' });
export const authStorage = createMMKV({ id: 'auth-storage' });
