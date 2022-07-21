import { Text, Box, VStack, Heading, FormControl, Input, Link, Button, HStack, Center } from "native-base";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from 'axios'

const LoginForm = () => {
  const navigation = useNavigation()
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const onChangeHandler = (name, value) => setLoginData({ ...loginData, [name]: value })

  const setLogin = async () => {
    try {
      const { data } = await axios({
        method: 'post',
        url: 'https://queueless-server.herokuapp.com/user/login',
        data: {
          email: loginData.email,
          password: loginData.password
        }
      })
      console.log(data);
      await AsyncStorage.setItem("access_token", data.data.access_token)
      await AsyncStorage.setItem("id", data.data.id.toString())
      checkLogin()
    } catch (err) {
      // console.log(err);
      console.log(err.response.data.error.message)
    }
  };

  const checkLogin = async () => {
      const access_token = await AsyncStorage.getItem("access_token");
      if (access_token) navigation.navigate('Home')
  };

  return (
    <Center w="100%">
      <Box safeArea p="2" py="8" w="90%" maxW="290">
        <Heading size="lg" fontWeight="800" color="coolGray.800">QueueLess</Heading>

        <VStack space={3} mt="5">
          <FormControl>
            <FormControl.Label>Email</FormControl.Label>
            <Input onChangeText={(email) => onChangeHandler("email", email)} />
          </FormControl>

          <FormControl>
            <FormControl.Label>Password</FormControl.Label>
            <Input type="password" onChangeText={(pwd) => onChangeHandler("password", pwd)} />
          </FormControl>

          <Button onPress={() => setLogin()} mt="2" colorScheme="indigo" >
            Sign in
          </Button>

          <HStack mt="6" justifyContent="center">
            <Text fontSize="sm" color="coolGray.600">I'm a new user.{" "}</Text>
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
