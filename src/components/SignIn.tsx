import React, { useEffect, useState } from 'react';
import { Image, View, Text, StyleSheet, Modal, ImageBackground, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';

import useTokenStore from '../store/useTokenStore';
import useUserStore  from '../store/useUserStore';
import { UserSignIn } from "../api/user/index"
import { useNavigation } from '@react-navigation/native';
import { NAVIGATION } from '../constants/navigation';


const SignIn = ({onClose, onStart}: {onClose: () => void, onStart: () => void} ) => {
    const {user, setUser, clearUser} = useUserStore();
    const {token, setToken, clearToken} = useTokenStore();
    const [visible, setVisible] = useState<boolean>(true)
    const [userEmail, setUserEmail] = useState<string>('');
    const [code, setCode] = useState<string>('');
    const navigation = useNavigation();
    

    const sureToSignIn = async() => {
        try {
            onStart()
            console.log({"user_identify": userEmail, "user_pwd": code})
            let res = await UserSignIn({"user_identify": userEmail, "user_pwd": code}, "https://prod-21.southeastasia.logic.azure.com/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY")
            console.log('user login', res.result?.user_info)
            setUser(res.result?.user_info);
            setToken(res.result?.token);
            onClose()
            navigation.navigate("Home" as never)
            setVisible(false)   
        } catch (error: any) {
            console.error('sign in failed', error)
            onClose()
            Alert.alert("Failed", error.message)
        }
    }

    const cancelSignIn = () => {
      // onClose()
    }

    
  return (
    <Modal visible={visible} transparent={true} animationType="slide">
        {/* {onClose && (
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={{color: '#fff'}}>关闭</Text>
            </TouchableOpacity>
        )} */}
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
                            <Image source={require("../assets/image/AIALogo.png")}  style={{height: 38, width: 38}} />
                            <Text style={{ color: 'white', fontWeight: 'bold', marginLeft: 10, fontSize: 28 }}>Sign in</Text>
                        </View>
                    </ImageBackground>
                    <View style={styles.form}>
                        <TextInput value={userEmail} onChangeText={(e) => setUserEmail(e)} placeholder='Phone number/ mail' style={{width: '100%', height: 50, borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 28}} placeholderTextColor="#888" />
                        <TextInput value={code} onChangeText={(e) => setCode(e)} placeholder='Verification Code' style={{width: '100%', height: 50, borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 28}} placeholderTextColor="#888" />
                    </View>
                    <View style={styles.btns}>
                        <TouchableOpacity onPress={sureToSignIn} style={styles.modalOkBtn}>
                        <Text style={{color: "white", fontSize: 18}}>Sign in</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={cancelSignIn} style={styles.modalCloseBtn}>
                        <Text style={{color: "#000000", fontSize: 18}}>Cancel</Text>
                        {/* <View style={styles.bottomLine} /> */}
                        </TouchableOpacity>
                    </View>
            </View>
        </View>
    </Modal>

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
      form: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 50,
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
        height: 50,
        width: "100%",
        backgroundColor: '#d31145',
        borderRadius: 5,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
      modalCloseBtn: {
        height: 50,
        width: "100%",
        borderRadius: 5,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 30,
        position: 'relative'
      }
      
})

export default SignIn;