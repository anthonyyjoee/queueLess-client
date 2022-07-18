import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeStack from './HomeStack';
import RestoDetail from './RestoDetail';
import RestoTable from './RestoTable';


const Home = () => {
  const HomeStackSetting = createNativeStackNavigator()
    return (
      <HomeStackSetting.Navigator>
        <HomeStackSetting.Screen name="HomeStack" component={HomeStack} options={{ headerShown: false }}/>
        <HomeStackSetting.Screen name="RestoDetail" component={RestoDetail} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
        <HomeStackSetting.Screen name="RestoTable" component={RestoTable} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
      </HomeStackSetting.Navigator>
    );
  }

  export default Home