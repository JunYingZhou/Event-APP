// src/store/index.js
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 定义 Store 的类型（可选，推荐使用 TypeScript）
interface State {
  user: { name: string; id: number } | null;
  setUser: (user: { name: string; id: number } | null) => void;
  clearUser: () => void;
}

// 创建 Store 并结合 AsyncStorage
const useUserStore = create<State>((set) => ({
  user: {
    'id': 1,
    'name': 'test'
  }, // 初始状态

  // 设置用户并持久化到 AsyncStorage
  setUser: async (user) => {
    set({ user });
    try {
      await AsyncStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      console.error('Failed to save user to AsyncStorage:', error);
    }
  },

  // 清除用户并从 AsyncStorage 中移除
  clearUser: async () => {
    set({ user: null });
    try {
      await AsyncStorage.removeItem('user');
    } catch (error) {
      console.error('Failed to remove user from AsyncStorage:', error);
    }
  },
}));

// 初始化时从 AsyncStorage 加载数据
const initializeStore = async () => {
  try {
    const userData = await AsyncStorage.getItem('user');
    if (userData) {
        useUserStore.setState({ user: JSON.parse(userData) });
    }
  } catch (error) {
    console.error('Failed to load user from AsyncStorage:', error);
  }
};

// 执行初始化
initializeStore();

export default useUserStore;