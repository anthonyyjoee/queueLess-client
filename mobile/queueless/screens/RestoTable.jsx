import { StatusBar, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { Text, Box, FlatList, Image, Button, Heading, Flex, Checkbox, Center, View, } from "native-base";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import TableCard from "../components/TableCard";
import axios from "axios";
import AlertCard from "../components/AlertCard";

const RestoTable = ({ route }) => {
  const { RestoId } = route.params;
  const navigation = useNavigation();
  const [tables, setTables] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [tableCategory, setTableCategory] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [error, setError] = useState({});

  useEffect(() => {
    const selectedHour = date.getHours();
    const selectedMinutes = date.getMinutes();
    const hourLimit = new Date().getHours() + 1;
    const minutesLimit = new Date().getMinutes();

    if (selectedHour >= hourLimit) {
      if (hourLimit - selectedHour > 1) return setError({ message: "maximum time is one hour" });
      if (selectedMinutes > minutesLimit) return setError({ message: "maximum time is one hour" });
    }

    if (selectedHour == new Date().getHours() && selectedMinutes < minutesLimit) return setError({ message: "invalid hour" });
    if (selectedHour < new Date().getHours()) return setError({ message: "invalid hour" });

    setError({});
  }, [date]);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(false);
    setDate(currentDate);
  };

  const showTimepicker = () => setShow(true)

  const fetchTable = async () => {
    try {
      let a = {};
      const category = [];
      const data = await axios.get(`https://b6ca-140-0-82-242.ap.ngrok.io/tables?RestaurantId=${RestoId}&status=true`);

      setTables(data.data);

      data.data.forEach((el) => {
        if (a[el.size]) return
        a[el.size] = 1;
        return category.push({ id: el.id, size: el.size });
      });

      setTableCategory(category);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTable();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Flex direction="row" w="full" h="7%" alignItems="center" mb="3" borderBottomColor="coolGray.400" borderBottomWidth={0.5}>
        <TouchableOpacity style={styles.categoryButton} onPress={() => setSelectedCategory("All")}>
          <Text color="white" fontSize="xs">All</Text>
        </TouchableOpacity>
        <FlatList
          contentContainerStyle={{ alignItems: "center", height: "100%" }}
          data={tableCategory}
          keyExtractor={(item) => item.id}
          horizontal
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.categoryButton} onPress={() => setSelectedCategory(item.size)}>
              <Text color="white" fontSize="xs">{item.size} person</Text>
            </TouchableOpacity>
          )}
        />
      </Flex>

      <Box px={2} h="81%">
        <Button bg="#E8AA42" onPress={showTimepicker} mb={2}>{`${date.getHours()} : ${date.getMinutes()}`}</Button>
        {error.message ? (<AlertCard status="error" message={error.message} />) : null}

        {show && <DateTimePicker minimumDate={new Date()} testID="dateTimePicker" value={date} mode="time" is24Hour={true} onChange={onChange} />}

        {selectedCategory !== "All" ? (
          <Checkbox.Group onChange={(val) => setBookings(val)} value={bookings}>
            <FlatList
              onChange={(val) => setBookings(val)}
              data={tables.filter((el) => el.size == selectedCategory)}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <TableCard data={item} />}
            />
          </Checkbox.Group>
        ) : (
          <Checkbox.Group onChange={setBookings} value={bookings} accessibilityLabel="choose numbers">
            <FlatList data={tables} keyExtractor={(item) => item.id} renderItem={({ item }) => <TableCard data={item} />} />
          </Checkbox.Group>
        )}
      </Box>

      <Flex direction="row" h="10%" w="full" bg="white">
        <Box h="full" w="50%" p={3}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.button}>
            <Text my="auto" color="white">Back</Text>
          </TouchableOpacity>
        </Box>

        <Box h="full" w="50%" p={3}>
          {
            error.message ? (
              <Box onPress={() => console.log(bookings)} style={styles.buttonDisable}>
                <Text my="auto" color="Black">Booking</Text>
              </Box>
            ) : (
              <TouchableOpacity onPress={() => console.log(bookings)} style={styles.button}>
                <Text my="auto" color="white">Booking</Text>
              </TouchableOpacity>
            )
          }
        </Box>
      </Flex>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    backgroundColor: "#F6F6F5",
  },
  categoryButton: {
    paddingHorizontal: 15,
    backgroundColor: "#1F4690",
    paddingVertical: 5,
    height: "70%",
    borderRadius: 8,
    marginHorizontal: 5,
  },
  button: {
    height: "100%",
    width: "100%",
    backgroundColor: "#1F4690",
    borderRadius: 12,
    alignItems: "center",
  },
  buttonDisable: {
    height: "100%",
    width: "100%",
    backgroundColor: "gray",
    borderRadius: 12,
    alignItems: "center",
  },
});

export default RestoTable;
