import { Text, Box, VStack, Heading, FormControl, Input, Link, Button, HStack, Center } from "native-base";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const LoginForm = ({ navigation }) => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const onChangeHandler = (name, value) => {
    setLoginData({
      ...loginData,
      [name]: value,
    });
  };

  const setLogin = async () => {
    try {
      await AsyncStorage.setItem("access_token", "access");
    } catch (error) {
      console.log(err);
    }
  };

  const checkLogin = async () => {
    try {
      const access_token = await AsyncStorage.getItem("access_token");

      if (access_token) return console.log(access_token);

      setLogin();
    } catch (error) {
      console.log(err);
    }
  };

  return (
    <Center w="100%">
      <Box safeArea p="2" py="8" w="90%" maxW="290">
        <Heading size="lg" fontWeight="800" color="coolGray.800">
          QueueLess
        </Heading>

        <VStack space={3} mt="5">
          <FormControl>
            <FormControl.Label>Email</FormControl.Label>
            <Input onChangeText={(email) => onChangeHandler("email", email)} />
          </FormControl>

          <FormControl>
            <FormControl.Label>Password</FormControl.Label>
            <Input type="password" onChangeText={(pwd) => onChangeHandler("password", pwd)} />
          </FormControl>

          <Button mt="2" colorScheme="indigo" onPress={() => checkLogin()}>
            Sign in
          </Button>

          <HStack mt="6" justifyContent="center">
            <Text fontSize="sm" color="coolGray.600">
              I'm a new user.{" "}
            </Text>
            <Link 
              _text={{ color: "indigo.500", fontWeight: "medium", fontSize: "sm" }} 
              onPress={() => navigation.navigate('Register')}
            >
              Sign Up
            </Link>
          </HStack>
        </VStack>
      </Box>
    </Center>
  );
};

export default LoginForm;
