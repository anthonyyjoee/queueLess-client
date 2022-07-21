import { Box, Flex, Text, Image, Badge, Heading, Checkbox, Center } from "native-base";
import { TouchableOpacity, SafeAreaView, StyleSheet, StatusBar } from "react-native";
import { useState, useEffect } from "react";
import { AntDesign } from "@expo/vector-icons";
import axios from "axios";
import SubItem from "../../components/SubItem"
import AsyncStorage from "@react-native-async-storage/async-storage";


const OrderDetail = ({ route, navigation }) => {
  const { id, totalPrice, status, orderDate, name } = route.params
  const [menus, setMenus] = useState()

  const fetchOrderDetails = async () => {
    try {
      const data = await axios({
        method: "get",
        url: `https://queueless-server.herokuapp.com/user/orderDetails/${id}`,
        headers: { access_token: await AsyncStorage.getItem("access_token") }
      })

      setMenus(data.data.data)
    } catch (error) {
      console.log(error.response.data);
    }
  }

  useEffect(() => { fetchOrderDetails() }, [])

  return (
    !menus ? (
      <SafeAreaView style={[styles.container, { justifyContent: "center" }]}>
        <Center>
          <Image shadow={2} source={require("../../assets/loading.gif")} alt="Alternate Text" size="xl" />
        </Center>
      </SafeAreaView>
    ) : (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <AntDesign name="arrowleft" size={24} color="black" />
        </TouchableOpacity>
        <Box px={2} w="full" h="86%" mt={10}>
          <Box bg="white" w="full" py={4} px={2}>
            <Flex direction="row" w="100%" h={6} px={3} mb={2}>
              <Box w="50%" h="full">
                <Heading ml={1} alignSelf="flex-start" my="auto">
                  {name}
                </Heading>
              </Box>
              <Box w="50%" h="full">
                <Text fontSize="md" ml={1} alignSelf="flex-end" my="auto">
                  {orderDate.split("T")[0]}
                </Text>
              </Box>
            </Flex>

            <Box w="full" borderBottomWidth={1} borderBottomColor="gray.300" mb={3}></Box>

            {menus.length != 0 ? (menus.map((el, i) => <SubItem data={el} key={i} />)) : null}

            {/* Total */}
            <Box w="full" borderBottomWidth={1} borderBottomColor="gray.300"></Box>

            <Flex direction="row" w="100%" h={6} px={3} mt={1} mb={3}>
              <Box w="50%" h="full">
                <Text fontSize="lg" ml={1} alignSelf="flex-start" my="auto">
                  Total
                </Text>
              </Box>
              <Box w="50%" h="full">
                <Text fontSize="lg" ml={1} alignSelf="flex-end" my="auto">
                  {totalPrice}
                </Text>
              </Box>
            </Flex>

            <Flex direction="row" w="100%" h={6} px={3} mt={1}>
              <Box w="50%" h="full">
                <Text fontSize="lg" ml={1} alignSelf="flex-start" my="auto">
                  Status
                </Text>
              </Box>
              <Box w="50%" h="full">
                <Text fontSize="lg" ml={1} alignSelf="flex-end" my="auto" aut>
                  {
                    status == "unpaid" ? (
                      <Badge colorScheme="danger">Unpaid</Badge>
                    ) : (
                      <Badge colorScheme="success">Paid</Badge>
                    )
                  }
                </Text>
              </Box>
            </Flex>
          </Box>
        </Box>

        <Flex direction="row" w="full" h="8%" bg="white" px={2} alignItems="center" shadow={1}>
          {
            status === "unpaid" ? (
                <TouchableOpacity style={[styles.button]} onPress={() => navigation.navigate("Payment", { id, totalPrice, name })}>
                  <Text my="auto" color="white">Pay</Text>
                </TouchableOpacity>
            ) : null
          }
        </Flex>
      </SafeAreaView>
    )
  )
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    flex: 1,
    marginTop: StatusBar.currentHeight,
    backgroundColor: "#F6F6F5",
  },
  button: {
    backgroundColor: "#1F4690",
    width: "100%",
    height: "70%",
    alignItems: "center",
    borderRadius: 12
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
})

export default OrderDetail