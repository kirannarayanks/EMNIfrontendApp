import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { router } from "expo-router";

export default function OPTicket() {

  // 🔹 TEMP: Mock Status API
  // Replace later with real backend call
  const handleStatusCheck = () => {
    const status = Math.random() > 0.5 ? "success" : "failed";

    if (status === "success") {
      router.push("/booking-successful");
    } else {
      router.push("/booking-unsuccessful");
    }
  };

  return (
    <View style={styles.container}>

      {/* Back button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>‹</Text>
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>OP ticket in</Text>
      <Text style={styles.time}>2 Minutes</Text>

      {/* Illustration */}
      <Image
        source={require("../../assets/images/op.png")}
        style={styles.image}
      />

      {/* Bottom curved section */}
      <View style={styles.bottomSection}>

        {/* Book Now */}
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => router.push("/select-doctor")}
        >
          <Text style={styles.bookText}>Book Now</Text>
        </TouchableOpacity>

        {/* Status */}
        <TouchableOpacity
          style={styles.statusBtn}
          onPress={handleStatusCheck}
        >
          <Text style={styles.statusText}>STATUS</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 50,
  },

  backBtn: {
    marginLeft: 20,
    marginBottom: 20,
  },

  backText: {
    fontSize: 28,
    color: "#4B4E8C",
  },

  title: {
    fontSize: 26,
    fontWeight: "600",
    color: "#4B4E8C",
    marginLeft: 24,
  },

  time: {
    fontSize: 26,
    fontWeight: "700",
    color: "#4B4E8C",
    marginLeft: 24,
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 320,
    resizeMode: "contain",
  },

  bottomSection: {
    flex: 1,
    backgroundColor: "#5E5C8A",
    borderTopLeftRadius: 120,
    paddingTop: 40,
    alignItems: "center",
  },

  bookBtn: {
    backgroundColor: "#63B38C",
    width: "70%",
    height: 52,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  bookText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  statusBtn: {
    backgroundColor: "#4F8F83",
    width: "70%",
    height: 52,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  statusText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
