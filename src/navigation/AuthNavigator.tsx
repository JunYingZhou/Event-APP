import React from 'react';
import {Text, View} from 'react-native';
import {NAVIGATION} from '../constants/navigation';
import Login from '../screens/Login';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();


const AuthNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        component={Login}
        name={NAVIGATION.login}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;