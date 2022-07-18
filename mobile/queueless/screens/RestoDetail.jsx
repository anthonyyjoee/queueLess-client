import { StatusBar, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { Text, Box, FlatList, Image, Heading, Flex } from "native-base";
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

  useEffect(() => fetchRestaurant(), []);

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
            <Box>
              <Flex direction="row" w="100%" h="40" bg="black" mb={3}>
                <Image source={{ uri: mainImg }} alt="Alternate Text" w="100%" h="100%" />
                <Box px={3} mb={2} bg="#E8AA42" position="absolute" style={{ marginTop: 100 }}>
                  <Heading size="lg" color="#fff6e5">
                    {restaurant ? restaurant.name : null}
                  </Heading>
                  <Text mt={-1} color="#FFE5B4" fontSize="xs">
                    Pizza and Pasta
                  </Text>
                </Box>
              </Flex>
              <FlatList
                data={restaurant.RestoImages ? restaurant.RestoImages : null}
                keyExtractor={(item) => item.id}
                horizontal
                renderItem={({ item }) => <RestoSubImage image={item} changeImage={(imgUrl) => setMainImg(imgUrl)} />}
                w="full"
                h="12"
              />
            </Box>
          }
          data={restaurant.Menus ? restaurant.Menus : null}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MenuCard data={item} />}
        />
      </Box>
      <Box w="100%" h="8%" px={4} shadow={4} bg="white" justifyContent="center">
        <TouchableOpacity
          style={{ marginTop: 2, backgroundColor: "#1F4690", width: "100%", height: "70%", alignItems: "center", borderRadius: 12 }}
          onPress={() => navigation.navigate("RestoTable", { RestoId: RestoId })}
        >
          <Text my="auto" color="white">
            Book Table
          </Text>
        </TouchableOpacity>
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
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    position: "absolute",
    zIndex: 20,
    margin: 8,
  },
});

export default RestoDetail;
