import { Box, Flex, Text, Image, Badge, Heading, Checkbox } from "native-base";
import { TouchableOpacity, StyleSheet, Animated } from "react-native";
import { useState, useEffect, useRef } from "react";

const MenuCardOrder = ({ navigation, data }) => {
    const { name, imgUrl, id, price, description } = data;
    const [isOpen, setIsOpen] = useState(false);
    const height = useRef(new Animated.Value(1)).current;
    const val = `${id.toString()},${price.toString()}`

    const styles = StyleSheet.create({
        card: {
            height: height.interpolate({ inputRange: [0, 1], outputRange: [95, 150] }),
            flexDirection: "row",
            width: "95%",
            borderRadius: 8,
            overflow: "hidden",
            backgroundColor: "white",
            marginBottom: 10,
            alignSelf: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 4.84,
            elevation: 5,
        },
    });

    useEffect(() => {
        Animated.timing(height, {
            toValue: isOpen ? 1 : 0,
            duration: 400,
            useNativeDriver: false,
        }).start();
    }, [isOpen]);

    return (
        <TouchableOpacity onPress={() => setIsOpen((prev) => !prev)}>
            <Animated.View
                style={styles.card}
            >
                <Image source={{ uri: imgUrl ? imgUrl : null }} alt="Alternate Text" size="lg" />
                <Box w="60%" px={2} pt={1}>
                    <Flex direction="row" w="full">
                        <Heading fontSize="md" fontWeight="normal" w="48%">
                            {name}
                        </Heading>
                    </Flex>
                    <Flex direction="row" w="full">
                        <Text fontSize="2xs" fontWeight="light" w="43%">
                            Rp. {price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
                        </Text>
                    </Flex>
                    <Flex direction="row" w="full">
                        <Text fontSize="2xs" fontWeight="light" w="100%">
                            {description}
                        </Text>
                    </Flex>
                </Box>
                <Box w="20%" h="full" justifyContent="center" alignItems="center" borderLeftColor="coolGray.300" borderLeftWidth={0.5}>
                    {val ? <Checkbox value={val} colorScheme="info"> </Checkbox> : null}
                </Box>
            </Animated.View>
        </TouchableOpacity>
    );
};

export default MenuCardOrder;
