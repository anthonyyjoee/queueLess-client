import { StatusBar, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { Text, Box, FlatList, Image, Button, Heading, Flex } from "native-base";
import { useState, useEffect } from "react";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import RestoSubImage from "../components/RestoSubImage";
import MenuCard from "../components/MenuCard";
import axios from "axios";

const RestoDetail = ({ route }) => {
  const { RestoId } = route.params;
  const [restaurant, setRestaurant] = useState({});
  const navigation = useNavigation();
  const [mainImg, setMainImg] = useState();

  const fetchRestaurant = async () => {
    try {
      let data = await axios.get(`https://b6ca-140-0-82-242.ap.ngrok.io/restaurants?id=${RestoId}`);
      const menus = await axios.get(`https://b6ca-140-0-82-242.ap.ngrok.io/menus?RestaurantId=${RestoId}`);
      const _restaurant = data.data[0];
      _restaurant.Menus = menus.data;
      setRestaurant(_restaurant);
      setMainImg(_restaurant.RestoImages[0]);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRestaurant();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Box w="100%" h="92%">
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <AntDesign name="arrowleft" size={24} color="black" />
        </TouchableOpacity>

        <FlatList
          w="100%"
          h="full"
          ListHeaderComponent={
            <>
              <Flex direction="row" w="100%" h="40" bg="black">
                <Image source={{ uri: mainImg }} alt="Alternate Text" w="85%" h="100%" />
                <FlatList
                  data={restaurant.RestoImages ? restaurant.RestoImages : null}
                  keyExtractor={(item) => item.id} 
                  renderItem={({ item }) => <RestoSubImage image={item} changeImage={(imgUrl) => setMainImg(imgUrl)} />}
                  w="20%" h="12" 
                />
              </Flex>
              <Box w="100%" px={3} mb={2} bg="white">
                <Heading size="md" fontWeight="200" color="coolGray.800">
                  {restaurant ? restaurant.name : null} 
                </Heading>
                <Text mt={-1} color="coolGray.500" fontSize="xs">
                  Pizza and Pasta
                </Text>
              </Box>
            </>
          }
          data={restaurant.Menus ? restaurant.Menus : null}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MenuCard data={item} />}
        />
      </Box>
      <Box w="100%" h="8%" px={4} shadow={4} bg="white">
        <Button mt="2" colorScheme="indigo">
          Book Table
        </Button>
      </Box>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    position: "absolute",
    zIndex: 20,
    marginTop: StatusBar.currentHeight - 4,
    margin: 8,
  },
  backButton2: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    position: "absolute",
    alignSelf: "flex-end",
    zIndex: 20,
    margin: 8,
  },
});

export default RestoDetail;
