import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OrderDetail from './OrderStack/OrderDetail';
import Orders from './OrderStack/Orders';
import Payment from './OrderStack/Payment';

const OrderStack = () => {
  const OrderStackSetting = createNativeStackNavigator()
    return (
      <OrderStackSetting.Navigator>
        <OrderStackSetting.Screen name="OrderList" component={Orders} options={{ headerShown: false }}/>
        <OrderStackSetting.Screen name="OrderDetail" component={OrderDetail} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
        <OrderStackSetting.Screen name="Payment" component={Payment} options={{ headerShown: false, tabBarStyle: { display: "none" }}}/>
      </OrderStackSetting.Navigator>
    );
  }

  export default OrderStack