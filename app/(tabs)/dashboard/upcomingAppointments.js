// app/dashboard/upcomingAppointments.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function UpcomingAppointments() {
  const [activeTab, setActiveTab] = useState("Today");

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1f3c88" />
        </TouchableOpacity>
        <Image
          source={require("../../../assets/images/logo.png")}
          style={styles.logo}
        />
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.title}>Upcoming Appointments</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        {['Today', 'Tomorrow', 'Apr 26 Fri'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[styles.tabText, activeTab === tab && styles.activeTabText]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.count}>A total of 7 appointments</Text>

      {/* Appointment Cards */}
      <AppointmentCard
        time="8:30 AM"
        name="John Smith"
        reason="Fever & Cough"
        tag="General Checkup"
      />

      <AppointmentCard
        time="9:15 AM"
        name="Priya Verma"
        reason="Follow-up Visit"
        tag="Cardiology"
      />

      <AppointmentCard
        time="10:00 AM"
        name="Rajesh Kumar"
        reason="Blood Pressure Check"
        tag="Cardiology"
      />

      <AppointmentCard
        time="11:00 AM"
        name="Anjali Desai"
        reason="Diabetes Checkup"
        tag="Diabetology"
      />

      <AppointmentCard
        time="12:30 PM"
        name="Mohan Agarwal"
        reason="Migraine Assessment"
        tag="Neurology"
      />
    </ScrollView>
  );
}

function AppointmentCard({ time, name, reason, tag }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image
          source={require("../../../assets/images/patient1.png")} // placeholder patient image
          style={styles.avatar}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.time}>{time}</Text>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.reason}>{reason}</Text>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        </View>
      </View>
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
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  logo: {
    width: 80,
    height: 32,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f3c88",
    marginBottom: 12,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#eaf3ff",
    borderRadius: 14,
    padding: 4,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#2f80ed",
  },
  tabText: {
    fontSize: 14,
    color: "#2f80ed",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#fff",
  },
  count: {
    fontSize: 13,
    color: "#555",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
  },
  time: {
    fontSize: 13,
    color: "#2f80ed",
    fontWeight: "600",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  reason: {
    fontSize: 13,
    color: "#666",
    marginBottom: 6,
  },
  tag: {
    alignSelf: "flex-start",
    backgroundColor: "#eef4ff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  tagText: {
    fontSize: 12,
    color: "#2f80ed",
  },
});
