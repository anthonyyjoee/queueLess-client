import { Box, Flex, Text, Center, Image, Badge, FlatList, Fab } from "native-base";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { StyleSheet, StatusBar, SafeAreaView, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import { Ionicons, AntDesign, Entypo } from "@expo/vector-icons";
import SearchBar from "../components/SearchBar";
import RestoCard from "../components/RestoCard";

const HomeStack = ({ navigation }) => {
  const [restaurants, setRestaurants] = useState()

  const fetchRestaurants = async () => {
    try {
      const _restaurants = await axios.get("https://b6ca-140-0-82-242.ap.ngrok.io/restaurants");
      setRestaurants(_restaurants.data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchRestaurants()
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Fab renderInPortal={false} shadow={2} bg="#E8AA42" size="sm" icon={<Entypo name="camera" size={20} color="white" />}/>
      <Flex direction="row" w="100%" bgColor="#1F4690" h="10%" px="3">
        <Center w="87%" h="full" mr="1">
          <SearchBar />
        </Center>
        <Center ml="1">
          <Ionicons name="person-circle-sharp" size={38} color="white" />
        </Center>
      </Flex>
      <Box w="100%" h="full" px="3" pt="5">
        {
          restaurants ? (
            <FlatList
              data={restaurants}
              keyExtractor={(item) => item.id}
              renderItem={({item}) => <RestoCard data={item} navigation={navigation}/>}
            />
          ) : null
        }
      </Box>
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
});
export default HomeStack;
