/*
 * @Author: zjy 3497577844@qq.com
 * @Date: 2025-04-15 15:43:20
 * @LastEditors: zjy 3497577844@qq.com
 * @LastEditTime: 2025-04-15 18:21:28
 * @FilePath: \TssTemplate\src\screens\Login\index.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Button } from 'react-native';
import useUserStore from '../../store/useUserStore/index'

const Login = () => {
  const { user, setUser, clearUser } = useUserStore();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* 页面标题 */}
        <View style={styles.header}>
          <Text style={styles.title}>登录页面</Text>
        </View>

        {/* 主要内容区域 */}
        <View style={styles.content}>
          {/* 这里添加你的页面内容 */}
          <Text>这里是登录页面内容</Text>
          <Button title="登录" onPress={() => setUser({ name: 'John Doe', id: 30 })} />
          <Button title="退出登录" onPress={() => clearUser()} />
        </View>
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
});

export default Login