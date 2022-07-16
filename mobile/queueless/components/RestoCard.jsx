import { Box, Flex, Text, Image, Badge, Heading } from "native-base";
import { TouchableOpacity, StyleSheet } from "react-native";

const RestoCard = ({ navigation, data }) => {
  const { name, RestoImages, id } = data
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        navigation.navigate("RestoDetail", { RestoId: id });
      }}
    >
      <Image source={{ uri: RestoImages[0] ? RestoImages[0] : null }} alt="Alternate Text" size="lg" />
      <Flex direction="row" h="full" w="full" p="2">
        <Heading fontSize="md" fontWeight="bold" w="48%">
          {name}
        </Heading>
        <Box>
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
