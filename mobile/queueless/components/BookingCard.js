import { Box, Flex, Text, Image, Badge, Heading, Checkbox, Center } from "native-base";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const BookingCard = ({ data }) => {
  const navigation = useNavigation()
  const { Restaurant, id, status } = data
  console.log(data);
  // const { id, totalPrice, Restaurant, createdAt, status } = data

  return (
    // <Box w="100%" h={20} px={2} bg="white" shadow={1} borderRadius={2} mb={2} pb={3}>
    //   <Flex direction="row" w="100%" h="50%" pt={2}>
    //     <Heading fontSize="md" fontWeight="normal" w="80%" ml={1}>
    //       {Restaurant.name}
    //     </Heading>
    //     <Box fontSize="2xs" bg="amber.600" h={5} w={12} justifyContent="center" alignContent="center" borderRadius={8}>
    //       <Center>
    //         <Text fontSize="2xs">
    //           sda
    //         </Text>
    //       </Center>
    //     </Box>
    //   </Flex>
    //   <Flex w="100%" h="50%" mt={1}>
    //     <Text fontSize="2xs" ml={1} mt={-3}>Booking Id: {id}</Text>
    //   </Flex>
    //   <Text fontSize="2xs" ml={1} mt={-3} alignSelf="flex-end" mb={10} mr={2}>
    //     12.00
    //   </Text>
    // </Box>

    <Box w="100%" h={20} px={2} bg="white" shadow={1} borderRadius={2} mb={2} pb={3} pr={4}>
        <Flex direction="row" w="100%" h="50%" pt={2}>
          <Heading fontSize="md" fontWeight="normal" w="80%" ml={1}>
            {Restaurant.name}
          </Heading>

          <Text fontSize="lg" my="auto" >
            {
              status ? (
                <Badge colorScheme="danger">{status}</Badge>
              ) : (
                <Badge colorScheme="success">Null</Badge>
              )
            }
          </Text>
        </Flex>

        <Flex w="100%" h="50%" mt={1}>
          <Text fontSize="2xs" ml={1} mt={-3}>Booking Id: {id}</Text>
        </Flex>

        <Text fontSize="xs" ml={1} mt={-3} alignSelf="flex-end" mb={10}>
          {/* {
          createdAt.getFullYears()
          } */}
          2022-07-20
        </Text>
      </Box>
  );
};
export default BookingCard;
