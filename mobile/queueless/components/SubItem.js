import { Box, Flex, Text, Image, Badge, Heading, Checkbox, Center } from "native-base";
import { TouchableOpacity, SafeAreaView, StyleSheet, StatusBar } from "react-native";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SubItem = ({ data }) => {


  const { Menu } = data
  return (
    <Flex direction="row" w="100%" h={6} px={3} mb={3}>
      <Box w="50%" h="full">
        <Text fontSize="sm" ml={1} alignSelf="flex-start" my="auto">
          {Menu.name}
        </Text>
      </Box>
      <Box w="50%" h="full">
        <Text fontSize="sm" ml={1} alignSelf="flex-end" my="auto">
          Rp. {Menu.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
        </Text>
      </Box>
    </Flex>
  )
}

export default SubItem