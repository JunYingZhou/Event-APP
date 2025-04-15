import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { useColorScheme } from 'react-native';
// import { useSelector } from 'react-redux';
import useUserStore from '../store/useUserStore/index';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';
import { theme } from '../theme/index';

const RootNavigator = () =>  {
    // const user = useSelector(getUser);
    const { user, setUser, clearUser } = useUserStore();
    const scheme = useColorScheme() || 'light';
    // setUser(null);
    return (
      <NavigationContainer theme={theme[scheme]}>
        {user ? <AppNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    );
  }

export default RootNavigator;
  