import React from 'react';
import {
  Text,
  StyleSheet,
  View,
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
import { Button, Selector, Empty  } from '@pingtou/rn-vant';
import ImageViewer from 'react-native-image-zoom-viewer';
import useUserStore from '../../store/useUserStore/index';
import useTokenStore from '../../store/useTokenStore/index';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { getAllList, getEventPhotoFolder, getEventPicture, getThumbnails } from '../../api/eventPhoto';
import useEventStore from '../../store/useEventStore';
const EventPhotoGallery: React.FC = () => {
  const { user, setUser, clearUser } = useUserStore();
  const { token, setToken, clearToken } = useTokenStore();
  const [isVisible, setVisible] = useState<boolean>(false);
  const [data, setData] = useState<any>('');
  const [userId, setUserId] = useState<string>('');
  const [userInfo, setUserInfo] = useState<object>({});
  const [listInfo, setListInfo] = useState<any>(null);
  const [agendaList, setAgendaList] = useState<any[]>([]);
  const [ThumbnailList,setThumbnail]=useState<any>([]);

  const [index, setIndex] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const navigation = useNavigation();
  const [selectedValue, setSelectedValue] = useState('java');
  const [BuOption, setBuOption] = useState<any>([]);
  const [BuValue, setBuValue] = useState<string>("");
  const [PictureList, setPictureList] = useState<any>([]);
  const [mediumList,setMediumList]=useState<any>([]);

  const [YearOption, setYearOptions] = useState<any>([]);
  const [AllData, setAllData] = useState<any>([]);
  const [YearValue, setYearValue] = useState<number>(new Date().getFullYear());
  const [showPicture, setShowPicture] = useState(false);
  const [imageIndex,setImageIndex]=useState<any>(null);
  const [imageName,setImage]=useState<string>("");
  const { eventInfo, setEventInfo, clearEventInfo } = useEventStore();


  const getAllListF = async () => {
    try {
      const res: any = await getAllList('https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists')
      console.log('获取的AllList', res);
      let listValue = res.value;
      let PhotoFolder = listValue.filter((item: any) => { return item.displayName === 'EventPhotoFolder' });
      let EventPicture = listValue.filter((item: any) => { return item.displayName === 'EventPicture' });
      // stroage photoFolderId and EventPictureId
      AsyncStorage.setItem('photoFolderId', PhotoFolder[0].id);
      AsyncStorage.setItem('EventPictureId', EventPicture[0].id);
      getEventPhotoFolderF();
      console.log('获取的PhotoFolder', PhotoFolder);
      console.log('获取的EventPicture', EventPicture);
    } catch (error) {
      console.log(error);
    }
  }

  // get area
  const getEventPhotoFolderF = async () => {
    try {
      const photoFolderId = await AsyncStorage.getItem('photoFolderId');
      // const eventInfo = await AsyncStorage.getItem('eventInfo');
      console.log('获取的photoFolderId', photoFolderId);
      const res: any = await getEventPhotoFolder(`https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/${photoFolderId}/items?$select=*&expand=fields`)
      console.log('获取的EventPhotoFolder', res);
      let eventList = res.value;
      // 从EventList中获取符合当前EventId的数据
      eventList = eventList.filter((item: any) => { return item.fields.event_id === eventInfo.eventId });
      console.log('获取的EventList', eventList);
      // 获取该EventId下所有数据的地区标题，例如Hong Kong, Singapore
      let BUs = uniqueBu(eventList);
      let BuOptions: any = [];
      BUs.forEach((bu: any) => {
        BuOptions.push({ label: bu.fields.folder_title, value: bu.fields.folder_title, eventId: bu.fields.event_id });
      });
      const BUvalue = JSON.parse(JSON.stringify(BuOptions[0].value));
      setBuOption(BuOptions);
      setBuValue(BUvalue);
    } catch (error) {
      console.log(error);
    }
  }

  function uniqueBu(arr: any[]) {
    let newArr: any = [];
    if (arr) {
      for (let item of arr) {
        if (!newArr.some((every: any) => every.fields.folder_title === item.fields.folder_title)) {
          newArr.push(item);
        }
      }
    }
    return newArr;
  }

  // fetch all event picture from eventPicture folder
  const getEventPictureF = async () => {
    try {
      console.log('进入获取图片');
      const eventPictureId = await AsyncStorage.getItem('EventPictureId');
      console.log('获取的EventPictureId', eventPictureId);
      if(eventPictureId && eventPictureId != null) {
        const res: any = await getEventPicture(`https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/${eventPictureId}/items?$select=*&expand=fields(select=event_id,BUCategoryLookupId,BUCategory,*)&top=100`);
      console.log('获取的EventPicture', res);
      let Allpicture = res.value;
      console.log(Allpicture, 'Allpicture');
      let Years = uniqueYear(Allpicture);
      let YearArr: any[] = [];
      Years.forEach(val => {
        YearArr.push({ label: val.fields.Year, value: val.fields.Year });
      })
      console.log(YearArr, 'YearArr');
      setYearOptions(YearArr);
      let filterList = [];
      if (BuOption.length > 0) {
        // console.log(BuValue,'Buvalue');
        if (BuValue) {
          filterList = Allpicture.filter((item: any) => { return item.fields.BUCategory === BuValue && item.fields.Year === YearValue });
        } else {
          filterList = Allpicture.filter((item: any) => { return item.fields.BUCategory === BuOption[0].value && item.fields.Year === YearValue });
        }
        console.log(filterList, 'filterList');
        console.log(Allpicture, 'Allpicture');
        setAllData(Allpicture);
        setPictureList(filterList);
      }
      }
    } catch (error) {
      console.log(error);
    }
  }

useEffect(() => {
  console.log(ThumbnailList, '更新后的 ThumbnailList');
}, [ThumbnailList]);

const getImageDetail = async () => {
  setLoading(true);
  let PromId: any[] = [];
  let PromReq: any[] = [];
  PictureList.forEach((val: any) => {
    PromId.push(val.fields.photo_file_uuid);
  });
  PromId.forEach(t => {
    PromReq.push(getThumbnailsF(t));
  });
  try {
    const res = await Promise.all(PromReq);
    let list = res.map(s => s.value);
    setThumbnail(list);
    let residenceList = res.map(s => ({ url: s.value[0]?.large?.url }));
    setMediumList(residenceList);
    setLoading(false);
  } catch (error) {
    setLoading(false);
  }
};

const getThumbnailsF = (id: any) => {
  return getThumbnails(`https://graph.microsoft.com/v1.0/sites/bfe36caf-8b36-44b0-9d99-694f732b2f59/lists/c10ecfed-3dd2-48a6-9dad-01ad963855b0/items/${id}/driveItem/thumbnails?select=large,medium,small`)
}

  function uniqueYear(arr: any) {
    let newArr: any[] = [];
    if (arr) {
      for (let item of arr) {
        if (!newArr.some(every => every.fields.Year === item.fields.Year)) {
          newArr.push(item);
        }

      }
    }
    return newArr;
  }


  useEffect(() => {
    getAllListF();
  }, []);

  useEffect(() => {
    getEventPictureF();
  }, [BuOption, BuValue])

  useEffect(()=>{
    console.log(PictureList,'PictureList');
    if(PictureList.length>0){
      console.log('进入获取图片详情', PictureList);
      getImageDetail();
    }else {
      setMediumList([]);
      setThumbnail([]);
    }
  },[PictureList])

  const onRefresh = async () => {
    setRefreshing(true);
    console.log('@@@');
    setRefreshing(false);
  };

  const SearchByYear = (arr: any, extend: any) => {
    console.log(arr, 'SearchByYear');
    setYearValue(arr[0]);
    let filterList = [];
    if (BuValue) {
      filterList = AllData.filter((item: any) => { return item.fields.BUCategory === BuValue && item.fields.Year === arr[0] });
      setPictureList(filterList);
      console.log(filterList, 'SearchByYear BuValue filterList');
      console.log('SearchByYear filterList is modify?', filterList);
    } else {
      filterList = AllData.filter((item: any) => { return item.fields.Year === arr[0] });
      setPictureList(filterList);
      console.log(filterList, 'SearchByYear  filterList');
      console.log('SearchByYear filterList is modify?', filterList);

    }

  }
  const searchByBU = (arr: any, extend: any) => {
    console.log(arr, 'searchByBU');
    setBuValue(arr[0]);
    if (arr.length > 0) {
      let filterList = AllData.filter((item: any) => { return item.fields.BUCategory === arr[0] && item.fields.Year === YearValue });
      console.log(filterList, 'searchByBU filterList');
      setPictureList(filterList);
      console.log('searchByBU filterList is modify?', filterList);
    }
  }

  const checkImage = (url: string, idx: number) => {
    console.log(url, idx, 'url, idx');
    console.log(mediumList[idx], 'mediumList');
    // navigation.navigate('ImageDetail', { url: url, idx: idx, mediumList: mediumList });
    setImageIndex(idx);
    setShowPicture(true);
    setImage(url);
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
            style={{ width: 26, height: 26 }}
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
            <View style={{ margin: 16 }}>
              <Selector
                options={YearOption}
                defaultValue={[new Date().getFullYear()]}
                // onChange={(arr, extend) => console.log(arr, extend.items)}
                // 修改颜色
                // style={{ backgroundColor: '#d31145' }}
                // style={{ backgroundColor: '#f0f0f0' }} // 整体背景色
                // itemStyle={{
                //   color: '#007aff', // 文本颜色
                //   backgroundColor: '#d31145', // 每项的背景色
                //   borderRadius: 4,
                //   padding: 10,
                // }}
                // activeItemStyle={{
                //   color: 'green', // 选中项的文本颜色
                //   backgroundColor: 'yellow', // 选中项的背景色
                // }}
                onChange={(arr, extend) => SearchByYear(arr,extend)}
              />
              {/* <Button type="primary">Default Button</Button> */}
            </View>

            <View style={{ margin: 16 }}>
              {/* 选择地区 */}
              <Selector
                options={BuOption}
                value={[BuValue]}
                // multiple={true}
                // onChange={(arr, extend) => console.log(arr, extend.items)}
                onChange={(arr, extend) => searchByBU(arr,extend)}
              />
            </View>
          </View>
          <View style={styles.photoList}>
            <View style={styles.ImageItem}>
              {ThumbnailList.length > 0 ? (
                ThumbnailList.map((item: any, idx: number) => (
                  <TouchableOpacity 
                    style={{ width: '48%' }}  // 这里需要同步修改
                    key={idx} 
                    onPress={() => checkImage(item[0]?.large?.url, idx)}
                  >
                    <Image
                      source={{ uri: item[0]?.large?.url }}
                      style={styles.imgItem}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                ))
              ) : (
                // <Text>No images available</Text>
                <View style={{width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Empty description="No images available" />
                </View>
              )}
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
      <Modal visible={showPicture} transparent={true} onRequestClose={() => setShowPicture(false)}>
        <ImageViewer
          imageUrls={mediumList}
          enableSwipeDown
          index={imageIndex}
          onSwipeDown={() => setShowPicture(false)}
          onCancel={() => setShowPicture(false)}
          saveToLocalByLongPress={false}
        />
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
  photoList: {
    // backgroundColor: '#d31145',
    width: "100%",
    paddingVertical: 0,
    paddingHorizontal: 20,
    marginBottom: 28
  },
  ImageItem: {
    width: '100%',               
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',  // 添加这个属性
    columnGap: 8,                    // 添加列间距
  },
  imgItem: {
    width: '100%',                   // 从 47% 调整为 48%
    aspectRatio: 1.5,
    marginBottom: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default EventPhotoGallery;
