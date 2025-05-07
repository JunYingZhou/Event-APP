import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NAVIGATION } from '../constants/navigation';
import My from '../screens/My';

const Stack = createNativeStackNavigator();

const defaultScreenOptions = () => ({
  headerShown: false,
});

const MyNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={NAVIGATION.my} component={My} options={defaultScreenOptions}  />
    </Stack.Navigator>
  );
}

export default MyNavigator;
