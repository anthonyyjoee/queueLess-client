import { StatusBar, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { Text, Box, FlatList, Image, Button, Heading, Flex, Checkbox, Center, View, } from "native-base";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import TableCard from "../../components/TableCard";
import axios from "axios";
import AlertCard from "../../components/AlertCard";
import AsyncStorage from "@react-native-async-storage/async-storage";

const RestoTable = ({ route }) => {
  const { RestoId } = route.params;
  const navigation = useNavigation();
  const [tables, setTables] = useState();
  const [bookings, setBookings] = useState([]);
  const [tableCategory, setTableCategory] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [error, setError] = useState({});
  const [success, setSuccess] = useState();
  const [loading, setLoading] = useState(true)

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
      console.log(await AsyncStorage.getItem('access_token'), "asda");
      let a = {};
      const category = [];
      const { data } = await axios({
        method: "get",
        url: `https://queueless-server.herokuapp.com/user/tables/${RestoId}`,
        headers: { access_token: await AsyncStorage.getItem('access_token') }
      })

      setTables(data.data.Tables);
      setLoading(false)

      data.data.Tables.forEach(el => {
        if (a[el.size]) return
        a[el.size] = 1;
        return category.push({ id: el.id, size: el.size });
      });

      setTableCategory(category);
    } catch (err) {
      setLoading(false)
      console.log(err.response.data.error.message);
    }
  };

  useEffect(() => {
    fetchTable();
  }, []);

  const postBookings = async () => {
    try {
      const data = bookings.map(el => {
        return { TableId: el }
      })

      const a = await axios({
        method: "post",
        url: `https://queueless-server.herokuapp.com/user/bookings`,
        headers: { access_token: await AsyncStorage.getItem('access_token') },
        data: { time: date, RestaurantId: RestoId, bookings: data }
      })

      setSuccess({ message: "Booking success" })
    } catch (err) {
      console.log(err.response.data.error.message);
    }
  }

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        navigation.navigate('HomeStack')
      }, 3000);
    }
  }, [success])

  return (
    loading ? (
      <SafeAreaView style={[styles.container, { justifyContent: "center" }]}>
        <Center>
          <Image shadow={2} source={require("../../assets/loading.gif")} alt="Alternate Text" size="xl" />
        </Center>
      </SafeAreaView>
    ) : (
      !tables ? (
        <SafeAreaView style={[styles.container, { justifyContent: "center" }]}>
        <Center>
          <Heading>
          No tables available
          </Heading>
        </Center>
      </SafeAreaView>
      ) : (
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

        <Box px={2} h="82%">
          <Button flexDirection="row" bg="#E8AA42" onPress={showTimepicker} mb={2}>
            {
              (date.getHours().toString().length == 1 ? "0" + date.getHours().toString() : date.getHours())
              + " : " +
              (date.getMinutes().toString().length == 1 ? "0" + date.getMinutes().toString() : date.getMinutes())
            }
          </Button>
          {error.message ? (<AlertCard status="error" message={error.message} />) : null}
          {success ? (<AlertCard status="success" message={success.message} />) : null}

          {show && <DateTimePicker minimumDate={new Date()} testID="dateTimePicker" value={date} mode="time" is24Hour={true} onChange={onChange} />}

          {selectedCategory !== "All" ? (
            <Checkbox.Group onChange={(val) => setBookings(val)} value={bookings}>
              <FlatList
                onChange={(val) => setBookings(val)}
                data={tables.filter((el) => el.size == selectedCategory && el.status == true)}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <TableCard data={item} />}
              />
            </Checkbox.Group>
          ) : (
            <Checkbox.Group onChange={setBookings} value={bookings} accessibilityLabel="choose numbers">
              <FlatList data={tables.filter((el) => el.status == true)} keyExtractor={(item) => item.id} renderItem={({ item }) => <TableCard data={item} />} />
            </Checkbox.Group>
          )}
        </Box>

        <Flex direction="row" h="8%" w="full" bg="white">
          <Box h="full" w="50%" p={2}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.button}>
              <Text my="auto" color="white">Back</Text>
            </TouchableOpacity>
          </Box>

          <Box h="full" w="50%" p={2}>
            {
              error.message || bookings.length == 0 ? (
                <Box onPress={postBookings} style={styles.buttonDisable}>
                  <Text my="auto" color="Black">Booking</Text>
                </Box>
              ) : (
                <TouchableOpacity onPress={postBookings} style={styles.button}>
                  <Text my="auto" color="white">Booking</Text>
                </TouchableOpacity>
              )
            }
          </Box>
        </Flex>
      </SafeAreaView>
      )
    )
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
