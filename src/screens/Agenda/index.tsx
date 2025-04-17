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
import {getAllList, getAgendaList} from '../../api/agenda/index';
import {useState, useEffect} from 'react';
import QRCode from 'react-native-qrcode-svg';
import CameraScreen from '../../components/CameraScreen';
import * as Keychain from 'react-native-keychain';
import {networkService} from '@/networking';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Agenda: React.FC = () => {
  const {user, setUser, clearUser} = useUserStore();
  const {token, setToken, clearToken} = useTokenStore();
  const [isVisible, setVisible] = useState<boolean>(false);
  const [data, setData] = useState<any>('');
  const [userId, setUserId] = useState<string>('');
  const [userInfo, setUserInfo] = useState<object>({});
  const [listInfo, setListInfo] = useState<any>(null);
  const [agendaList, setAgendaList] = useState<any[]>([]);

  const [index, setIndex] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showCamera, setShowCamera] = useState(false); // 控制显示摄像头

  const getAllListF = async () => {
    // setLoading(true);
    if (listInfo) {
      return;
    }
    console.log('getAllListF');
    setLoading(true);
    let res = await getAllList(
      'https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists',
    );
    console.log('1', res);
    let tempData = res.data.value;
    let Agenda = tempData.filter((item: any) => {
      return item.displayName === 'EventAgandaLC';
    });
    await AsyncStorage.setItem('agendaId', Agenda[0].id);

    setListInfo(res.data.value);
    getAgendaListF();
  };

  const getAgendaListF = async () => {
    const agendaId = await AsyncStorage.getItem('agendaId');
    let res = await getAgendaList(
      `https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/${agendaId}/items?$select=*&expand=fields`,
    );
    let agendaList = res.data.value;
    let agendaDateList: any = [];
    console.log(agendaDateList);
    for (let i = 0; i < agendaList.length; i++) {
      if (
        !agendaDateList.find(
          (item: any) =>
            item.fields.agenda_level1 == agendaList[i].fields.agenda_level1 &&
            item.fields.agande_level2 == agendaList[i].fields.agande_level2,
        )
      ) {
        agendaDateList.push(agendaList[i]);
        console.log(agendaDateList);
      }
    }
    setAgendaList(agendaDateList);
    console.log('agendaList', agendaList, 'listInfo', listInfo);
    setLoading(false);
    setVisible(false);
  };

  useEffect(() => {
    getAllListF();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    // let res = await getUserInfoF();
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
              Agenda
            </Text>
          </ImageBackground>
          <View style={styles.list}>
            {agendaList.length > 0 &&
              agendaList.map((item, idx) => (
                <View key={idx} style={{width: '100%', paddingHorizontal: 16}}>
                  <TouchableOpacity
                    onPress={() => console.log('点击详情', idx)}>
                    <View style={{marginBottom: 12}}>
                      <Text
                        style={{
                          fontSize: 18,
                          fontWeight: 'bold',
                          color: '#d31145',
                        }}>
                        {item.fields.agenda_level1}
                      </Text>
                      <Text style={{fontSize: 16, marginTop: 4}}>
                        {item.fields.agande_level2}
                      </Text>
                      <Text style={{fontSize: 14, color: '#888', marginTop: 2}}>
                        {item.fields.agenda_time_theme}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  {idx !== agendaList.length - 1 && (
                    <View
                      style={{
                        height: 1,
                        backgroundColor: '#e0e0e0',
                        marginVertical: 12,
                        marginHorizontal: 4,
                      }}
                    />
                  )}
                </View>
              ))}
          </View>
        </View>
      </ScrollView>
      <Modal visible={loading} transparent={true} animationType="none">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#d31145" />
          <Text style={{marginTop: 10, color: '#fff'}}>加载中...</Text>
        </View>
      </Modal>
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
    // paddingHorizontal: 16,
    marginBottom: 40,
    // marginTop: 16,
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

export default Agenda;
