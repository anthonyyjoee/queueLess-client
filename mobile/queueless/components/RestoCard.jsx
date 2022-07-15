import { Box, Flex, Text, Image, Badge } from "native-base";
import { TouchableOpacity, StyleSheet } from "react-native";

const RestoCard = ({ navigation }) => {
  return (
    <TouchableOpacity
      style={styles.card}
    >
      <Image source={{ uri: "https://wallpaperaccess.com/full/317501.jpg" }} alt="Alternate Text" size="xl" />
      <Flex direction="row" h="full" w="full" p="2">
        <Text fontSize="md" fontWeight="bold" w="43%">
          Pizza Hut
        </Text>
        <Box pt={1}>
          <Badge variant="subtle" colorScheme="success" alignSelf="center" borderRadius={12} _text={{ fontSize: "8" }}>
            Chicken
          </Badge>
        </Box>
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
  },
});

export default RestoCard;
