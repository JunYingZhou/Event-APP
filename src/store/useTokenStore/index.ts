import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { networkService } from '../../networking/index';
interface State {
  token: string;
  setToken: (token: string) => void;
  clearToken: () => void;
}

const useTokenStore = create<State>((set) => ({
  token: '123',

  setToken: async (token: string) => {
    set({ token });
    try {
      await AsyncStorage.setItem('token', JSON.stringify(token));
      networkService.setAccessToken(token);
    } catch (error) {
      console.error('Failed to save token to AsyncStorage:', error);
    }
  },

  clearToken: async () => {
    set({ token: '' });
    try {
      await AsyncStorage.removeItem('token');
      networkService.clearAccessToken();
    } catch (error) {
      console.error('Failed to remove token from AsyncStorage:', error);
    }
  },
}));

const initializeTokenStore = async () => {
  try {
    const storedToken = await AsyncStorage.getItem('token');
    if (storedToken) {
      useTokenStore.setState({ token: JSON.parse(storedToken) });
    }
  } catch (error) {
    console.error('Failed to load token from AsyncStorage:', error);
  }
};

initializeTokenStore();

export default useTokenStore;
