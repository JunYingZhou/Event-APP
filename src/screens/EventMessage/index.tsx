import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Button,
  ImageBackground,
  Image,
} from 'react-native';
import useUserStore from '../../store/useUserStore/index';

const EventMessage: React.FC = () => {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/image/app-white.png')}
            style={{width: 26, height: 26}}
            resizeMode="contain"
          />
        </View>
        <ImageBackground
          source={require('../../assets/image/EventMessage.png')}
          style={{
            width: '100%',
            height: 200,
            marginBottom: 28,
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          }}></ImageBackground>
        <View style={styles.content}>
          <Text style={styles.text}>
            We are thrilled to unveil this year's Leadership Conference with the
            inspiring theme of "Making a Difference." This theme underscores
            AIA's profound impact on our customers, advisors, employees, and the
            communities we serve. Dive into the details of this dynamic event
            below and secure your spot by registering today.
          </Text>
          <Text style={styles.text}>
            Explore the thought-provoking agenda, featuring insights from our
            esteemed senior leaders and industry experts. Delve into discussions
            on pivotal subjects such as the economic and social trends
            influencing our landscape, the transformative healthcare landscape
            in Asia, the latest in emerging technologies, and effective
            leadership strategies that drive success. Join us as we come
            together to make a difference and shape a brighter future.
          </Text>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
  banner: {
    width: '100%',
    backgroundColor: 'red',
    height: 200,
  },
  content: {
    paddingHorizontal: 20,
    marginBottom: 28
  },
  text: {
    marginBottom: 17
  }
});

export default EventMessage;
