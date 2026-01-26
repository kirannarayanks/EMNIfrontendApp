// app/dashboard/doctorDashboard.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function DoctorDashboard() {
  const handleCallNextPatient = () => {
    Alert.alert(
      "Call Next Patient",
      "Do you want to call the next patient for face-to-face consultation?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes",
          onPress: () => {
            Alert.alert("Patient Called", "Next patient has been notified.");
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../../../assets/images/logo.png")}
          style={styles.logo}
        />

        {/* ✅ Doctor Profile (NOW CLICKABLE) */}
        <TouchableOpacity
          onPress={() => router.push("/doctor-profile")}
          activeOpacity={0.7}
        >
          <Image
            source={require("../../../assets/images/doctor1.png")}
            style={styles.profile}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.greeting}>Good Morning, Dr Nisha</Text>

      {/* Upcoming Appointments */}
      <TouchableOpacity
        style={styles.upcomingBtn}
        onPress={() => router.push("/dashboard/upcomingAppointments")}
      >
        <Ionicons name="calendar-outline" size={22} color="#2f80ed" />
        <Text style={styles.upcomingText}>Upcoming Appointments</Text>
        <Ionicons name="chevron-forward" size={22} color="#2f80ed" />
      </TouchableOpacity>

      {/* Appointment Overview */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Appointment Overview</Text>
        <View style={styles.overviewRow}>
          <OverviewCard title="Total" value="32" bg="#eaf3ff" />
          <OverviewCard title="Completed" value="18" bg="#e8f7ef" />
          <OverviewCard title="Pending" value="10" bg="#fff4e5" />
          <OverviewCard title="Cancelled" value="4" bg="#fdeaea" />
        </View>
      </View>

      {/* Today's Appointments */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Today's Appointments</Text>

        <AppointmentItem
          time="8:30 AM"
          name="John Smith"
          reason="Fever & Cough"
        />
        <AppointmentItem
          time="9:15 AM"
          name="Priya Verma"
          reason="Follow-up Visit"
        />
        <AppointmentItem
          time="10:00 AM"
          name="Rajesh Kumar"
          reason="BP Check"
        />
      </View>

      {/* Call Next Patient */}
      <TouchableOpacity style={styles.callBtn} onPress={handleCallNextPatient}>
        <Ionicons name="person" size={26} color="#fff" />
        <View>
          <Text style={styles.callText}>Call Next Patient</Text>
          <Text style={styles.callSub}>Face-to-face consultation</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#fff" />
      </TouchableOpacity>
    </ScrollView>
  );
}

function OverviewCard({ title, value, bg }) {
  return (
    <View style={[styles.overviewCard, { backgroundColor: bg }]}>
      <Text style={styles.overviewValue}>{value}</Text>
      <Text style={styles.overviewTitle}>{title}</Text>
    </View>
  );
}

function AppointmentItem({ time, name, reason }) {
  return (
    <View style={styles.appointmentRow}>
      <View>
        <Text style={styles.time}>
          {time} - <Text style={styles.name}>{name}</Text>
        </Text>
        <Text style={styles.reason}>{reason}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#999" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f9ff",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    width: 90,
    height: 35,
    resizeMode: "contain",
  },
  profile: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  greeting: {
    fontSize: 20,
    fontWeight: "600",
    marginVertical: 16,
    color: "#1f3c88",
  },
  upcomingBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eaf3ff",
    padding: 14,
    borderRadius: 14,
    justifyContent: "space-between",
    marginBottom: 16,
  },
  upcomingText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "500",
    color: "#2f80ed",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  overviewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  overviewCard: {
    width: "48%",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  overviewValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  overviewTitle: {
    fontSize: 13,
    color: "#555",
  },
  appointmentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
  },
  time: {
    fontSize: 14,
  },
  name: {
    fontWeight: "600",
  },
  reason: {
    fontSize: 12,
    color: "#666",
  },
  callBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#2f80ed",
    padding: 16,
    borderRadius: 18,
    marginBottom: 30,
  },
  callText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
  callSub: {
    color: "#e0eaff",
    fontSize: 12,
  },
});
