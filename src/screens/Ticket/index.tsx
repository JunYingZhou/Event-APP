import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import useUserStore from '../../store/useUserStore/index';
const Ticket = () => {

  const { user, setUser, clearUser } = useUserStore();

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
          <TouchableOpacity onPress={() => {setUser({name: 'Ryan'})}}>
            <Text>设置用户</Text>
          </TouchableOpacity>
          <Pressable onPress={() => {clearUser()}}>
            <Text>清除用户</Text>
          </Pressable>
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

export default Ticket