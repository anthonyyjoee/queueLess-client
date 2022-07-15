import { VStack, Box, Divider, Heading, Input, Icon } from "native-base";
import { EvilIcons } from '@expo/vector-icons'; 

const SearchBar = () => {
  return (
        <Input 
          placeholder="Search Restaurant" width="100%" backgroundColor="white"
          borderWidth="0" borderRadius="30" py="1" px="1" fontSize="14"
          InputLeftElement={<Icon m="2" ml="3" size="6" color="gray.400" as={<EvilIcons name="search" size={24} color="black" />} />}
        />
  );
};

export default SearchBar
