import { StripeProvider, CardField, useConfirmPayment } from "@stripe/stripe-react-native"
import { Box, Text, Flex, Heading } from "native-base"
import { TextInput, StyleSheet, SafeAreaView, StatusBar, Button, Alert, TouchableOpacity } from "react-native"
import { useState, useEffect } from "react"
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../config/firebase";
import { AntDesign } from "@expo/vector-icons";
import AlertCard from "../../components/AlertCard"

import axios from "axios"

const Payment = ({ route, navigation }) => {
	const { id, totalPrice, name } = route.params
	const [email, setEmail] = useState([])
	const [cardDetail, setCardDetail] = useState([])
	const [error, setError] = useState()
	const [success, setSuccess] = useState()
	const { confirmPayment, loading } = useConfirmPayment()

	const fetchPaymentIntentClientSecret = async () => {
		const response = await axios({
			method: "post",
			// url: "https://queueless-server.herokuapp.com/create-payment-intent",
			url: "https://7112-140-0-138-19.ap.ngrok.io/create-payment-intent",
			data: { totalPrice: 20000 }
		})
		const { clientSecret, error } = await response.data
		return { clientSecret, error }
	}

	const handlePayPress = async () => {
		if (!cardDetail?.complete || !email) {
			return setError({ message: "please enter Complete card details and Email" })
		}
		const billingDetails = { email: email }

		try {
			const { clientSecret, error } = await fetchPaymentIntentClientSecret()

			if (error) console.log(error)
			else {
				const { paymentIntent, error } = await confirmPayment(clientSecret, {
					type: "Card",
					billingDetails: billingDetails
				})
				if (error) alert(`Payment Confirmation Error ${error.message}`)
				else if (paymentIntent) {
					await axios({
						method: "patch",
						url: `https://queueless-server.herokuapp.com/resto/order-headers/paid/${id}`,
						data: { totalPrice: 20000 }
					})


					const restaurant = doc(db, name, id.toString())
					await updateDoc(restaurant, { status: "paid" })
					setSuccess({message: "Payment SuccessFully"})
				}
			}
		} catch (e) {
			console.log(e.response.data.error.message);
			e.message ? setError({ message: "Internal Server Error" }) 
			: setError({ message: e.response.data.error.message })
		}
	}

	useEffect(() => {
		if (success) {
			setTimeout(() => {
				navigation.goBack()
			}, 3000);
		}
		
	}, [success]);

	return (
		<SafeAreaView style={styles.container}>
			<TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
				<AntDesign name="arrowleft" size={24} color="black" />
			</TouchableOpacity>

			<StripeProvider publishableKey="pk_test_51LDKfTDwj2lRNo21t2z67Seu8QKEpfRyjni5AQvQ2cy86apcxTjNf4WRlCie9xF4bRo6oRvhWKH98zWxAco23bSh00mc7pjHyQ">
				<Box w="full" bg="white" px={2} py={7} borderRadius={7}>
					<Flex direction="row" w="100%" h={8} px={3} mb={2}>
						<Box w="50%" h="full">
							<Text fontSize="md" ml={1} alignSelf="flex-start" my="auto">
								Amount:
							</Text>
						</Box>
						<Box w="50%" h="full">
							<Heading ml={1} alignSelf="flex-end" my="auto">
								{totalPrice}
							</Heading>
						</Box>
					</Flex>
					<Box w="full" borderBottomWidth={1} borderBottomColor="gray.300" mb={3}></Box>
					{error ? (<AlertCard status="error" message={error.message} />) : null}
        	{success ? (<AlertCard status="success" message={success.message} />) : null}

					<Text>E-mail</Text>
					<TextInput autoCapitalize="none" placeholder="E-mail" onChange={value => {
						setEmail(value.nativeEvent.text)
					}} style={styles.input} />
					<Text>Card</Text>
					<CardField
						placeholder={{ number: "4242 4242 4242 4242" }}
						cardStyle={styles.card}
						style={styles.cardContainer}
						onCardChange={cardDetail => setCardDetail(cardDetail)}
					/>
					<Button onPress={handlePayPress} title="Pay" disabled={loading} />
				</Box>
			</StripeProvider>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		marginTop: StatusBar.currentHeight,
		flex: 1,
		paddingHorizontal: 20,
		paddingTop: 60,
		backgroundColor: "#F6F6F5"
	},
	input: {
		backgroundColor: "#efefefef",
		borderRadius: 8,
		fontSize: 15,
		height: 50,
		padding: 10,
		marginBottom: 10
	},
	card: {
		backgroundColor: "#efefefef",
		borderRadius: 8,
		fontSize: 15
	},
	cardContainer: {
		height: 50,
		marginBottom: 30
	},
	backButton: {
		width: 40,
		height: 40,
		justifyContent: "center",
		alignItems: "center",
		borderRadius: 100,
		position: "absolute",
		zIndex: 20,
		margin: 8,
	},
})

export default Payment