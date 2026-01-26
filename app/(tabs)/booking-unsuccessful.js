import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";

export default function BookingUnsuccessful() {
  return (
    <View style={styles.container}>
      {/* Top Sad Illustration */}
      <View style={styles.topContainer}>
        <Image
          source={require("../../assets/images/failure-sad.png")}
          style={styles.sad}
          resizeMode="contain"
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Booking Unsuccessful</Text>

        <Text style={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt
        </Text>
      </View>

      {/* Try Again Button */}
      <TouchableOpacity
        style={styles.retryBtn}
        onPress={() => router.replace("/booking-successful")}
      >
        <Text style={styles.retryText}>TRY AGAIN</Text>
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
    backgroundColor: "#FF4A2D",
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    justifyContent: "center",
    alignItems: "center",
  },

  sad: {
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
  },

  retryBtn: {
    backgroundColor: "#FFD56A",
    paddingVertical: 14,
    paddingHorizontal: 55,
    borderRadius: 16,
    position: "absolute",
    bottom: 40,
  },

  retryText: {
    color: "#444",
    fontSize: 14,
    fontWeight: "600",
  },
});
