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
import {getAgendaListItem} from '../../api/agenda/index';
import {useState, useEffect, useLayoutEffect} from 'react';
import QRCode from 'react-native-qrcode-svg';
import CameraScreen from '../../components/CameraScreen';
import * as Keychain from 'react-native-keychain';
import {networkService} from '@/networking';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

const AgendaDetail: React.FC<{route: any}> = ({route}) => {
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
  const {ItemInfo} = route.params;

  const [picShow, setPicShow] = useState(false);
  const [picList, setPicList] = useState<string[]>([]);

  useEffect(() => {
    if (ItemInfo && ItemInfo.fields?.agenda_theme) {
      let newPicList: string[] = [];
      switch (ItemInfo.fields?.agenda_theme) {
        case 'Keynote address by LYS':
          newPicList = ['people2'];
          break;
        case 'View from the top':
          newPicList = ['people1', 'people4', 'people3'];
          break;
        case 'Delivering sustainable shareholder value':
          newPicList = ['people5'];
          break;
        case 'Executing on strategic priorities':
          newPicList = ['people7', 'people6', 'people9', 'people8'];
          break;
        case 'Delighting the Customer':
          newPicList = ['people11', 'people10'];
          break;
        case 'Gen AI':
          newPicList = ['people12'];
          break;
        case 'Next-gen changer maker':
          newPicList = ['people13'];
          break;
        case 'Final word with LYS':
          newPicList = ['people2'];
          break;
        default:
          newPicList = [];
      }

      setPicList(newPicList);
      setPicShow(newPicList.length > 0);
      console.log('EEEEE', newPicList);
    }
  }, []); // 仅在 itemI 变化时运行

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

  const InnerImageMap: Record<string, any> = {
    people1: require('../../assets/image/innerPhoto/people1.jpeg'),
    people2: require('../../assets/image/innerPhoto/people2.jpeg'),
    people3: require('../../assets/image/innerPhoto/people3.jpeg'),
    people4: require('../../assets/image/innerPhoto/people4.jpeg'),
    people5: require('../../assets/image/innerPhoto/people5.jpeg'),
    people6: require('../../assets/image/innerPhoto/people6.jpeg'),
    people7: require('../../assets/image/innerPhoto/people7.jpeg'),
    people8: require('../../assets/image/innerPhoto/people8.jpeg'),
    people9: require('../../assets/image/innerPhoto/people9.jpeg'),
    people10: require('../../assets/image/innerPhoto/people10.jpeg'),
    people11: require('../../assets/image/innerPhoto/people11.jpeg'),
    people12: require('../../assets/image/innerPhoto/people12.jpeg'),
    people13: require('../../assets/image/innerPhoto/people13.jpeg'),
  };

  const onRefresh = async () => {
    setRefreshing(true);
    console.log('@@@');
    setTimeout(() => {}, 1000);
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
              {ItemInfo.fields?.agenda_theme}
            </Text>
          </ImageBackground>
          <View style={styles.agendaContent}>
            <Image
              source={imageMap[ItemInfo.fields.agenda_img_uuid]}
              style={{
                width: '100%',
                height: 210,
                borderRadius: 8,
                marginBottom: 20,
              }}
              resizeMode="cover"
            />
            <View style={styles.items}>
              <View style={styles.label}>
                <Image
                  source={require('../../assets/image/calendar-days.png')}
                />
                <Text style={styles.text}>Date:</Text>
              </View>
              <Text>{ItemInfo.fields.agenda_level1}</Text>
            </View>
            <View style={styles.items}>
              <View style={styles.label}>
                <Image source={require('../../assets/image/clock-2.png')} />
                <Text style={styles.text}>Gathering Time:</Text>
              </View>
              <Text>{ItemInfo.fields.agenda_level3}</Text>
            </View>
            <View style={styles.items}>
              <View style={styles.label}>
                <Image source={require('../../assets/image/miaoshu.png')} />
                <Text style={styles.text}>Event Description:</Text>
              </View>
              <Text>{ItemInfo.fields.agenda_details}</Text>
            </View>
            {picList.length > 0 ? (
              <View style={styles.items}>
                <View style={styles.label}>
                  <Image source={require('../../assets/image/renwu.png')} />
                  <Text style={styles.text}>Presenter</Text>
                </View>
                
                <View style={styles.presenterImages}>
                  {picList.map((pic, index) => (
                    <Image
                      key={index}
                      style={styles.presenterImage}
                      source={InnerImageMap[pic]}
                      alt={`${pic}`}
                    />
                  ))}
                </View>
              </View>
            ) : null}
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
  agendaContent: {
    paddingHorizontal: 20,
  },
  items: {marginBottom: 16},
  label: {display: 'flex', flexDirection: 'row', alignItems: 'center'},
  text: {marginLeft: 5, fontSize: 16, color: '#000000'},
  presenterImages: {
    display: 'flex',
    flexDirection: 'row',
    gap: 20,
    flex: 1,
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  presenterImage: {width: 100, height: 100, borderRadius: 8},
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});

export default AgendaDetail;
