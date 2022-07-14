import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import LoginForm from './screens/LoginForm';
import { NativeBaseProvider, Center } from 'native-base';

export default function App() {
  return (
    <NativeBaseProvider>
      <Center w="100%">
        <LoginForm/>
      </Center>
    </NativeBaseProvider>
  )
}