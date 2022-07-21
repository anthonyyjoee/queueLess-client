import { Box, Flex, Text, Image, Badge, Heading, Checkbox, Center } from "native-base";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const OrderCard = ({ data }) => {
  const navigation = useNavigation()
  const { id, totalPrice, Restaurant, createdAt, status } = data
  const _totalPrice = `Rp. ${totalPrice.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
  const _data = {
    id: id,
    totalPrice: _totalPrice,
    status: status,
    orderDate: createdAt,
    name: Restaurant.name
  }

  return (
    <TouchableOpacity onPress={() => navigation.navigate("OrderDetail", _data)}>
      <Box w="100%" h={20} px={2} bg="white" shadow={1} borderRadius={2} mb={2} pb={3} pr={4}>
        <Flex direction="row" w="100%" h="50%" pt={2}>
          <Heading fontSize="md" fontWeight="normal" w="80%" ml={1}>
            {Restaurant.name}
          </Heading>

          <Text fontSize="lg" my="auto" >
            {
              status == "unpaid" ? (
                <Badge colorScheme="danger">Unpaid</Badge>
              ) : (
                <Badge colorScheme="success">Paid</Badge>
              )
            }
          </Text>
        </Flex>

        <Flex w="100%" h="50%" mt={1}>
          <Text fontSize="2xs" ml={1} mt={-3}>{_totalPrice}</Text>
        </Flex>

        <Text fontSize="xs" ml={1} mt={-3} alignSelf="flex-end" mb={10}>
          {createdAt.split('T')[0]}
        </Text>
      </Box>
    </TouchableOpacity>
  );
};
export default OrderCard;
