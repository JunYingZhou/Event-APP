import React, { useEffect, useState, useRef } from 'react';
import {
  AppState,
  Linking,
  PermissionsAndroid,
  Platform,
  Text,
  View,
  Alert,
  Dimensions,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import ToastUtils from '../../utils/toast';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { Camera, useCameraDevice, useCodeScanner } from 'react-native-vision-camera';

const { width } = Dimensions.get('window');
const SCAN_SIZE = width * 0.7;

export const QRScan: React.FC = () => {
  const device = useCameraDevice('back');
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const appState = useRef(AppState.currentState);

  const requestCameraPermission = async () => {
    try {
      console.log('Requesting camera permission...', Platform.OS);
      if (Platform.OS === 'android') {
        const status = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
        if (status === PermissionsAndroid.RESULTS.GRANTED) {
          setHasPermission(true);
        } else {
          setHasPermission(false);
          Alert.alert(
            'Permission Denied',
            'Please enable camera permissions in settings to use the QR scanner.',
            [{ text: 'Go to Settings', onPress: () => Linking.openSettings() }],
            { cancelable: false }
          );
        }
      } else {
        const permission: any = await Camera.requestCameraPermission();
        if (permission === 'granted') {
          setHasPermission(true);
        } else {
          setHasPermission(false);
          Alert.alert(
            'Permission Denied',
            'Please enable camera permissions in settings to use the QR scanner.',
            [{ text: 'Go to Settings', onPress: () => Linking.openSettings() }],
            { cancelable: false }
          );
        }
      }
    } catch (err) {
      console.error('Error requesting camera permission:', err);
      setHasPermission(false);
    }
  };

  const handleAppStateChange = (nextAppState: string) => {
    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      requestCameraPermission();
    }
    appState.current = nextAppState;
  };

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: (codes) => {
      if (scanned) return;
      setScanned(true);
      const code = codes[0]?.value;
      // console.log(`✅ 扫描成功: ${code}`);
      // Alert.alert('扫码成功', code || '未识别到内容', [
      //   { text: '继续扫码', onPress: () => setScanned(false) },
      // ]);
      ToastUtils.showInfo('code Info', code)
      setTimeout(() => {
        // setScanned(false);
        navigation.goBack();
      }, 200);
    },
  });

  useEffect(() => {
    requestCameraPermission();
    const sub = AppState.addEventListener('change', handleAppStateChange);
    return () => sub.remove();
  }, []);

  if (device == null) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.text}>正在加载摄像头...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.center}>
        <Text style={[styles.text, { color: 'red' }]}>未获取摄像头权限</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isFocused && hasPermission === true}
        photo={false}
        video={false}
        codeScanner={codeScanner}
      />

      {/* 返回按钮 */}
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'< Back'}</Text>
      </Pressable>

      <View style={styles.overlay}>
        <Text style={styles.tipText}>Put the QR code inside the frame to scan it automatically</Text>

        <View style={styles.scanBox}>
          <View style={styles.borderTopLeft} />
          <View style={styles.borderTopRight} />
          <View style={styles.borderBottomLeft} />
          <View style={styles.borderBottomRight} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  tipText: {
    color: '#fff',
    fontSize: 16,
    position: 'absolute',
    top: 80,
    textAlign: 'center',
  },
  scanBox: {
    width: SCAN_SIZE,
    height: SCAN_SIZE,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderWidth: 1,
    borderRadius: 8,
  },
  borderTopLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 30,
    height: 4,
    backgroundColor: '#d31145',
  },
  borderTopRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 30,
    height: 4,
    backgroundColor: '#d31145',
  },
  borderBottomLeft: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 30,
    height: 4,
    backgroundColor: '#d31145',
  },
  borderBottomRight: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 30,
    height: 4,
    backgroundColor: '#d31145',
  },
  backButton: {
    // position: 'absolute',
    // top: 20,
    // left: 20,
    width: 100,
    margin: 20,
    padding: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
