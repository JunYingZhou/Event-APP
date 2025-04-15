import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Modal, Button } from 'react-native';
import useUserStore from '../../store/useUserStore/index';
import {getUserInfo} from "../../api/test/index"
import { useState } from 'react';
const Ticket: React.FC  = () => {

  const { user, setUser, clearUser } = useUserStore();
  const [isVisible, setVisible] = useState<boolean>(false);
  const [data, setData] = useState<any>('');


  const getUserInfoF = async() => {
    let data = {
      userEmail: "Jack-JK.Ye@aia.com",
      Password: "123456"
    }
   let res =  await getUserInfo(data, "/workflows/6d3cfd69182f413ebe203aec44998567/triggers/manual/paths/invoke/checkuser?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2dxp8CR57GAiQcT4s_x1YeuJQZIi3Rf5c4VscbddkZY");
    console.log('获取用户信息', res);
    setData(res)
    res && setVisible(false)
  }
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* 页面标题 */}
        <View style={styles.header}>
          <Text style={styles.title}>Ticket页面</Text>
        </View>

        {/* 主要内容区域 */}
        <View style={styles.content}>
          {/* 这里添加你的页面内容 */}
          <Text>这里是Ticket页面内容</Text>
          <Text>当前用户: {user?.name}</Text>
          <TouchableOpacity onPress={() => {setUser({name: 'Ryan', id: 1})}}>
            <Text>设置用户</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={getUserInfoF}>
            <Text>测试api</Text>
          </TouchableOpacity>
        </View>
        <Modal visible={isVisible} onRequestClose={() => setVisible(false)}>
          <View style={styles.modalContainer}>
            <Text>Hello! {data} 👋</Text>
            <Button title="关闭" onPress={() => setVisible(false)} />
          </View>
        </Modal>
      </ScrollView>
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
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 20,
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
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    margin: 20,
  },
});

export default Ticket