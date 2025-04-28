import React from 'react';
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
  Linking,
  Alert,
  ActivityIndicator,
  RefreshControl,
  TextInput,
} from 'react-native';
// import RNPickerSelect from 'react-native-picker-select';
import {Picker} from '@react-native-picker/picker';
// import { Button, Selector } from '@pingtou/rn-vant';

import useUserStore from '../../store/useUserStore/index';
import useTokenStore from '../../store/useTokenStore/index';
import {useState, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import { getAllList, getEventPhotoFolder, getEventPicture } from '../../api/eventPhoto';
import useEventStore from '../../store/useEventStore';
const EventPhotoGallery: React.FC = () => {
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
  const [showCamera, setShowCamera] = useState(false);
  const navigation = useNavigation();
  const [selectedValue, setSelectedValue] = useState('java');
  const [BuOption, setBuOption]=useState<any>([]);
  const [BuValue,setBuValue]=useState<string>("");
  const [PictureList,setPictureList]=useState<any>([]);

  const [YearOption, setYearOptions]=useState<any>([]);
  const [AllData,setAllData]=useState<any>([]);
  const [YearValue,setYearValue]=useState<number>(new Date().getFullYear());


  const { eventInfo, setEventInfo, clearEventInfo } = useEventStore();


  const getAllListF = async () => {
    try {
      const res: any = await getAllList('https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists')
      console.log('获取的AllList', res);
      let listValue=res.value;
      let PhotoFolder=listValue.filter((item: any)=>{return item.displayName==='EventPhotoFolder'});
      let EventPicture=listValue.filter((item: any)=>{return item.displayName==='EventPicture'});
      // stroage photoFolderId and EventPictureId
      AsyncStorage.setItem('photoFolderId', PhotoFolder[0].id);
      AsyncStorage.setItem('EventPictureId', EventPicture[0].id);
      getEventPhotoFolderF();
      console.log('获取的PhotoFolder', PhotoFolder);
      console.log('获取的EventPicture', EventPicture);
    }catch (error) {
      console.log(error);
    } 
  }

  // get area
  const getEventPhotoFolderF = async() => {
    try {
      const photoFolderId = await AsyncStorage.getItem('photoFolderId');
      // const eventInfo = await AsyncStorage.getItem('eventInfo');
      const res: any = await getEventPhotoFolder(`https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/${photoFolderId}/items?$select=*&expand=fields`)   
      console.log('获取的EventPhotoFolder', res);
      let eventList = res.value;
      // 从EventList中获取符合当前EventId的数据
      eventList=eventList.filter((item: any)=>{return item.fields.event_id===eventInfo.eventId});
      console.log('获取的EventList', eventList);
      // 获取该EventId下所有数据的地区标题，例如Hong Kong, Singapore
      let BUs = uniqueBu(eventList);
      let BuOptions: any = [];
      BUs.forEach((bu: any)=>{
        BuOptions.push({label:bu.fields.folder_title,value:bu.fields.folder_title,eventId:bu.fields.event_id});
      });
      const BUvalue=JSON.parse(JSON.stringify(BuOptions[0].value));
      setBuOption(BuOptions);
      setBuValue(BUvalue);
    }catch (error) {
      console.log(error);
    }
  }

  function uniqueBu(arr: any[]){
    let newArr: any=[];
    if(arr){
      for(let item of arr){
        if(!newArr.some((every: any)=>every.fields.folder_title===item.fields.folder_title)){
          newArr.push(item);
        }
      }
    }
    return newArr;
  }

  // fetch all event picture from eventPicture folder
  const getEventPictureF = async() => {
    try {
      console.log('进入获取图片');
      const eventPictureId = await AsyncStorage.getItem('EventPictureId');
      console.log('获取的EventPictureId', eventPictureId);
      const res: any = await getEventPicture(`https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/${eventPictureId}/items?$select=*&expand=fields(select=event_id,BUCategoryLookupId,BUCategory,*)&top=7`);
      console.log('获取的EventPicture', res);
      let Allpicture = res.value;
      console.log(Allpicture,'Allpicture');
      let Years=uniqueYear(Allpicture);
      let YearArr: any[]=[];
      Years.forEach(val=>{
        YearArr.push({label:val.fields.Year,value:val.fields.Year});
      })
      console.log(YearArr,'YearArr');
      setYearOptions(YearArr);
      let filterList=[];   
      if(BuOption.length>0){
        // console.log(BuValue,'Buvalue');
        if(BuValue){
          filterList=Allpicture.filter((item: any)=>{return item.fields.BUCategory===BuValue&&item.fields.Year===YearValue});
        }else{
          filterList=Allpicture.filter((item: any)=>{return item.fields.BUCategory===BuOption[0].value&&item.fields.Year===YearValue});
        }
        console.log(filterList,'filterList');
        console.log(Allpicture,'Allpicture');
        setAllData(Allpicture);
        setPictureList(filterList);
      } 
    }catch (error) {
      console.log(error);
    }
  }

  function uniqueYear(arr: any){
    let newArr: any[]=[];
    if(arr){
      for(let item of arr){
        if(!newArr.some(every=>every.fields.Year===item.fields.Year)){
          newArr.push(item);
        }

      }
    }
    return newArr;
  }


  useEffect(() => {
    getAllListF();
  }, []);

  useEffect(()=>{
    getEventPictureF();
  },[BuOption, BuValue])

  const onRefresh = async () => {
    setRefreshing(true);
    // let res = await getUserInfoF();
    // getAgendaListF();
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
              Event Photo Gallery
            </Text>
          </ImageBackground>
          <View style={styles.photoSection}>
            <View style={{margin: 16, borderWidth: 1, borderColor: '#ccc'}}>
              {/* <Picker
                selectedValue={selectedValue}
                onValueChange={(itemValue, itemIndex) =>
                  setSelectedValue(itemValue)
                }>
                <Picker.Item label="Java" value="java" />
                <Picker.Item label="JavaScript" value="javascript" />
                <Picker.Item label="Python" value="python" />
              </Picker> */}
              {/* <Selector
                options={YearOption}
                defaultValue={['2024']}
                onChange={(arr, extend) => console.log(arr, extend.items)}
              /> */}
              {/* <Button type="primary">Default Button</Button> */}
            </View>

            <View>{/* 选择地区 */}

            </View>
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
  photoSection: {},
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // 半透明遮罩
  },
});

export default EventPhotoGallery;
