import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import LoginForm from './screens/LoginForm';
import RegisterForm from './screens/RegisterForm';
import { NativeBaseProvider, Center } from 'native-base';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

export default function App() {
  const Tab = createBottomTabNavigator()

  return (
    <NativeBaseProvider>
      <NavigationContainer>
          <Tab.Navigator>
            <Tab.Screen name="Login" component={LoginForm} options={{ headerShown: false }}/>
            <Tab.Screen name="Register" component={RegisterForm} options={{ headerShown: false }}/>
          </Tab.Navigator>
      </NavigationContainer>
    </NativeBaseProvider>
  )
} 