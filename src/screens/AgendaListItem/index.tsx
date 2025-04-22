import React, {use} from 'react';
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
} from 'react-native';
import {launchCamera} from 'react-native-image-picker';
import useUserStore from '../../store/useUserStore/index';
import useTokenStore from '../../store/useTokenStore/index';
import { getAgendaListItem } from '../../api/agenda/index';
import {useState, useEffect, useLayoutEffect} from 'react';
import QRCode from 'react-native-qrcode-svg';
import CameraScreen from '../../components/CameraScreen';
import * as Keychain from 'react-native-keychain';
import {networkService} from '@/networking';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const AgendaListItem: React.FC<{ route: any }> = ({ route }) => {
  const {user, setUser, clearUser} = useUserStore();
  const {token, setToken, clearToken} = useTokenStore();
  const [isVisible, setVisible] = useState<boolean>(false);
  const [title, setTitle] = useState<any>('');
  const [listInfo, setListInfo] = useState<any>(null);
  const [agendaCurList, setAgendaList] = useState<any[]>([]);

  const [index, setIndex] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  // const agendaTime = JSON.parse(AsyncStorage.getItem("agendaItemListInfo")).time
  // const agendaTheme = JSON.parse(AsyncStorage.getItem("agendaItemListInfo")).theme
  const navigation = useNavigation();
  const { ItemInfo } = route.params;

  const getAgendaListItemF = async () => {
    // setLoading(true);
    if (listInfo) {
      return;
    }
    console.log('getAllListF');
    setLoading(true);
    let res = await getAgendaListItem(
      `https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists`,
    );
    console.log('1', res.value);
    let tempData = res.value;
    let Agenda = tempData.filter((item: any) => {
      return item.displayName === 'EventAgandaLC';
    });
    console.log(Agenda);
    await AsyncStorage.setItem('agendaId', Agenda[0].id);
    setListInfo(res.value);
    console.log('1 complete');
    await getAgendaListF();
  };

  const getAgendaListF = async () => {
    try {
      const agendaId = await AsyncStorage.getItem('agendaId');
      let res: any = await getAgendaListItem(
       `https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/${agendaId}/items?$select=*&expand=fields`,
      );
      let agendaList = res.value;
      console.log('@@@', res, agendaList);
      let agendaCurList = []
      // let agendaListItemInfo= await AsyncStorage.getItem('agendaItemListInfo')?.time
      // let agendaTheme = await AsyncStorage.getItem('agendaItemListInfo')?.theme
      console.log('agendaItemListInfo', await AsyncStorage.getItem('agendaItemListInfo'))
      for (let i=0; i< agendaList.length; i++) {
        if (agendaList[i].fields.agande_level2 == ItemInfo.time && agendaList[i].fields.agenda_time_theme == ItemInfo.theme) {
          agendaCurList.push(agendaList[i]);
        }
      }
      console.log(agendaList,'eventList', agendaCurList, "agendaCurList");
      setAgendaList(agendaCurList);
      setLoading(false);
      setVisible(false); 
    } catch (error: any) {
      console.error('get event list failed', error);
      Alert.alert('Failed', error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("Route Info", ItemInfo)
    getAgendaListItemF();
  }, []);

  const imageMap: Record<string, any> = {
    '14': require('../../assets/image/coverPhoto/14.jpeg'),
    '15': require('../../assets/image/coverPhoto/15.jpeg'),
    '16': require('../../assets/image/coverPhoto/16.jpeg'),
    '17': require('../../assets/image/coverPhoto/17.jpeg'),
    '18': require('../../assets/image/coverPhoto/18.jpeg'),
    '19': require('../../assets/image/coverPhoto/19.jpeg'),
    '20': require('../../assets/image/coverPhoto/20.jpeg'),
    '21': require('../../assets/image/coverPhoto/21.jpeg'),
    '22': require('../../assets/image/coverPhoto/22.jpeg'),
    '23': require('../../assets/image/coverPhoto/23.jpeg'),
    '24': require('../../assets/image/coverPhoto/24.jpeg'),
    '25': require('../../assets/image/coverPhoto/25.jpeg'),
    '26': require('../../assets/image/coverPhoto/26.jpeg'),
    '27': require('../../assets/image/coverPhoto/27.jpeg'),
    '28': require('../../assets/image/coverPhoto/28.jpeg'),
    '29': require('../../assets/image/coverPhoto/29.jpeg'),
    '30': require('../../assets/image/coverPhoto/30.jpeg'),
    '31': require('../../assets/image/coverPhoto/31.jpeg'),
    '32': require('../../assets/image/coverPhoto/32.jpeg'),
    '33': require('../../assets/image/coverPhoto/33.jpeg'),
    '34': require('../../assets/image/coverPhoto/34.jpeg'),
    '35': require('../../assets/image/coverPhoto/35.jpeg'),
    '36': require('../../assets/image/coverPhoto/36.jpeg'),
    '37': require('../../assets/image/coverPhoto/37.jpeg'),

  };
  
  

  const onRefresh = async () => {
    setRefreshing(true);
    // let res = await getUserInfoF();
    getAgendaListItemF();
    console.log('@@@');
    setRefreshing(false);
  };

  const goToAgendaItemList = async(item: any) => {
    const state = {
      time: item.fields.agande_level2,
      theme: item.fields.agenda_theme,
    };
    console.log('@@@@@@', item)
    await AsyncStorage.setItem('agendaItemListInfo', JSON.stringify(state))
    navigation.navigate('Home', {
      screen: 'agendaDetail Screen',
      params: { ItemInfo: item },
    });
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
        {/* 页面标题 */}
        <View style={styles.header}>
          <Image
            source={require('../../assets/image/AIALogo.png')}
            style={{width: 26}}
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
              {ItemInfo.theme}
            </Text>
          </ImageBackground>
          <View style={styles.list}>
            {agendaCurList.length > 0 &&
              agendaCurList.map((item, idx) => (
                <View key={idx} style={{width: '100%', paddingHorizontal: 20}}>
                  <TouchableOpacity
                    onPress={() => goToAgendaItemList(item)} style={{borderRadius: 8}}>
                    <View style={styles.item}>
                    <ImageBackground
                      source={imageMap[item.fields.agenda_img_uuid]}
                      style={{height: "100%", width: '100%'}}
                      resizeMode="cover"
                    >
                      <View style={{display: 'flex', flexDirection: 'column'}}>
                        <View style={styles.LeftTopPop}><Text style={styles.popText}>{item.fields.agenda_level1 + ' Event ' + (idx + 1)}</Text></View>
                        {/* <View style={{ width: "100%", backgroundColor: 'purple', height: 50, display: 'flex', flexDirection: 'row', justifyContent: 'flex-end'}}> */}
                        <View style={styles.RightBottomPop}><Text style={styles.popText}>{item.fields.agenda_theme}</Text></View>
                        {/* </View> */}
                      </View>
                    </ImageBackground>
                    </View>
                  </TouchableOpacity>
                </View>
              ))}
          </View>
        </View>
      </ScrollView>
      <Modal visible={loading} transparent={true} animationType="none">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#d31145" />
          {/* <Text style={{marginTop: 10, color: '#fff'}}>...</Text> */}
        </View>
      </Modal>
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
  list: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: 40,
    gap: 32
  },

  item: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'row',
    borderRadius: 8,
    height: 150,
    borderColor: "#F5F5F6",
    // backgroundColor: "green",
    overflow: 'hidden',
  },
  LeftTopPop: {
    position: 'absolute',
    height: 32,
    lineHeight: 32,
    display: "flex",
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#d31145",
    width: 151,
    padding: 5,
    color: "white",
    // backgroundColor: "green",
    borderRadius: 8
  },
  RightBottomPop: {
    position: 'absolute',
    right: 0,
    bottom: -150,
    height: 32,
    lineHeight: 32,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d31145',
    width: 151,
    padding: 5,
    color: "white",
    borderRadius: 8,
  },
  
  popText: {
    color: "#fff",
    textAlign: 'center'
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
  },
});

export default AgendaListItem;
