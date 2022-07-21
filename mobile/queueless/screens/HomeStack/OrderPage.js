import { StatusBar, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { Text, Box, FlatList, Image, Heading, Flex, Checkbox } from "native-base";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import MenuCardOrder from "../../components/MenuCardOrder";
import axios from "axios";
import { collection, addDoc, setDoc, doc } from "firebase/firestore"; 
import { db } from "../../config/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AlertCard from "../../components/AlertCard";

const OrderPage = ({ route }) => {
  const navigation = useNavigation();
  const { data } = route.params
  const [restaurant, setRestaurant] = useState({});
  const [menus, setMenus] = useState([]);
  const [success, setSuccess] = useState();

  const fetchRestaurant = async () => {
    const RestoId = JSON.parse(data).RestaurantId

    try {
      const { data } = await axios({
        method: "get",
        url: `https://queueless-server.herokuapp.com/user/restaurants/${RestoId}`,
        headers: { access_token: await AsyncStorage.getItem('access_token') }
      })


      setRestaurant(data.data);
    } catch (err) {
      console.log(err.response);
    }
  };

  const createOrder = async () => {
    console.log("masuk");
    try {
      let totalPrice = 0
      let MenusId = []
      menus.forEach(el => {
        const tmp = el.split(',')
        totalPrice += +tmp[1]
        MenusId.push({MenuId: +tmp[0]})
      })

      const { data: insertOrder } = await axios({
        method: "post",
        url: `https://queueless-server.herokuapp.com/user/order-headers`,
        headers: { access_token: await AsyncStorage.getItem('access_token') },
        data: {
          totalPrice: totalPrice,
          status: 'unpaid',
          RestaurantId: JSON.parse(data).RestaurantId,
          TableId: JSON.parse(data).TableId,
          MenusId: MenusId
        }
      })

      await setDoc(doc(db, restaurant.name, insertOrder.orderHeaderId.toString()), {
        id: insertOrder.orderHeaderId,
        status: "unpaid",
        table: JSON.parse(data).TableName,
        totalPrice: totalPrice
      })


      setSuccess({message: insertOrder.message})
    } catch (err) {
      console.log(err.message)
    }
  }

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        navigation.navigate('HomeStack')
      }, 3000);
    }
  }, [success])

  useEffect(() => {
    fetchRestaurant()
  }, []);

  return (
    <SafeAreaView style={styles.container}>

      {/* content */}
      {success ? (<AlertCard status="success" message={success.message} />) : null}
      <Box w="100%" h="92%" pt={3}>

        <Checkbox.Group onChange={(val) => setMenus(val)} value={menus}>
          <FlatList 
            w="100%" h="full"
            data={restaurant ? restaurant.Menus : null}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <MenuCardOrder data={item} />}
          />
        </Checkbox.Group>
      </Box>

      {/* action */}
      <Flex direction="row" spaceBettwen  w="100%" h="8%" px={4} shadow={4} bg="white" justifyContent="center">
        <TouchableOpacity style={[styles.button, {marginRight: 2}]} onPress={() => navigation.navigate("HomeStack")}>
          <Text my="auto" color="white">Back</Text>
        </TouchableOpacity>

        {
          menus.length == 0 ? (
            <Box style={[styles.button, {marginLeft: 2, backgroundColor: "gray"}]}>
              <Text my="auto" color="white">Order</Text>
            </Box>
          ) : (
            <TouchableOpacity style={[styles.button, {marginLeft: 2}]} onPress={() => createOrder()}>
              <Text my="auto" color="white">Order</Text>
            </TouchableOpacity>
          )
        }
      </Flex>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    backgroundColor: "#F6F6F5",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    backgroundColor: "white",
    position: "absolute",
    zIndex: 20,
    margin: 8,
  },
  button : { 
    marginTop: 2, 
    backgroundColor: "#1F4690", 
    width: "50%", 
    height: "70%", 
    alignItems: "center", 
    borderRadius: 12 
  }
});

export default OrderPage