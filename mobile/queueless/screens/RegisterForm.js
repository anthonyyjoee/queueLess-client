import { Text, Box, VStack, Heading, FormControl, Input, Link, Button, HStack, Center } from "native-base";
import { useState, useEffect } from "react";

const RegisterForm = ({ navigation }) => {
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (name, value) => {
    setRegisterData({
      ...registerData,
      [name]: value,
    });
  };

  return (
    <Center w="100%">
      <Box safeArea p="2" py="8" w="90%" maxW="290">
        <Heading size="lg" fontWeight="800" color="coolGray.800">
          QueueLess
        </Heading>

        <VStack space={3} mt="5">
          <FormControl>
            <FormControl.Label>Username</FormControl.Label>
            <Input onChangeText={(username) => onChangeHandler("username", username)} />
          </FormControl>

          <FormControl>
            <FormControl.Label>Email</FormControl.Label>
            <Input onChangeText={(email) => onChangeHandler("email", email)} />
          </FormControl>

          <FormControl>
            <FormControl.Label>Password</FormControl.Label>
            <Input type="password" onChangeText={(pwd) => onChangeHandler("password", pwd)} />
          </FormControl>

          <Button mt="2" colorScheme="indigo">
            Sign in
          </Button>

          <HStack mt="6" justifyContent="center">
            <Text fontSize="sm" color="coolGray.600">
              Already have an account?{" "}
            </Text>
            <Link 
              _text={{ color: "indigo.500", fontWeight: "medium", fontSize: "sm" }} 
              onPress={() => navigation.navigate('Login')}
            >
              Sign In
            </Link>
          </HStack>
        </VStack>
      </Box>
    </Center>
  );
};

export default RegisterForm;
