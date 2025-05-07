import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NAVIGATION } from '../constants/navigation';
import Home from '../screens/Home';
import EventList from '../screens/EventList';
import Agenda from '../screens/Agenda';
import AgendaListItem from '../screens/AgendaListItem';
import AgendaDetail from '../screens/AgendaDetail';
import EventMessage from '../screens/EventMessage';
import EventPhotoGallery from '../screens/PhotoGallery';
import Hotel from '../screens/Hotel';
import ExecutiveMessage from '../screens/ExecutiveMessage/ExecutiveMessage';
const Stack = createNativeStackNavigator();

const HomeNavigator = () => {

  const defaultScreenOptions = () => ({
    headerShown: false,
  });
  return (
    <Stack.Navigator>
      <Stack.Screen name={NAVIGATION.eventList} component={EventList} options={defaultScreenOptions} />
      <Stack.Screen name={NAVIGATION.home} component={Home} options={defaultScreenOptions} />
      <Stack.Screen name={NAVIGATION.agenda} component={Agenda} options={defaultScreenOptions}/>
      <Stack.Screen name={NAVIGATION.agendaListItem} component={AgendaListItem} options={defaultScreenOptions}/>
      <Stack.Screen name={NAVIGATION.agendaDetail} component={AgendaDetail} options={defaultScreenOptions}/>
      <Stack.Screen name={NAVIGATION.EventMessage} component={EventMessage} options={defaultScreenOptions}/>
      <Stack.Screen name={NAVIGATION.EventPhotoGallery} component={EventPhotoGallery} options={defaultScreenOptions}/>
      <Stack.Screen name={NAVIGATION.Hotel} component={Hotel} options={defaultScreenOptions}/>
      <Stack.Screen name={NAVIGATION.ExecutiveMessage} component={ExecutiveMessage} options={defaultScreenOptions}/>
    </Stack.Navigator>
  );
}

export default HomeNavigator;