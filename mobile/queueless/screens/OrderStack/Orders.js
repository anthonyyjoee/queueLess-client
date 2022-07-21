import AsyncStorage from "@react-native-async-storage/async-storage"
import axios from "axios"
import { FlatList, Center, Image } from "native-base"
import { useEffect, useState } from "react"
import { SafeAreaView, StyleSheet, StatusBar } from "react-native"
import OrderCard from "../../components/OrderCard"

const Orders = ({ navigation }) => {
  const [orders, setOrders] = useState()

  const fetchOrders = async () => {
    try {
      const _orders = await axios({
        method: "get",
        headers: { access_token:  await AsyncStorage.getItem('access_token')},
        url: `https://queueless-server.herokuapp.com/user/orders/user/${await AsyncStorage.getItem('id')}`
      })

      setOrders(_orders.data.data)
    } catch (err) {
      console.log(await AsyncStorage.getItem('access_token'));
      console.log(err.response.data.error);
    }
  }

  useEffect(() => { 
    fetchOrders()
  }, [])

  useEffect(() => { 
    const unsubscribe = navigation.addListener('focus', () => {
      fetchOrders()
    });
    return unsubscribe;
  }, [navigation])

  return (
    !orders ? (
      <SafeAreaView style={[styles.container, { justifyContent: "center" }]}>
        <Center>
          <Image shadow={2} source={require("../../assets/loading.gif")} alt="Alternate Text" size="xl" />
        </Center>
      </SafeAreaView>
    ) : (
      < SafeAreaView style={styles.container} >
            <FlatList px={3}
              data={orders} keyExtractor={(item) => item.id}
              renderItem={({ item }) => <OrderCard navigation={navigation} data={item} />}
            />
      </SafeAreaView >
    )
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    backgroundColor: "#F6F6F5",
    paddingTop: 12
  }
});

export default Orders