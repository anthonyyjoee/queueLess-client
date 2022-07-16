import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeStack from './HomeStack';
import RestoDetail from './RestoDetail';


const Home = () => {
  const HomeStackSetting = createNativeStackNavigator()
    return (
      <HomeStackSetting.Navigator>
        <HomeStackSetting.Screen name="HomeStack" component={HomeStack} options={{ headerShown: false }}/>
        <HomeStackSetting.Screen name="RestoDetail" component={RestoDetail} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
      </HomeStackSetting.Navigator>
    );
  }

  export default Home