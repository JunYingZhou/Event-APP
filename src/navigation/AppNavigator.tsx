import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';

// Screens
import Home from '../screens/Home';
import Ticket from '../screens/Ticket';
import My from '../screens/My';

// Components
import TabBarIcon from '../components/TabBarIcon';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  // const { colors } = useTheme();
  
  const screenOptions = ({
    route
  }: {
    route: { name: string };
  }): BottomTabNavigationOptions => ({
    headerShown: false,
    tabBarActiveTintColor: '#E00842',
    tabBarInactiveTintColor:  '#8E8E93',
    tabBarIcon: ({ color }) => (
      <TabBarIcon color={color} name={route.name} />
    ),
  });
  return (
    // <NavigationContainer>
      <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Ticket" component={Ticket} />
        <Tab.Screen name="My" component={My} />
      </Tab.Navigator>
    // </NavigationContainer>
  );
};

export default AppNavigator;