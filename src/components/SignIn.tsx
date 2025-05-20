import React, { useEffect, useState, useCallback } from 'react';
import { Image, View, Text, StyleSheet, Modal, ImageBackground, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
// import Toast from 'react-native-toast-message';
import ToastUtils from '../utils/toast';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useTokenStore from '../store/useTokenStore';
import useUserStore  from '../store/useUserStore';
import { UserSignIn } from "../api/user/index"
import { useNavigation } from '@react-navigation/native';
import { NAVIGATION } from '../constants/navigation';
import { networkService } from '../networking/NetworkService';

const SignIn = ({onClose, onStart}: {onClose: () => void, onStart: () => void} ) => {
    const {user, setUser, clearUser} = useUserStore();
    const {token, setToken, clearToken} = useTokenStore();
    const [visible, setVisible] = useState<boolean>(true)
    const [signUpVisible, setSignUpVisible] = useState<boolean>(false)
    // const [isShowSignUp, setIsShowSignUp] = useState<boolean>(false)
    const [userEmail, setUserEmail] = useState<string>('');
    const [code, setCode] = useState<string>('');
    const navigation = useNavigation();
    
    useEffect(() => {
      console.log('time to show up', token)
    }, [])

    const sureToSignIn = async() => {
        try {
            onStart()
            console.log({"user_identify": userEmail, "user_pwd": code})
            let res = await UserSignIn({"user_identify": userEmail, "user_pwd": code}, "https://prod-21.southeastasia.logic.azure.com/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY")
            console.log('user login', res.result?.token)
            setUser(res.result?.user_info);
            setToken(res.result?.token);
            await AsyncStorage.setItem("token", res.result?.token)
            console.log('user token', token)
            onClose()
            AsyncStorage.setItem("userEmail", userEmail)
            AsyncStorage.setItem("userPwd", code)
            navigation.navigate("Home" as never)
            // setTimeout(async() => {
            // networkService.clearAccessToken()
            // }, 15000)
            // Toast.show({
            //   type: 'success', // 这里匹配你上面 config 里的 key
            //   text1: 'Sign in successfully',
            //   text2: 'Welcome back!',
            //   position: 'top',
            //   visibilityTime: 3000,
            // });
            ToastUtils.showSuccess('sign in successfully');
            setUserEmail('');
            setCode("")
            setVisible(false)   
        } catch (error: any) {
            console.error('sign in failed', error)
            setUserEmail('');
            setCode("")
            // ToastUtils.showError('username or password is wrong');
            Alert.alert("Error", "username or password is wrong");
            onClose()
        }
    }

    const showSignUpModal = () => {
      setVisible(false)
      setSignUpVisible(true)
    }

    const cancelSignIn = () => {
      // onClose()
      setVisible(false)
      setSignUpVisible(false)
    }

    const cancelSignUp = () => {
      // onClose()
      setVisible(false)
      setSignUpVisible(false)
    }
  

  return (
    <>
        <Modal visible={visible} transparent={true} animationType="slide">
          <View style={styles.modalOverlay}>
              <View style={styles.modalBox}>
                  <ImageBackground
                      source={require("../assets/image/SignInimage.png")}
                      style={{
                          width: "100%",
                          height: 100,
                          display: 'flex',
                          justifyContent: "center",
                          position: 'relative'
                      }}
                      resizeMode='cover'
                      >
                          <View style={{display: 'flex', flexDirection: 'row', marginLeft: 24, position: 'absolute', top: 20}}>
                              <Image source={require("../assets/image/app-white.png")}  style={{height: 38, width: 38}} />
                              <Text style={{ color: 'white', fontWeight: 'bold', marginLeft: 10, fontSize: 28 }}>Sign in</Text>
                          </View>
                      </ImageBackground>
                      <View style={styles.form}>
                          <TextInput value={userEmail} onChangeText={(e) => setUserEmail(e)} placeholder='Phone number/ mail' style={{width: '100%', height: 50, borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 28}} placeholderTextColor="#888" />
                          <TextInput value={code} onChangeText={(e) => setCode(e)} placeholder='Verification Code' style={{width: '100%', height: 50, borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 28}} placeholderTextColor="#888" />
                      </View>
                      <TouchableOpacity onPress={showSignUpModal}><Text style={styles.goRegister}>No Account? sign up</Text></TouchableOpacity>

                      <View style={styles.btns}>
                          <TouchableOpacity onPress={sureToSignIn} style={styles.modalOkBtn}>
                          <Text style={{color: "white", fontSize: 16, fontWeight: 600}}>Sign in</Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={cancelSignIn} style={styles.modalCloseBtn}>
                          <Text style={{color: "#000000", fontSize: 16, fontWeight: 600, borderBottomColor: "#000000", borderBottomWidth: 1}}>Cancel</Text>
                          {/* <View style={styles.bottomLine} /> */}
                          </TouchableOpacity>
                      </View>
              </View>
          </View>
        </Modal>
        <Modal visible={signUpVisible} transparent={true} animationType="slide">
          <View style={styles.modalOverlay}>
              <View style={styles.signUpModalBox}>
                  <ImageBackground
                      source={require("../assets/image/SignInimage.png")}
                      style={{
                          width: "100%",
                          height: 100,
                          display: 'flex',
                          justifyContent: "center",
                          position: 'relative'
                      }}
                      resizeMode='cover'
                      >
                          <View style={{display: 'flex', flexDirection: 'row', marginLeft: 24, position: 'absolute', top: 20}}>
                              <Image source={require("../assets/image/app-white.png")}  style={{height: 38, width: 38}} />
                              <Text style={{ color: 'white', fontWeight: 'bold', marginLeft: 10, fontSize: 28 }}>Sign up</Text>
                          </View>
                      </ImageBackground>
                      <View style={styles.form}>
                          <TextInput value={userEmail} onChangeText={(e) => setUserEmail(e)} placeholder='Phone number/ mail' style={{width: '100%', height: 50, borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 28}} placeholderTextColor="#888" />
                          <TextInput value={code} onChangeText={(e) => setCode(e)} placeholder='Password' style={{width: '100%', height: 50, borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 28}} placeholderTextColor="#888" />
                          <TextInput value={code} onChangeText={(e) => setCode(e)} placeholder='Confirmed Password' style={{width: '100%', height: 50, borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 28}} placeholderTextColor="#888" />

                      </View>

                      <View style={styles.btns}>
                          <TouchableOpacity onPress={sureToSignIn} style={styles.modalOkBtn}>
                          <Text style={{color: "white", fontSize: 16, fontWeight: 600}}>Sign in</Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={cancelSignUp} style={styles.modalCloseBtn}>
                          <Text style={{color: "#000000", fontSize: 16, fontWeight: 600, borderBottomColor: "#000000", borderBottomWidth: 1}}>Cancel</Text>
                          {/* <View style={styles.bottomLine} /> */}
                          </TouchableOpacity>
                      </View>
              </View>
          </View>
        </Modal>
    </>

  );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      },
      modalBox: {
        width: "90%",
        height: 460,
        // padding: 20,
        backgroundColor: '#fff',
        // borderRadius: 10,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
      },
      signUpModalBox: {
        width: "90%",
        height: 527,
        // padding: 20,
        backgroundColor: '#fff',
        // borderRadius: 10,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
      },
      form: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        marginHorizontal: 24

      },
      btns: {
        display: 'flex',
        justifyContent: "space-between",
        alignItems: 'center',
        flexDirection: 'column',
        marginHorizontal: 24,
        paddingVertical: 20,
      },
      modalOkBtn: {
        height: 44,
        width: "100%",
        fontSize: 16,
        backgroundColor: '#d31145',
        borderRadius: 5,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 34,
        marginBottom: 20
      },
      modalCloseBtn: {
        height: 44,
        width: "100%",
        fontSize: 16,
        borderRadius: 5,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
        position: 'relative',
      },
      goRegister:{
        color: 'blue',
        textDecorationLine: 'underline',
        fontSize: 16,
        position: 'absolute',
        paddingLeft: 19,
        cursor: 'pointer',
        // color: blue;
        // text-decoration: underline;
        // cursor: pointer;
        // font-size: 16px;
        // padding-left: 19px;
      }
      
})

export default SignIn;