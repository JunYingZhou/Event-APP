import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NAVIGATION } from '../constants/navigation';
import Home from '../screens/Home';
import EventList from '../screens/EventList';

const Stack = createNativeStackNavigator();

const HomeNavigator = () => {

  const defaultScreenOptions = () => ({
    headerShown: false,
  });
  return (
    <Stack.Navigator>
      <Stack.Screen name={NAVIGATION.eventList} component={EventList} options={defaultScreenOptions} />
      <Stack.Screen name={NAVIGATION.home} component={Home} options={defaultScreenOptions} />
    </Stack.Navigator>
  );
}

export default HomeNavigator;