import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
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
import { getMyEvent } from '../../api/event';
import { useNavigation } from '@react-navigation/native';
import useEventStore from '../../store/useEventStore';
import { NAVIGATION } from '../../constants/navigation';
import SignIn from '../../components/SignIn';

const EventList: React.FC = () => {
  const { user, setUser, clearUser } = useUserStore();
  const { token, setToken, clearToken } = useTokenStore();
  const { eventInfo, setEventInfo, clearEventInfo } = useEventStore();

  const [isVisible, setVisible] = useState<boolean>(false);
  const [data, setData] = useState<any>('');
  const [userId, setUserId] = useState<string>('');
  const [userInfo, setUserInfo] = useState<object>({});
  // const [eventInfo, setEventInfo] = useState<any>(null);
  const [index, setIndex] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const navigation = useNavigation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [eventList, setEventList] = useState<any[]>([]);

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
      await AsyncStorage.setItem('token', res.data?.result?.token); // Store token
      setData(res);
      res && setVisible(false);
      setLoading(false);
    } catch (error: any) {
      console.error('sign in failed', error);
      Alert.alert('Failed', error.message);
      setLoading(false);
    }
  };

  const getMyEventList = async () => {
    try {
      setLoading(true);
      let res: any = await getMyEvent(
        `https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/36764c0e-f5e8-49d9-b9ad-2f335f87f7a2/items?$select=fields&expand=fields(select=event_id,user_id,user_idLookupId,event_id_x003a__x0020_event_titl,event_id_x003a__x0020_event_enti,user_id_x003a__x0020_user_full_n,user_id_x003a__x0020_user_name,user_id_x003a__x0020_user_entity,event_id_x003a__x0020_event_star,event_id_x003a__x0020_event_end_)&$filter=fields/user_id/user_id eq '${user?.user_id}'`
      );
      console.log('event list --->', res.value);
      let listValue = res?.value || [];
      listValue = listValue.filter((val: any) => val.fields.event_id_x003a__x0020_event_enti === 'Group');
      listValue = listValue.filter((item: any) => new Date(item.fields.event_id_x003a__x0020_event_star) > new Date());
      console.log('filtered event list', listValue);
      setEventList(listValue);
      setLoading(false);
    } catch (error: any) {
      console.error('get event list failed', error);
      Alert.alert('Failed', error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && token) {
      getMyEventList();
    }
  }, [user, token]);

  const onRefresh = async () => {
    setRefreshing(true);
    setRefreshing(false);
    await getUserInfoF();
    await getMyEventList();
  };

  const navigateToEvent = (event: any) => {
    const eventInfo = {
      eventId: event.event_id,
      eventTitle: event.event_id_x003a__x0020_event_titl,
    };
    // AsyncStorage.setItem('eventInfo', JSON.stringify(eventInfo));
    setEventInfo(eventInfo as any)
    navigation.navigate('Home', { screen: 'Home Screen' });
  };

  const getSignInStart = () => {
    console.log('弹窗点击了')
    setLoading(true)
  }

  const getSignInCB = () => {
    console.log('弹窗点击了')
    setLoading(false)
  }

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
            source={require('../../assets/image/Home-Banner.png')}
            style={{
              width: '100%',
              height: 253,
              justifyContent: 'flex-start',
              alignItems: 'center',
              position: 'relative',
            }}>
            <Text
              style={{
                color: 'white',
                fontSize: 32,
                fontWeight: '400',
                textAlign: 'center',
                paddingLeft: 16,
                position: 'absolute',
                top: 50,
              }}>
              Group Event App
            </Text>
          </ImageBackground>
          {user && token ? (
            <View style={styles.ListInfo}>
              {eventList.length > 0 ? (
                eventList.map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.eventItem}
                    onPress={() => navigateToEvent(item.fields)}>
                    <Image
                      source={require('../../assets/image/dt1.png')}
                      style={styles.eventImage}
                      resizeMode="cover"
                    />
                    <View style={styles.eventDetails}>
                      <Text style={styles.eventTitle}>
                        {item.fields.event_id_x003a__x0020_event_titl}
                      </Text>
                      <Text style={styles.knowMore}>Know More</Text>
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.noEvents}>No upcoming group events found.</Text>
              )}
            </View>
          ) : (
            <SignIn onClose={() => getSignInCB()} onStart = {() => getSignInStart()} />
            // null
          )}
        </View>
      </ScrollView>
      <Modal visible={loading} transparent={true} animationType="none">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#d31145" />
          {/* <Text style={{ marginTop: 10, color: '#fff' }}>...</Text> */}
        </View>
      </Modal>
      {showCamera && (
        <Modal visible={true} animationType="slide">
          {/* <CameraScreen onClose={() => setShowCamera(false)} /> */}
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
  content: {
    flex: 1,
    paddingBottom: 20,
  },
  ListInfo: {
    padding: 20,
  },
  eventItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  eventImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  eventDetails: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  knowMore: {
    fontSize: 12,
    color: '#666E75',
    marginTop: 6,
    marginRight: 28,
    textAlign: "right"
  },
  noEvents: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    padding: 20,
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});

export default EventList;