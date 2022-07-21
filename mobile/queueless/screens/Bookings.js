import { SafeAreaView, StyleSheet, StatusBar } from "react-native"
import { useEffect, useState } from "react"
import { Box, Text, Center, Image, ScrollView } from "native-base"
import axios from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage"
import BookingCard from "../components/BookingCard"

const Bookings = ({ navigation }) => {
  const [bookings, setBookings] = useState()

  const fetchBookings = async () => {
    try {
      const _bookings = await axios({
        method: "get",
        headers: { access_token: await AsyncStorage.getItem('access_token') },
        url: `https://queueless-server.herokuapp.com/user/bookings`
      })

      setBookings(_bookings.data)
    } catch (err) {
      console.log(err.response);
    }
  }

  useEffect(() => { 
    const unsubscribe = navigation.addListener('focus', () => {
      fetchBookings()
    });
    return unsubscribe;
  }, [navigation])

  return (
    !bookings ? (
      <SafeAreaView style={[styles.container, { justifyContent: "center" }]}>
        <Center>
          <Image shadow={2} source={require("../assets/loading.gif")} alt="Alternate Text" size="xl" />
        </Center>
      </SafeAreaView>
    ) : (
      <SafeAreaView style={styles.container}>
        <ScrollView style={{width: "100%", height: "100%", paddingHorizontal: 12}}>
          {bookings.length != 0 ? (bookings.map((el, i) => <BookingCard data={el} key={el.id} />)) : null}
        </ScrollView>
      </SafeAreaView>
    )
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    backgroundColor: "#F6F6F5",
    paddingTop: 12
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
  button: {
    marginTop: 2,
    backgroundColor: "#1F4690",
    width: "50%",
    height: "70%",
    alignItems: "center",
    borderRadius: 12
  }
});

export default Bookings