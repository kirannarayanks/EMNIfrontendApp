import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";   // ✅ added

export default function OTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };

  // ✅ TEMPORARY: skip OTP verification
  const handleVerifyOtp = () => {
    router.replace("/login"); // go to login page
  };

  return (
    <View style={styles.container}>

      {/* Illustration */}
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/OTP1.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Text */}
      <Text style={styles.text}>
        Please enter OTP we’ve sent you
      </Text>

      {/* OTP Inputs */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpBox}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(value) => handleChange(value, index)}
          />
        ))}
      </View>

      {/* Resend OTP */}
      <TouchableOpacity>
        <Text style={styles.resend}>Resend OTP</Text>
      </TouchableOpacity>

      {/* Register Button */}
      <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFFFF6",
    paddingHorizontal: 20,
    justifyContent: "center",
  },

  imageContainer: {
    height: 260,
    alignItems: "center",
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  text: {
    textAlign: "center",
    fontSize: 16,
    color: "#6A6A8E",
    marginBottom: 30,
  },

  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  otpBox: {
    width: 45,
    height: 45,
    borderBottomWidth: 2,
    borderColor: "#999",
    textAlign: "center",
    fontSize: 18,
  },

  resend: {
    alignSelf: "flex-end",
    color: "#2E3A8C",
    marginBottom: 30,
    fontWeight: "600",
  },

  button: {
    backgroundColor: "#4E9F75",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
