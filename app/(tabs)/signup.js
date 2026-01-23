import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { router } from "expo-router";

export default function Signup() {
  return (
    <View style={styles.container}>

      {/* Illustration */}
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/signup-illustration1.png")}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Create an account</Text>

      {/* Mobile Number Input */}
      <TextInput
        placeholder="Mobile Number"
        placeholderTextColor="#5FAF8E"
        keyboardType="phone-pad"
        style={styles.input}
      />

      {/* Send OTP Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/otp")}
      >
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFFFF6",
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  imageContainer: {
    height: 220,
    backgroundColor: "#E5F7EE",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  image: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1F6F43",
    marginBottom: 20,
  },

  input: {
    height: 52,
    borderWidth: 2,
    borderColor: "#9BCFB0",
    borderRadius: 30,
    paddingHorizontal: 20,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    marginBottom: 25,
  },

  button: {
    height: 52,
    borderRadius: 30,
    backgroundColor: "#4CAF7A",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
