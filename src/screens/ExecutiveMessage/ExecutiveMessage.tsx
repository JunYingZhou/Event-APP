import React, {useState} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  Image,
  View,
  TouchableOpacity,
  Dimensions,
  Modal,
} from 'react-native';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

const USERS = [
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Lee Yuan Siong',
    description: 'AIA Group Chief Executive and President',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Mari Elka Pangestu',
    description: 'AIA Group Board Director',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Nor Shamsiah Mohd Yunus',
    description: 'AIA Group Board Director',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Herve Lievore',
    description: 'Market Economist and Investment Consultant',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Garth Jones',
    description: 'AIA Group Chief Financial Officer',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Leo Grepin',
    description: 'AIA Group Chief Strategy Officer',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Tan Hak Leh',
    description: 'AIA Group Regional Chief Executive',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Jacky Chan',
    description:
      'AIA Group Regional Chief Executive and Chief Distribution Officer',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Biswa Misra',
    description: 'AIA Group Chief Technology and Operations Officer',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Stuart A. Spencer',
    description: 'AIA Group Chief Marketing Officer',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'David Ku',
    description: 'Chief Executive Officer, WeBank',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Peter Hinssen',
    description: 'Entrepreneur, keynote speaker and author',
    summary: '',
  },
  {
    avatar: require('../../assets/image/MyGrey.png'),
    name: 'Melati Wijsen',
    description:
      'AIA Global Ambassador and Founder, YOUTHTOPIA and Bye Bye Plastics',
    summary: '',
  },
];

function ExecutiveMessage(): React.JSX.Element {
  const [modalVisible, setShowModal] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<any>(USERS[0]);

  const OpenDetails = (user: any) => {
    setSelectedItem(user);
    setShowModal(true);
  };

  const renderItem = ({item}: {item: any}) => (
    <TouchableOpacity
      onPress={() => OpenDetails(item)}
      style={styles.ContentDl}>
      <View style={styles.ContentDt}>
        <Image source={item.avatar} resizeMode='contain' style={styles.ContentImage} />
      </View>
      <View style={styles.ContentDd}>
        <Text style={styles.Title}>
          Leader {item.name.slice(0, 1)}
          </Text>
        <Text style={styles.KnowMore}>
          {/* {item.description} */}
          Director
          </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.HomeContainer}>
      <View style={styles.header}>
        <Image
          source={require('../../assets/image/app-white.png')}
          style={{width: 26, height: 26}}
          resizeMode="contain"
        />
      </View>
      <View style={styles.HomeWrapper}>
        <View style={styles.Banner}>
          <Image
            source={require('../../assets/image/HomeBanner1.png')}
            style={{width: screenWidth, height: 200}}
            resizeMode="cover"
          />
          <View style={styles.BreadCrumb}>
            <Text style={styles.BreadCrumbText}>Speakers</Text>
          </View>
        </View>
        <FlatList
          data={USERS}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          contentContainerStyle={styles.ExecutiveContent}
        />
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setShowModal(false)}>
          <View style={styles.MessageModal}>
            <View style={styles.dd}>
              <Image source={selectedItem.avatar} resizeMode='contain' style={styles.avatar} />
              <View style={styles.PeopleName}>
                <Text style={styles.Title}>
                  {/* {selectedItem.name} */}
                  Leader {selectedItem.name.slice(0, 1)}
                  </Text>
                <Text style={styles.description}>
                  {/* {selectedItem.description} */}
                  Director
                </Text>
              </View>
              {/* </View> */}
              {/* <View style={styles.dd}> */}
              <View>
                <View style={styles.PeopleDescription}>
                  <Text>
                    {/* Mr. Lee Yuan Siong, aged 58, is an Executive Director and
                    the Group Chief Executive and President of the company
                    having been appointed on 1 June 2020. Mr. Lee is also a
                    member of the Risk Committee of the company. He joined the
                    Group in March 2020 and has more than 30 years of experience
                    in the insurance sector. He is a director of various
                    companies within the Group including acting as Chairman and
                    Chief Executive Officer of AIA Company Limited. */}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit ea, quasi obcaecati voluptas perferendis est possimus animi provident minima ratione nemo libero vel optio nulla ab similique cum fugit doloremque.
                  </Text>
                  <Text>
                    {/* Prior to his current role, Mr. Lee was an executive director
                    of Ping An Insurance. */}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit ea, quasi obcaecati voluptas perferendis est possimus animi
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowModal(false)}>
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  HomeContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  HomeWrapper: {
    flex: 1,
    width: screenWidth,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    backgroundColor: '#d31145',
    paddingHorizontal: 16,
  },
  Banner: {
    position: 'relative',
    width: screenWidth,
  },
  BreadCrumb: {
    position: 'absolute',
    top: '10%',
    left: 16,
  },
  BreadCrumbText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
  },
  ExecutiveContent: {
    padding: 10,
    backgroundColor: '#fff',
  },
  ContentDl: {
    width: screenWidth * 0.45,
    margin: 5,
    borderRadius: 8,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.09,
    shadowRadius: 7.2,
    elevation: 4,
  },
  ContentDt: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  ContentImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  ContentDd: {
    padding: 8,
    alignItems: 'center',
  },
  Title: {
    fontSize: 16,
    color: '#333d47',
    fontWeight: '600',
    textAlign: 'center',
  },
  KnowMore: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  MessageModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    width: screenWidth * 0.9,
    maxHeight: screenHeight * 0.8,
  },
  dt: {
    alignItems: 'center',
    padding: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  PeopleName: {
    marginTop: 10,
    alignItems: 'center',
  },
  description: {
    color: '#333d47',
    fontSize: 14,
    textAlign: 'center',
  },
  dd: {
    padding: 20,
    width: screenWidth * 0.8,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
  },
  PeopleDescription: {
    marginTop: 20,
    fontSize: 14,
    color: '#333d47',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#d31145',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ExecutiveMessage;
