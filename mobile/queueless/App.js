import { getFocusedRouteNameFromRoute, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NativeBaseProvider } from 'native-base';
import RegisterForm from './screens/RegisterForm';
import LoginForm from './screens/LoginForm';
import Home from './screens/HomeStack';
import OrderStack from './screens/OrderStack';
import Bookings from './screens/Bookings';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Entypo, FontAwesome5, Feather } from '@expo/vector-icons'; 

export default function App() {
  const Tab = createBottomTabNavigator()

  const [isLogin, setIsLogin] = useState(false)

  const checkLogin = async () => {
    const access_token = await AsyncStorage.getItem('access_token')
    if (access_token) setIsLogin(true)
  }

  useEffect(() => {
    checkLogin()
  }, [])

  return (
    <NativeBaseProvider>
      <NavigationContainer>
        <Tab.Navigator 
          labeled={false}
          activeColor="#e91e63"
  inactiveColor="#3e2465"
          barStyle={{ backgroundColor: '#1F4690' }}
        >
          {
            !isLogin ? (
              <>
                <Tab.Screen name="Login" component={LoginForm} options={{ headerShown: false }} />
                <Tab.Screen name="Register" component={RegisterForm} options={{ headerShown: false }} />
              </>
            ) : (
              <>
                <Tab.Screen name="Home" component={Home}
                  options={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                      <Entypo name="home" size={24} color={color} />
                    ),
                    tabBarStyle: ((route) => {
                      const routeName = getFocusedRouteNameFromRoute(route) ?? ""
                      if (routeName === 'RestoDetail' || routeName === 'RestoTable' || routeName === 'OrderPage') return { display: "none" }
                      return
                    })(route),
                  })}
                />
                <Tab.Screen name="Orders" component={OrderStack} 
                  options={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (<FontAwesome5 name="list-alt" size={24} color={color} />),
                    tabBarStyle: ((route) => {
                      const routeName = getFocusedRouteNameFromRoute(route) ?? ""
                      if (routeName === 'OrderDetail' || routeName === 'Payment') return { display: "none" }
                      return
                    })(route),
                  })}
                />
                <Tab.Screen name="Bookings" component={Bookings} options={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                      <Feather name="book-open" size={24} color={color} />
                    )
                  })} />
              </>
            )
          }
        </Tab.Navigator>
      </NavigationContainer>
    </NativeBaseProvider>
  )
} 