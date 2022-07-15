import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeStack from './HomeStack';

const Home = () => {
  const HomeStackSetting = createNativeStackNavigator()
    return (
      <HomeStackSetting.Navigator>
        <HomeStackSetting.Screen name="HomeStack" component={HomeStack} options={{headerShown: false}}/>
      </HomeStackSetting.Navigator>
    );
  }

  export default Home