import { Box, Flex, Center, Image, FlatList, Fab, ScrollView, Text } from "native-base";
import { StyleSheet, StatusBar, SafeAreaView, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import { Ionicons, Entypo } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import SearchBar from "../../components/SearchBar";
import RestoCard from "../../components/RestoCard";

const Home = ({ navigation }) => {
  const [restaurants, setRestaurants] = useState()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedResto, setSelectedResto] = useState()

  const fetchRestaurants = async () => {
    try {
      const _restaurants = await axios({
        method: "get",
        url: "https://queueless-server.herokuapp.com/user/restaurants",
        headers: { access_token: await AsyncStorage.getItem('access_token') }
      })
      setRestaurants(_restaurants.data);
      setSelectedResto(_restaurants.data)
    } catch (err) {
      console.log(err.response);
    }
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchRestaurants()
    });
    return unsubscribe;
  }, [navigation])

  useEffect(() => {
    if (selectedCategory === "All") {
      return setSelectedResto(restaurants)
    }

    if (selectedCategory !== "All") {
      return setSelectedResto(restaurants.filter(el => el.city === selectedCategory))
    }
  }, [selectedCategory])

  return (
    <SafeAreaView style={styles.container}>
      {
        !restaurants ? (
          <Center>
            <Image shadow={2} source={require("../../assets/loading.gif")} alt="Alternate Text" size="xl" />
          </Center>
        ) : (
          <>
            <Fab onPress={() => navigation.navigate("BarcodeScan")} renderInPortal={false} shadow={2} bg="#E8AA42" size="sm" icon={<Entypo name="camera" size={20} color="white" />} />
            <Flex direction="row" w="100%" bgColor="#1F4690" h="10%" px="3">
              <Center w="87%" h="full" mr="1">
                <SearchBar />
              </Center>

              <Center ml="1">
                <Ionicons name="person-circle-sharp" size={38} color="white" />
              </Center>
            </Flex>

            <ScrollView horizontal mb={3} w="full" h="7%" mt={4}>
              <TouchableOpacity style={styles.button} onPress={() => setSelectedCategory("All")}>
                <Text color="white">All</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => setSelectedCategory("jakarta")}>
                <Text color="white">Jakarta</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => setSelectedCategory("surabaya")}>
                <Text color="white">Surabaya</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => setSelectedCategory("bekasi")}>
                <Text color="white">Bekasi</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => setSelectedCategory("bogyakarta")}>
                <Text color="white">Yogyakarta</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => setSelectedCategory("bandung")}>
                <Text color="white">Bandung</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => setSelectedCategory("bogor")}>
                <Text color="white">Bogor</Text>
              </TouchableOpacity>
            </ScrollView>
            <Box w="100%" h="80%" pt="2">
              {
                restaurants ? (
                  <FlatList px={3}
                    data={selectedResto} keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <RestoCard data={item} navigation={navigation} />}
                  />
                ) : null
              }
            </Box>
          </>
        )
      }
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    backgroundColor: "#F6F6F5",
  },
  categoryContainer: {
    width: "100%",
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  categoryButton: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderWidth: 0.5,
    marginHorizontal: 5,
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 7,
    backgroundColor: "#1F4690",
    borderRadius: 7,
    alignItems: "center",
    marginHorizontal: 5
  },
});
export default Home;
