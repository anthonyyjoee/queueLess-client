import { Text, Box, Flex, FlatList, Image } from "native-base";
import { TouchableOpacity } from "react-native";

const RestoSubImage = ({ image, changeImage }) => {
  return (
      <TouchableOpacity onPress={() => changeImage(image)}>
        <Image source={{ uri: image }} alt="Alternate Text" size="10" mb="1" mx={1}/>
      </TouchableOpacity>
  );
};

export default RestoSubImage;
