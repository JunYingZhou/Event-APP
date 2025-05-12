import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Modal,
  Image,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useUserStore from '../../store/useUserStore';
import useTokenStore from '../../store/useTokenStore';
import { getUserInfo, getUserAvatar } from '../../api/user';
import { useNavigation } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';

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
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [userAvatar, setUserAvatar] = useState<string | null>(null); // State for avatar URL

  useEffect(() => {
    if (!user || !token) {
      setShowSignInModal(true);
    } else {
      setShowSignInModal(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      const checkTokenAndFetch = async () => {
        // const storedToken = await AsyncStorage.getItem('token');
        const storageToken = await AsyncStorage.getItem('token')
        console.log('token123131231231231', token, storageToken);
        if (!storageToken) {
          setTimeout(() => {
            navigation.navigate("Home" as never)
          }, 300);
        }
      };
      checkTokenAndFetch();
    }, [])
  );
  

  const getUserInfoF = async () => {
    try {
      if (token && token != 'no token' && user) {
        console.log('token', token);
        await getUserAvatarF()
        return;
      }
      const userEmail = await AsyncStorage.getItem('userEmail');
      console.log('userEmail', userEmail);
      if(userEmail === null){
        navigation.navigate("Home" as never)
        return;
      }
      setLoading(true);
      let data: any = {
        userEmail: userEmail,
        Password: '',
      };
      let res = await getUserInfo(
        data,
        'https://prod-21.southeastasia.logic.azure.com/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY',
      );
      await setUser(res.data?.result?.user_info);
      await setToken(res.data?.result?.token);
      await AsyncStorage.setItem('token', res.data?.result?.token || ''); // Store token
      await AsyncStorage.setItem('userEmail', data.userEmail);
      await AsyncStorage.setItem('user_pwd', data.Password);
      setData(res);
      res && setVisible(false);
      setLoading(false);
    } catch (error: any) {
      console.error('sign in failed', error);
      // Alert.alert('Failed', error.message);
      setLoading(false);
    }
  };

  const getNewToken = async () => {
    try {
      const userEmail = await AsyncStorage.getItem('user_identify');
      const password = await AsyncStorage.getItem('user_pwd');
      if (!userEmail || !password) {
        throw new Error('Credentials not found');
      }
      const res = await getUserInfo(
        { userEmail, Password: password },
        'https://prod-21.southeastasia.logic.azure.com/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY',
      );
      const newToken = res.data?.result?.token;
      await AsyncStorage.setItem('token', newToken);
      await setToken(newToken);
      return newToken;
    } catch (error: any) {
      console.error('Failed to refresh token', error);
      // Alert.alert('Error', 'Session expired. Please sign in again.');
      // clearToken();
      // clearUser();
      setShowSignInModal(true);
      throw error;
    }
  };

  const getUserAvatarF = async () => {
    try {
      // if(userAvatar || AsyncStorage.getItem("userPhoto") !== null){
      //   return
      // }
      setLoading(true);
      console.log('getUserAvatarF', token, user);
      if (!token || !user || !user.user_img_uuid) {
        console.warn('Missing token or user_img_uuid');
        setLoading(false);
        return;
      }
      const res = await getUserAvatar(
        `https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/6ed0a32b-caf4-48ce-9d0f-825a94f4ae75/items/${user.user_img_uuid}/driveItem/content`,
        // {
        //   responseType: 'blob', // Ensure blob response
        // }
      );
      console.log('getUserAvatarF response', res);

      const reader = new FileReader();
      reader.onload = () => {
        const base64data = reader.result as string;
        setUserAvatar(base64data);
        AsyncStorage.setItem('userPhoto', base64data); 
      };
      reader.onerror = () => {
        throw new Error('Failed to read blob');
      };
      reader.readAsDataURL(res); // Read blob as base64
      setLoading(false);
    } catch (error: any) {
      // console.error('fetch avatar failed', error);
      // if (error.status === 401 || error.status === 403) {
      //   try {
      //     await getNewToken();
      //     await getUserAvatarF();
      //   } catch (retryError) {
      //     console.error('Retry failed', retryError);
      //   }
      // } else {
      //   // Alert.alert('Failed', error.message || 'Unable to fetch avatar');
      // }
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      const storedToken = await AsyncStorage.getItem('token');
      console.log('storedToken', storedToken);
      await getUserInfoF();
      const storedAvatar = await AsyncStorage.getItem('userPhoto');
      if (storedAvatar) setUserAvatar(storedAvatar);
      // if (user && token) await getUserAvatarF();
    };
    initialize();
  }, []);

  const SureToLogout = async() => {
    await clearUser();
    await clearToken();
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('userPhoto');
    await AsyncStorage.removeItem('userEmail');
    await AsyncStorage.removeItem('userPwd');
    await AsyncStorage.removeItem('token');
    setUserAvatar(null);
    setShowLogoutModal(false);
    setShowDeleteModal(false);
    navigation.navigate("Home" as never)
  };

  const CancelLogout = () => {
    setShowLogoutModal(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await getUserInfoF();
    setRefreshing(false);
  };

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
        <View style={styles.header}>
          <Image
            source={require('../../assets/image/app-white.png')}
            style={{ width: 26, height: 26 }}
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
                fontWeight: '400',
                textAlign: 'center',
                paddingLeft: 16,
              }}>
              AIA 2024 LEADERSHIP CONERENCE
            </Text>
          </ImageBackground>
          {user && token ? (
            <View style={styles.userInfo}>
              <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingTop: 16 }}>
                {userAvatar ? (
                  <Image
                    source={{ uri: userAvatar }}
                    style={{ width: 80, height: 80, borderRadius: 5 }}
                    resizeMode="cover"
                  />
                ) : (
                  <Image
                    source={require('../../assets/image/MyGrey.png')}
                    style={{ width: 80, height: 80, borderRadius: 5 }}
                    resizeMode="contain"
                  />
                )}
                <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 16 }}>
                  <Text style={styles.text}>Full Name: {user?.user_full_name}</Text>
                  <Text style={styles.text}>Name for being Address: {user?.user_name}</Text>
                  <Text style={styles.text}>Group: {user?.user_entity}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.btn} onPress={() => setShowLogoutModal(true)}>
                <Text style={styles.btnText}>Logout</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.deleteBtn} onPress={() => setShowDeleteModal(true)}>
                <Text style={styles.delBtnText}>Delete account</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // <SignIn onClose={() => setShowSignInModal(false)} onStart={() => setShowSignInModal(true)} />
            null
          )}
        </View>
      </ScrollView>
      <Modal visible={loading} transparent={true} animationType="none">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#d31145" />
          {/* <Text style={{ marginTop: 10, color: '#fff' }}>...</Text> */}
        </View>
      </Modal>
      <Modal
        visible={showLogoutModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowLogoutModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={{ fontSize: 16, marginBottom: 20, textAlign: 'center' }}>
              Are you sure to log out?
            </Text>
            <View style={{ flexDirection: 'column', justifyContent: 'space-around', height: 111 }}>
              <TouchableOpacity onPress={SureToLogout} style={styles.modalOkBtn}>
                <Text style={{ color: 'white', fontSize: 18 }}>OK</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={CancelLogout} style={styles.modalCloseBtn}>
                <Text style={{ color: '#d31145', fontSize: 18 }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        visible={showDeleteModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDeleteModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={{ fontSize: 16, marginBottom: 20, textAlign: 'center' }}>
              Are you sure to delete account?
            </Text>
            <View style={{ flexDirection: 'column', justifyContent: 'space-around', height: 111 }}>
              <TouchableOpacity onPress={SureToLogout} style={styles.modalOkBtn}>
                <Text style={{ color: 'white', fontSize: 18 }}>OK</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowDeleteModal(false)} style={styles.modalCloseBtn}>
                <Text style={{ color: '#d31145', fontSize: 18 }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    display: 'flex',
    height: 210,
    padding: 20,
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    margin: 20,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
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
    marginBottom: 50,
    marginTop: 50,
    fontSize: 18,
    fontWeight: '500',
    padding: 16,
    borderRadius: 8,
  },
  deleteBtn: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end', 
  },
  delBtnText: {
    fontSize: 13,
    // fontWeight: '500',
    color: '#333d47',
    textDecorationLine: 'underline',
    position:'relative',
  },
  btnText: {
    fontWeight: '600',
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
    width: '80%',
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
    width: '100%',
    backgroundColor: '#d31145',
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseBtn: {
    height: 50,
    width: '100%',
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});

export default My;