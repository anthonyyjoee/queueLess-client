import { Box, Flex, Text, Center, Image, Badge } from "native-base";
import { StyleSheet, StatusBar, SafeAreaView, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import SearchBar from "../components/SearchBar";
import RestoCard from "../components/RestoCard";

const HomeStack = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Flex direction="row" w="100%" bgColor="blue.300" h="10%" px="3">
        <Center w="87%" h="full" mr="1">
          <SearchBar />
        </Center>
        <Center ml="1">
          <Ionicons name="person-circle-sharp" size={38} color="white" />
        </Center>
      </Flex>
      <Box w="100%" h="full" px="3" pt="5">
        <RestoCard navigation={navigation}/>
        <RestoCard/>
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
