import React, {use} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Modal,
  Button,
  Image,
  Linking,
  Alert,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  PermissionsAndroid,
  Platform
} from 'react-native';
import {launchCamera} from 'react-native-image-picker';
import useUserStore from '../../store/useUserStore/index';
import useTokenStore from '../../store/useTokenStore/index';
import {getUserInfo} from '../../api/user/index';
import {useState, useEffect} from 'react';
import QRCode from 'react-native-qrcode-svg';
import CameraScreen from '../../components/CameraScreen';
import * as Keychain from 'react-native-keychain';
import { useNavigation } from '@react-navigation/native';
import { NAVIGATION } from '../../constants/navigation';
import { QRScan } from '../../screens/QRScan/index';
import { Camera } from 'react-native-vision-camera';

const Ticket: React.FC = () => {
  const {user, setUser, clearUser} = useUserStore();
  const {token, setToken, clearToken} = useTokenStore();
  const [isVisible, setVisible] = useState<boolean>(false);
  const [data, setData] = useState<any>('');
  const [userId, setUserId] = useState<string>('');
  const [userInfo, setUserInfo] = useState<object>({});
  const [eventInfo, setEventInfo] = useState<any>(null);
  const [index, setIndex] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showCamera, setShowCamera] = useState(false); 
  const navigation = useNavigation();


  const getUserInfoF = async () => {
    try {
      if (token) {
        console.log('token', token);
        return;
      }
      setLoading(true);
      let data = {
        userEmail: 'Jack-JK.Ye@aia.com',
        Password: '123456',
      };
      let res = await getUserInfo(
        data,
        'https://prod-21.southeastasia.logic.azure.com/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY',
      );
      console.log("now",res)
      await setUser(res.data?.result?.user_info);
      await setToken(res.data?.result?.token || '');
      setData(res);
      res && setVisible(false);
      console.log('res token', res.data?.result?.token, token, user);
      setLoading(false); 
      } catch (error: any) {
        console.error('sign in failed', error)
        Alert.alert("Failed", error.message)
        setLoading(false); 
      }

  };

  useEffect(() => {
    getUserInfoF();
  }, []);

  const DisplayScan = () => {
    setVisible(true);
    getUserInfoF();
  };

  const openAlipayScanner = async () => {
    console.log('openAlipayScanner');
    const url = 'alipays://platformapi/startapp?appId=20000056';
    const supported = await Linking.canOpenURL(url);
    console.log('supported', supported);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert('提示', '未检测到支付宝 App，请先安装');
      openCamera();
    }
  };

  const testKeyChain = async () => {
    // await Keychain.setGenericPassword('myUsername', 'myPassword');
    // const credentials = await Keychain.getGenericPassword();
    await Keychain.setGenericPassword('username', 'password', {
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY, // 支持指纹/Face ID
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      authenticationPrompt: {
        title: '请验证指纹/Face ID'
      },
    });
  }

  const getKeyChain = async () => {
    await Keychain.getGenericPassword({
      authenticationPrompt: {
        title: '请验证以解锁',
        subtitle: '使用 Face ID / 指纹',
        description: '访问敏感信息需要验证',
        cancel: '取消'
      }
    });
  }

  const openVisualCamera = () => {
    setShowCamera(true); // 显示摄像头组件
  };

  const requestCameraPermission = async () => {
    try {
      if (Platform.OS === 'android') {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
              title: "App Camera Permission",
              message:"App needs access to your camera ",
              buttonNeutral: "Ask Me Later",
              buttonNegative: "Cancel",
              buttonPositive: "OK"
            }
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            console.log("Camera permission given");
            // openCamera();
            navigation.navigate('Ticket', { screen: 'QRScan Screen' });
          } else {
            console.log("Camera permission denied");
          }
      }else {
        const permission: any = await Camera.requestCameraPermission();
        if (permission === 'granted') {
          console.log('Camera permission given');
          navigation.navigate('Ticket', { screen: 'QRScan Screen' });
          // setShowCamera(true); // 显示 QRScan 组件
        } else {
          console.log('Camera permission denied');
          Alert.alert(
            '权限拒绝',
            '请在设置中启用相机权限以使用扫描功能',
            [{ text: '去设置', onPress: () => Linking.openSettings() }],
          );
        }
      }
      } catch (err) {
      console.warn(err);
    }
  };

  const openCamera = () => {
    const options: any = {
      mediaType: 'photo',
      cameraType: 'back',
      saveToPhotos: true,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        console.log('user canceled');
      } else if (response.errorCode) {
        console.error('open camera failed:', response.errorMessage);
      } else {
        console.log('image info:', response.assets);
      }
    });
  };


  const goScan = () => {
    console.log('goScan');
    // navigation.navigate('Ticket', { screen: 'QRScan' });
    setShowCamera(true);
  }
  

  const onRefresh = async () => {
    setRefreshing(true);
    // getUserInfoF();
    console.log('@@@');
    setRefreshing(false);
  };

  const goToAgenda = () => {
    try {
      console.log('goToAgenda', NAVIGATION.agenda);
      navigation.navigate('Ticket', { screen: 'Agenda Screen' });
      console.log('goToAgenda111', NAVIGATION.agenda);

    } catch (error) {
      console.log('error', error);
    }

  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#d31145']}
            tintColor="#d31145"
          />
        }>
        {/* 页面标题 */}
        <View style={styles.header}>
          <Image
            source={require('../../assets/image/app-white.png')}
            style={{width: 26, height: 26}}
            resizeMode="contain"
          />
        </View>

        {/* 主要内容区域 */}
        <View style={styles.content}>
          {/* 这里添加你的页面内容 */}
          <ImageBackground
            source={require('../../assets/image/HomeBanner1.png')}
            style={{
              width: '100%',
              height: 187,
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
            }}>
            <Text
              style={{
                color: 'white',
                fontSize: 16,
                fontWeight: 400,
                textAlign: 'center',
                paddingLeft: 16,
              }}>
              AIA 2024 LEADERSHIP CONERENCE
            </Text>
          </ImageBackground>
          <View style={styles.qr}>
            <QRCode
              value={user?.user_id}
              size={200}
              color="black"
              backgroundColor="white"
            />
          </View>
          {/* <Text>{user ? user : '没有'}</Text> */}
          <Text style={styles.text}>{user?.user_full_name}</Text>
          <Text style={styles.text}>Group {user?.user_entity}</Text>
          <View style={styles.operation}>
            <TouchableOpacity
              style={styles.btns}
              onPress={() => {
                setIndex(1);
              }}>
              <Image
                source={
                  index === 1
                    ? require('../../assets/image/QRcodeRed.png')
                    : require('../../assets/image/QRcode.png')
                }
                style={{width: 26}}
                resizeMode="contain"
              />
              {/* <Text style={{color: 'black', fontSize: 16, fontWeight: 400}}>Cancel</Text> */}
              <Text style={styles.btnText}>QR</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btns}
              onPress={() => {
                requestCameraPermission();
                // goScan();
              }}>
              <Image
                source={
                  index === 1
                    ? require('../../assets/image/Scan.png')
                    : require('../../assets/image/Scan.png')
                }
                style={{width: 26}}
                resizeMode="contain"
              />
              <Text style={styles.btnText}>Scan</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity
              style={styles.btns}
              onPress={() => {
                goToAgenda();
              }}>
              <Image
                source={
                  index === 1
                    ? require('../../assets/image/Scan.png')
                    : require('../../assets/image/Scan.png')
                }
                style={{width: 26}}
                resizeMode="contain"
              />
              <Text style={styles.btnText}>test</Text>
            </TouchableOpacity> */}
          </View>
          {/* <View style={styles.operation}>
            <TouchableOpacity
              style={styles.btns}
              onPress={() => {
                testKeyChain(); // 打开摄像头
              }}>
                <Text style={styles.btnText}>Set KeyChain</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btns}
              onPress={() => {
                getKeyChain(); // 打开摄像头
              }}>
                <Text style={styles.btnText}>Get KeyChain</Text>
            </TouchableOpacity>
          </View> */}
        </View>
      </ScrollView>
      <Modal visible={loading} transparent={true} animationType="none">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#d31145" />
          {/* <Text style={{marginTop: 10, color: '#fff'}}>...</Text> */}
        </View>
      </Modal>
      {/* {showCamera && (
        <Modal visible={true} animationType="slide">
          <QRScan />
        </Modal>
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    // paddingHorizontal: 16,
  },
  header: {
    // paddingVertical: 20,
    // borderBottomWidth: 1,
    // borderBottomColor: '#eee',
    // marginBottom: 20,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48,
    color: '#fff',
    backgroundColor: '#d31145',
    paddingHorizontal: 16, // 左右边距
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingBottom: 20,
  },
  qr: {
    // backgroundColor: "blue",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
    marginBottom: 30,
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    margin: 20,
  },
  text: {
    // color: 'red',
    fontSize: 24,
    textAlign: 'center',
    // marginTop: 30
  },
  operation: {
    marginTop: 80,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    fontWeight: 600,
    borderBlockColor: '#d31145',
  },
  btns: {
    display: 'flex',
    flexDirection: 'row',
    width: 140,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 600,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333d47',
  },
  btnText: {
    fontWeight: 600,
    fontSize: 16,
    color: '#333d47',
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // 半透明遮罩
  },
});

export default Ticket;
