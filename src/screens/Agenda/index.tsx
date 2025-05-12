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
  ActivityIndicator,
  RefreshControl,
  Platform,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import useUserStore from '../../store/useUserStore/index';
import useTokenStore from '../../store/useTokenStore/index';
import { getAllList, getAgendaList } from '../../api/agenda/index';
import CameraScreen from '../../components/CameraScreen';
import * as Keychain from 'react-native-keychain';
import { networkService } from '@/networking';

const Agenda: React.FC = () => {
  const { user, setUser, clearUser } = useUserStore();
  const { token, setToken, clearToken } = useTokenStore();
  const [isVisible, setVisible] = useState<boolean>(false);
  const [data, setData] = useState<any>('');
  const [userId, setUserId] = useState<string>('');
  const [userInfo, setUserInfo] = useState<object>({});
  const [listInfo, setListInfo] = useState<any>(null);
  const [agendaList, setAgendaList] = useState<any[]>([]);
  const [index, setIndex] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const navigation = useNavigation();

  const getAllListF = async () => {
    try {
      if (listInfo) {
        return;
      }
      console.log('getAllListF');
      setLoading(true);
      let res = await getAllList(
        'https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists',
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
    } catch (error) {
      setLoading(false)
    }

  };

  const getAgendaListF = async () => {
    try {
      const agendaId = await AsyncStorage.getItem('agendaId');
      let res: any = await getAgendaList(
        `https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/${agendaId}/items?$select=*&expand=fields`,
      );
      console.log('@@@', res);
      let agendaList = res.value;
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
    } catch (error) {
      setLoading(false)
    }

  };

  useEffect(() => {
    getAllListF();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    getAgendaListF();
    console.log('@@@');
    setRefreshing(false);
  };

  const goToAgendaItemList = async (item: any) => {
    const state = {
      time: item.fields.agande_level2,
      theme: item.fields.agenda_time_theme,
    };
    console.log('@@@@@@', state);
    await AsyncStorage.setItem('agendaItemListInfo', JSON.stringify(state));
    navigation.navigate('Home', {
      screen: 'agendaListItem Screen',
      params: { ItemInfo: state },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#d31145" />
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
                fontWeight: '400',
                textAlign: 'center',
                paddingLeft: 16,
              }}>
              Agenda
            </Text>
          </ImageBackground>
          <View style={styles.list}>
            {agendaList.length > 0 &&
              agendaList.map((item, idx) => (
                <View key={idx} style={{ width: '100%', paddingHorizontal: 16 }}>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => goToAgendaItemList(item)}>
                    <View style={styles.item}>
                      <View
                        style={{
                          width: 50,
                          height: '100%',
                          backgroundColor: '#d31145',
                          borderTopLeftRadius: 8,
                          borderBottomLeftRadius: 8,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: 18,
                            fontWeight: 'bold',
                            color: '#ffffff',
                            textAlign: 'center',
                          }}>
                          {item.fields.agenda_level1}
                        </Text>
                      </View>
                      <View
                        style={{
                          marginLeft: 16,
                          flex: 1,
                          paddingVertical: 12,
                          paddingRight: 28,
                          paddingLeft: 6,
                          justifyContent: 'center',
                        }}>
                        <Text style={{ fontSize: 12, marginTop: 4 }}>
                          {item.fields.agande_level2}
                        </Text>
                        <Text
                          style={{
                            fontSize: 20,
                            color: '#000000',
                            marginTop: 12,
                            marginRight: 35,
                            fontWeight: '500',
                          }}>
                          {item.fields.agenda_time_theme}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                  {idx !== agendaList.length - 1 && (
                    <View
                      style={{
                        height: 14,
                        width: 4,
                        backgroundColor: '#d31145',
                        marginLeft: 20,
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
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48,
    backgroundColor: '#d31145',
    paddingHorizontal: 16,
  },
  content: {
    flex: 1,
    paddingBottom: 20,
  },
  list: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: 40,
  },
  item: {
    flexDirection: 'row',
    borderRadius: 8,
    height: 120,
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#fff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    })
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});

export default Agenda;