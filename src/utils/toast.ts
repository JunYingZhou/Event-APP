// utils/ToastUtils.ts
import Toast from 'react-native-toast-message';

type ToastType = 'success' | 'error' | 'info' | 'custom';

class ToastUtils {
  static showSuccess(message: string, subMessage?: string) {
    Toast.show({
      type: 'success',
      text1: message,
      text2: subMessage,
      position: 'top',
      visibilityTime: 3000,
    });
  }

  static showError(message: string, subMessage?: string) {
    Toast.show({
      type: 'error',
      text1: message,
      text2: subMessage,
      position: 'top',
      visibilityTime: 3000,
    });
  }

  static showInfo(message: string, subMessage?: string) {
    Toast.show({
      type: 'info',
      text1: message,
      text2: subMessage,
      position: 'top',
      visibilityTime: 3000,
    });
  }

  static showCustom(message: string) {
    Toast.show({
      type: 'customToast',
      text1: message,
      position: 'top',
      visibilityTime: 3000,
    });
  }

  static hide() {
    Toast.hide();
  }
}

export default ToastUtils;
