import { Box, Flex, Text, Image, Badge, Heading } from "native-base";
import { TouchableOpacity, StyleSheet, Animated } from "react-native";
import { useState, useEffect, useRef } from "react";

const MenuCard = ({ navigation, data }) => {
  const { name, imageUrl, id, price, description } = data;
  const [isOpen, setIsOpen] = useState(false);
  const height = useRef(new Animated.Value(1)).current;

  const setCard = (prev) => {
    return !prev;
  };

  useEffect(() => {
    Animated.timing(height, {
      toValue: isOpen ? 1 : 0,
      duration: 400,
      useNativeDriver: false
    }).start();
  }, [isOpen]);

  return (
    <TouchableOpacity onPress={() => setIsOpen((prev) => !prev)}>
      <Animated.View
        style={{
          height: height.interpolate({ inputRange: [0, 1], outputRange: [95, 150] }),
          flexDirection: "row",
          width: "95%",
          borderRadius: 8,
          overflow: "hidden",
          backgroundColor: "white",
          marginBottom: 10,
          alignSelf: "center",
        }}
      >
        <Image source={{ uri: imageUrl ? imageUrl : null }} alt="Alternate Text" size="lg" />
        <Box w="100%" px={2} pt={1}>
          <Flex direction="row" w="full">
            <Heading fontSize="md" fontWeight="normal" w="48%">
              {name}
            </Heading>
            <Box>
              <Badge variant="subtle" colorScheme="success" alignSelf="center" borderRadius={12} _text={{ fontSize: "8" }}>
                Chicken
              </Badge>
            </Box>
          </Flex>
          <Flex direction="row" w="full">
            <Text fontSize="2xs" fontWeight="light" w="43%">
              Rp. {price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
            </Text>
          </Flex>
          <Flex direction="row" w="full">
            <Text fontSize="2xs" fontWeight="light" w="70%">
              {description}
            </Text>
          </Flex>
        </Box>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    width: "95%",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "white",
    marginBottom: 10,
    alignSelf: "center",
    height: 95,
  },
});

export default MenuCard;
