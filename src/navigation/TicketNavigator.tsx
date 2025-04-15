import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NAVIGATION } from '../constants/navigation';
import Ticket from '../screens/Ticket';

const Stack = createNativeStackNavigator();

const TicketNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={NAVIGATION.ticket} component={Ticket} />
    </Stack.Navigator>
  );
}

export default TicketNavigator;
