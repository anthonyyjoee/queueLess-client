import { Alert, VStack, HStack, Text } from "native-base"

const AlertCard = ({ status, message }) => {
  return (
    <Alert w="100%" status={status} mb={2}>
      <VStack space={2} flexShrink={1} w="100%">
        <HStack flexShrink={1} space={2} justifyContent="space-between">
          <HStack space={2} flexShrink={1}>
            <Alert.Icon mt="1" />
            <Text fontSize="md" color="coolGray.800" w="90%">
              {message}
            </Text>
          </HStack>
        </HStack>
      </VStack>
    </Alert>
  )
}

export default AlertCard