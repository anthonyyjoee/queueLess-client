import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './HomeStack/Home';
import RestoDetail from './HomeStack/RestoDetail';
import RestoTable from './HomeStack/RestoTable';
import BarcodeScan from './HomeStack/BarcodeScan';
import OrderPage from './HomeStack/OrderPage';

const HomeStack = () => {
  const HomeStackSetting = createNativeStackNavigator()
    return (
      <HomeStackSetting.Navigator>
        <HomeStackSetting.Screen name="HomeStack" component={Home} options={{ headerShown: false }}/>
        <HomeStackSetting.Screen name="RestoDetail" component={RestoDetail} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
        <HomeStackSetting.Screen name="RestoTable" component={RestoTable} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
        <HomeStackSetting.Screen name="BarcodeScan" component={BarcodeScan} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
        <HomeStackSetting.Screen name="OrderPage" component={OrderPage} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
      </HomeStackSetting.Navigator>
    );
  }

  export default HomeStack