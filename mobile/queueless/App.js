import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { getFocusedRouteNameFromRoute, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NativeBaseProvider, Center } from 'native-base';
import RegisterForm from './screens/RegisterForm';
import LoginForm from './screens/LoginForm';
import { Ionicons } from '@expo/vector-icons';
import Home from './screens/Home';

export default function App() {
  const Tab = createBottomTabNavigator()

  return (
    <NativeBaseProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Login" component={LoginForm} options={{ headerShown: false }} />
          <Tab.Screen name="Register" component={RegisterForm} options={{ headerShown: false }} />
          <Tab.Screen name="Home" component={Home}
            options={({ route }) => ({
              headerShown: false,
              tabBarStyle: ((route) => {
                const routeName = getFocusedRouteNameFromRoute(route) ?? ""
                if ( routeName === 'RestoDetail' || routeName === 'RestoTable' ) return { display: "none" }
                return
              })(route),
            })}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </NativeBaseProvider>
  )
} 