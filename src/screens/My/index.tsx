import React, { use } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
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
  PermissionsAndroid
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import useUserStore from '../../store/useUserStore/index';
import useTokenStore from '../../store/useTokenStore/index';
import { getUserInfo, getUserAvatar } from '../../api/user/index';
import { useState, useEffect } from 'react';
import QRCode from 'react-native-qrcode-svg';
import CameraScreen from '../../components/CameraScreen';
import * as Keychain from 'react-native-keychain';
import { useNavigation } from '@react-navigation/native';
import { NAVIGATION } from '../../constants/navigation';
import SignIn from '../../components/SignIn';
import AsyncStorage from '@react-native-async-storage/async-storage';



const My: React.FC = () => {
  const { user, setUser, clearUser } = useUserStore();
  const { token, setToken, clearToken } = useTokenStore();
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
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);


  useEffect(() => {
    if (!user || !token) {
      setShowSignInModal(true);
    } else {
      setShowSignInModal(false);
    }
  }, [user]);

  const getUserInfoF = async () => {
    try {
      if (token && user) {
        console.log('token', token);
        return;
      }
      setLoading(true);
      let data = {
        userEmail: 'Jack-JK.Ye@aia.com',
        Password: '',
      };
      let res = await getUserInfo(
        data,
        'https://prod-21.southeastasia.logic.azure.com/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY',
      );
      setUser(res.data?.result?.user_info);
      setToken(res.data?.result?.token);
      setData(res);
      res && setVisible(false);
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

  const getUserAvatarF = async () => {
    try {
      console.log('getUserAvatarF', token, user);
      if (token && user) {
        let res = await getUserAvatar(`https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/6ed0a32b-caf4-48ce-9d0f-825a94f4ae75/items/${user.user_img_uuid}/driveItem/content`)
        console.log('getUserAvatarF', res);
      }     
    } catch (error: any) {
      console.error('fetch avatar failed', error)
      Alert.alert("Failed", error.message)
      setLoading(false); 
    }
  }

  // const getUserPhoto1 = async() => {
  //   let token = await AsyncStorage.getItem('token');
  //   let userImgId=localStorage.getItem('user_img_uuid');
  //   if(userImgId){
  //     axios({
  //       method:'GET',
  //       maxBodyLength: Infinity,
  //       responseType:'blob',
  //       url:`https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/6ed0a32b-caf4-48ce-9d0f-825a94f4ae75/items/${userImgId}/driveItem/content`,
  //       headers:{
  //         'Content-Type': 'application/json', 
  //         'Authorization':`Bearer ${token}`
  //       },
  //     })
  //     .then(response=>{
        // let blob=new Blob([response.data],{type:'blob'});
        // let url=URL.createObjectURL(blob);
        // setFiles(url);
        // setLoading(false);
        // localStorage.setItem('userPhoto',url);
  //       return response;
  //     }).catch(error=>{
  //       console.log(error,'error');
  //       if(error.status===401||error.status===403){
  //         getNewToken();
  //       }
  //     })
  //   }else{
  //     setLoading(false);
  //   }
  // }



  const SureToLogout = () => {
    clearUser();
    clearToken();
    setShowLogoutModal(false);
    // navigation.navigate(NAVIGATION.login as never);
  };
  
  const CancelLogout = () => {
    setShowLogoutModal(false);
  };
  
  const onRefresh = async () => {
    setRefreshing(true);
    await getUserInfoF();
    await getUserAvatarF()
    console.log('@@@');
    setRefreshing(false);
  };


  return (
    <SafeAreaView style={styles.container}>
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
        <View style={styles.header}>
          <Image
            source={require('../../assets/image/AIALogo.png')}
            style={{ width: 26 }}
            resizeMode="contain"
          />
        </View>
        <View style={styles.content}>
          <ImageBackground
            source={require('../../assets/image/Banner2.png')}
            style={{
              width: '100%',
              height: 217,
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
          {
            user && token ? 
              <View style={styles.userInfo}>
              <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingTop: 16 }}>
                <Image
                  source={require('../../assets/image/1.png')}
                  style={{ width: 80, height: 80, borderRadius: 5 }}
                  resizeMode="contain"
                />
                <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 16 }}>
                  <Text style={styles.text}>
                    Full Name: {user?.user_full_name}
                  </Text>
                  <Text style={styles.text}>
                    Name for being Address: {user?.user_name}
                  </Text>
                  <Text style={styles.text}>
                    Group: {user?.user_entity}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.btn}
                onPress={() => {setShowLogoutModal(true)}}
              >
                <Text style={styles.btnText}>
                    Logout
                </Text>
              </TouchableOpacity>
            </View>
            : <SignIn onClose={() => console.log("111")}/>              
          }

        </View>
      </ScrollView>
      <Modal visible={loading} transparent={true} animationType="none">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#d31145" />
          <Text style={{ marginTop: 10, color: '#fff' }}>加载中...</Text>
        </View>
      </Modal>
      <Modal
        visible={showLogoutModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={{ fontSize: 16, marginBottom: 20, textAlign: "center" }}>Are you sure to log out?</Text>
            <View style={{ flexDirection: 'column', justifyContent: 'space-around', height: 111 }}>
              <TouchableOpacity onPress={SureToLogout} style={styles.modalOkBtn}>
                <Text style={{color: "white", fontSize: 18}}>OK</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={CancelLogout} style={styles.modalCloseBtn}>
                <Text style={{color: "#d31145", fontSize: 18}}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {/* <Modal
        visible={showSignInModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSignInModal(false)}
      >
        <View style={styles.modalOverlay}>
        <View style={styles.modalBox}>
          <SignIn/>
        </View>
        </View>
      </Modal> */}

      {showCamera && (
        <Modal visible={true} animationType="slide">
          <CameraScreen onClose={() => setShowCamera(false)} />
        </Modal>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48,
    color: '#fff',
    backgroundColor: '#d31145',
    paddingHorizontal: 16, 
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
  userInfo: {
    display: "flex",
    height: 210,
    padding: 20
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    margin: 20,
  },
  text: {
    fontSize: 16,
    fontWeight: 500,
    color: '#000000',
    position: 'relative',
  },
  btn: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d31145',
    color: 'white',
    height: 54,
    width: '100%',
    marginBottom: 15,
    marginTop: 50,
    fontSize: 18,
    fontWeight: 500,
    padding: 16,
    borderRadius: 8,
  },
  btnText: {
    fontWeight: 600,
    fontSize: 16,
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: "80%",
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  modalOkBtn: {
    height: 50,
    width: "100%",
    backgroundColor: '#d31145',
    borderRadius: 5,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCloseBtn: {
    height: 50,
    width: "100%",
    borderRadius: 5,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // 半透明遮罩
  },
});

export default My;
