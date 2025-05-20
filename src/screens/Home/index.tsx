import React, { useState, useEffect } from 'react';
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
import { getMyEvent } from '../../api/event';
import { useNavigation } from '@react-navigation/native';
import { NAVIGATION } from '../../constants/navigation';
import SignIn from '../../components/SignIn';
import useEventStore from '../../store/useEventStore';
import { useRoute } from '@react-navigation/native';

const Home: React.FC = () => {
  const route = useRoute();
  const { eventTitleFromRoute } = route.params || {} as any;
  const { user, setUser, clearUser } = useUserStore();
  const { eventInfo, setEventInfo, clearEventInfo } = useEventStore();
  const { token, setToken, clearToken } = useTokenStore();
  const [isVisible, setVisible] = useState<boolean>(false);
  const [index, setIndex] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();
  const [eventList, setEventList] = useState<any[]>([]);
  // const [eventItem, setEventItem] = useState<any[]>([]);

  const eventItems = [
    {id: 1, img: require('../../assets/image/profile.png'), title: 'My Profile', navigation: 'My'},
    {id: 2, img: require('../../assets/image/message.png'), title: 'Speakers', navigation: 'Executive Message Screen'},
    {id: 3, img: require('../../assets/image/agenda.png'), title: 'Agenda', navigation: 'Agenda Screen'},
    {id: 4, img: require('../../assets/image/photo.png'), title: 'Event Photo Gallery', navigation: 'Event Photo Gallery Screen'},
    {id: 5, img: require('../../assets/image/hotel.png'), title: 'Hotel', navigation: 'Hotel Screen'},
    {id: 6, img: require('../../assets/image/relatedContent.png'), title: 'Event Related', navigation: 'Event Message Screen'},
    
  ]


  const getUserInfoF = async () => {
    try {
      if (token && user) {
        console.log('token', token);
        return;
      }
      setLoading(true);
      const userEmail = await AsyncStorage.getItem('userEmail');
      console.log('userEmail', userEmail);
      let data = {
        userEmail: 'Jack-JK.Ye@aia.com',
        Password: '',
      };
      let res = await getUserInfo(
        data,
        'https://prod-21.southeastasia.logic.azure.com/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY',
      );
      await setUser(res.data?.result?.user_info);
      await setToken(res.data?.result?.token || '');
      await AsyncStorage.setItem('token', res.data?.result?.token); // Store token
      // setData(res);
      res && setVisible(false);
      setLoading(false);
    } catch (error: any) {
      console.error('sign in failed', error);
      // Alert.alert('Failed', error.message);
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
      // Alert.alert('Failed', error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("获取Item", eventInfo)
    // 获取路由数据
    console.log('eventTitleFromRoute', eventTitleFromRoute);
  }, [user, token]);

  const onRefresh = async () => {
    setRefreshing(true);
    await getUserInfoF();
    await getMyEventList();
    setRefreshing(false);
  };

  const navigateToEvent = (event: any) => {
    // const eventInfo = {
    //   eventId: event.event_id,
    //   eventTitle: event.event_id_x003a__x0020_event_titl,
    // };
    // AsyncStorage.setItem('eventInfo', JSON.stringify(eventInfo));
    // navigation.navigate(NAVIGATION.HOME, { eventInfo });
    console.log('click item', event)
    if(event.title === 'My Profile'){
      navigation.navigate('My');
    }else {
      navigation.navigate('Home', { screen: event.navigation });
    }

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
              height: 253,
              justifyContent: 'flex-start',
              alignItems: 'center',
              position: 'relative',
            }}>
            <Text
              style={{
                color: 'white',
                fontSize: 32,
                fontWeight: '700',
                textAlign: 'center',
                paddingLeft: 16,
                position: 'absolute',
                top: 50,
              }}>
              {/* {eventInfo?.eventTitle} */}
              {eventTitleFromRoute}
            </Text>
          </ImageBackground>
          {user && token ? (
            <View style={styles.EventInfoList}>
              {eventItems.length > 0 ? (
                  eventItems.map((item, idx) => (
                    <TouchableOpacity
                      key={idx}
                      style={styles.eventItem}
                      onPress={() => navigateToEvent(item)}>
                      <Image
                        source={item.img}
                        style={styles.eventImage}
                        resizeMode="cover"
                      />
                      <View style={styles.eventDetails}>
                        <Text style={styles.eventTitle}>
                          {item.title}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))
              ) : (
                <Text style={styles.noEvents}>No upcoming group events found.</Text>
              )}
            </View>
          ) : (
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
  content: {
    flex: 1,
    paddingBottom: 20,
  },
  EventInfoList: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  eventItem: {
    width: '30%',
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  eventImage: {
    width: 32,
    height: 32,
    borderRadius: 8,
  },
  
  eventDetails: {
    marginTop: 8,
    alignItems: 'center',
  },
  
  eventTitle: {
    fontSize: 12,
    // fontWeight: '600',
    // color: '#333',
    textAlign: 'center',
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

export default Home;