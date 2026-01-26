import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function DoctorProfile() {

  // 🔹 Booking handler (backend-ready)
  const handleBookTicket = async () => {
    try {
      // ✅ TEMPORARY (no backend)
      // later this will be an API call
      const bookingSuccess = true; // mock response

      if (bookingSuccess) {
        router.push("/booking-success");
      } else {
        router.push("/booking-unsuccessful");
      }

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Banner */}
      <View style={styles.headerWrap}>
        <Image
          source={require("../../assets/images/profile-dr.png")}
          style={styles.headerImg}
        />

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Doctor Info */}
      <View style={styles.docCard}>
        <View style={styles.docRow}>
          <Image
            source={require("../../assets/images/dr-avatar.png")}
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.docName}>Dr Nisha Rajan</Text>
            <Text style={styles.docSub}>Lorem ipsum ds</Text>
          </View>
        </View>

        {/* About Doctor */}
        <Text style={styles.sectionTitle}>About Doctor</Text>
        <Text style={styles.aboutText}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit.
        </Text>

        {/* Upcoming Schedules */}
        <Text style={styles.sectionTitle}>Upcoming Schedules</Text>

        <View style={[styles.scheduleCard, { backgroundColor: "#DFF6EA" }]}>
          <View style={styles.dateBox}>
            <Text style={styles.dateNum}>12</Text>
            <Text style={styles.dateMon}>Jan</Text>
          </View>
          <View>
            <Text style={styles.scheduleTitle}>Consultation</Text>
            <Text style={styles.scheduleSub}>Sunday · 9am – 11am</Text>
          </View>
        </View>

        <View style={[styles.scheduleCard, { backgroundColor: "#FFECC0" }]}>
          <View style={styles.dateBox}>
            <Text style={styles.dateNum}>13</Text>
            <Text style={styles.dateMon}>Jan</Text>
          </View>
          <View>
            <Text style={styles.scheduleTitle}>Consultation</Text>
            <Text style={styles.scheduleSub}>Monday · 9am – 11am</Text>
          </View>
        </View>
      </View>

      {/* Book Ticket Button */}
      <TouchableOpacity style={styles.bookBtn} onPress={handleBookTicket}>
        <Text style={styles.bookText}>Book Ticket</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  headerWrap: {
    position: "relative",
  },

  headerImg: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },

  backBtn: {
    position: "absolute",
    top: 40,
    left: 20,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 20,
  },

  docCard: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    padding: 20,
  },

  docRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
  },

  docName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2E2E6A",
  },

  docSub: {
    fontSize: 13,
    color: "#777",
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2E2E6A",
    marginTop: 20,
    marginBottom: 6,
  },

  aboutText: {
    fontSize: 13,
    color: "#555",
    lineHeight: 20,
  },

  scheduleCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 14,
    marginTop: 10,
  },

  dateBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  dateNum: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2E2E6A",
  },

  dateMon: {
    fontSize: 11,
    color: "#777",
  },

  scheduleTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2E2E6A",
  },

  scheduleSub: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },

  bookBtn: {
    backgroundColor: "#5B5FEF",
    margin: 20,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },

  bookText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
