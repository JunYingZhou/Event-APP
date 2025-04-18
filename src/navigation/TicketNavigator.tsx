import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NAVIGATION } from '../constants/navigation';
import Ticket from '../screens/Ticket';
import Agenda from '../screens/Agenda';

const Stack = createNativeStackNavigator();

const TicketNavigator = () => {

  const defaultScreenOptions = () => ({
    headerShown: false,
  });

  return (
    <Stack.Navigator>
      <Stack.Screen name={NAVIGATION.ticket} component={Ticket} 
        options={defaultScreenOptions}
      />
      {/* <Stack.Screen name={NAVIGATION.agenda} component={Agenda} 
      options={defaultScreenOptions}
      /> */}
    </Stack.Navigator>
  );
}

export default TicketNavigator;
