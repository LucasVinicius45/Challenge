import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';

import { SaveInformation } from './SaveInformation';
import Login from './Pages/Login';
import Cadastro from './Pages/Cadastro';
import Home from './Pages/Home';
import Meta from './Pages/Meta';
import Horas from './Pages/Horas';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Cadastro: undefined;
  Meta: undefined;
  Horas: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {

    useEffect(() => {SaveInformation();}, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name='Login' component={Login} options={{ headerShown: false }}/>
        <Stack.Screen name='Home' component={Home} options={{ headerShown: false }}/>
        <Stack.Screen name='Cadastro' component={Cadastro} options={{ headerShown: false }}/>
        <Stack.Screen name='Horas' component={Horas} options={{ headerShown: false }}/>
        <Stack.Screen name='Meta' component={Meta} options={{ headerShown: false }}/>
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
};
