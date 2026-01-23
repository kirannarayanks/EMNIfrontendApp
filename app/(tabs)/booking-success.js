import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

export default function BookingSuccess() {
  return (
    <View style={styles.container}>
      {/* Top Smile Illustration */}
      <View style={styles.topContainer}>
        <Image
          source={require("../../assets/images/success-smile.png")}
          style={styles.smile}
          resizeMode="contain"
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Booking Successful</Text>

        <Text style={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt
        </Text>

        <Image
          source={require("../../assets/images/confetti.png")}
          style={styles.confetti}
          resizeMode="contain"
        />
      </View>

      {/* Done Button */}
      <TouchableOpacity style={styles.doneBtn}>
        <Text style={styles.doneText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
  },

  topContainer: {
    width: "100%",
    height: "45%",
    backgroundColor: "#FFD97A",
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    justifyContent: "center",
    alignItems: "center",
  },

  smile: {
    width: 260,
    height: 260,
  },

  content: {
    alignItems: "center",
    paddingHorizontal: 30,
    marginTop: 25,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#5A5AA8",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 15,
  },

  confetti: {
    width: 140,
    height: 140,
    opacity: 0.6,
  },

  doneBtn: {
    backgroundColor: "#D56A4C",
    paddingVertical: 14,
    paddingHorizontal: 70,
    borderRadius: 16,
    position: "absolute",
    bottom: 40,
  },

  doneText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
