import { Box, Flex, Text, Image, Badge, Heading, Checkbox } from "native-base";
import { TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";

const TableCard = ({ navigation, data }) => {
  const { id, name, size } = data

  return (
    <Flex direction="row" w="100%" h={16} px={2} bg="white" shadow={1} borderRadius={2} mb={2}> 
      <Box w="80%" h="full" pt={2}>
        <Heading fontSize="md" fontWeight="normal" w="48%" ml={1}>
          { name }
        </Heading>
        <Text fontSize="2xs" ml={1}>
          { size } Person
        </Text>
      </Box>
      <Box w="20%" h="full" justifyContent="center" alignItems="center">
        <Checkbox value={id} colorScheme="info"> </Checkbox>
      </Box>
    </Flex>
  );
};
export default TableCard;
