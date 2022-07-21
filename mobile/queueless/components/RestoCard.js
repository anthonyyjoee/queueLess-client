import { Flex, Text, Image, Heading } from "native-base";
import { TouchableOpacity, StyleSheet } from "react-native";
import { EvilIcons } from '@expo/vector-icons';

const RestoCard = ({ navigation, data }) => {
  const { name, RestoImages, id, type, city } = data
  console.log(data);
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("RestoDetail", { RestoId: id })}
    >
      <Image source={{ uri: RestoImages[0] ? RestoImages[0].imgUrl : "https://images.unsplash.com/photo-1658134202997-d398c3e9199a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80" }} alt="Alternate Text" size="lg" />
      <Flex h="full" w="full" p="2">
        <Heading fontSize="md" fontWeight="bold" w="70%">{name}</Heading>
        <Text fontSize="xs">{type}</Text>
        
        <Flex direction="row" mt={1} ml={-1}>
          <EvilIcons name="location" size={20} color="black" />
          <Text fontSize="xs" justifyContent="center">
            {city}
          </Text>
        </Flex>
      </Flex>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    width: "100%",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "white",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4.84,
    elevation: 5,
  },
});

export default RestoCard;
