import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router"; // ✅ import router for navigation

export default function HealthData() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#4B4B6A" />
        </TouchableOpacity>

        <View>
          <Text style={styles.greet}>Good morning,</Text>
          <Text style={styles.name}>Dia</Text>
        </View>

        <View style={styles.avatarWrap}>
          <Image
            source={require("../../assets/images/profile.png")}
            style={styles.avatar}
          />
        </View>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        {/* Heartbeat Card → Navigate to Heartbeat page */}
        <TouchableOpacity
          style={[styles.statCard, { backgroundColor: "#D96C54" }]}
          onPress={() => router.push("/heartbeat")}
        >
          <Ionicons name="heart" size={20} color="#fff" />
          <Text style={styles.statLabel}>Heartbeat</Text>
          <Text style={styles.statValue}>72</Text>
          <Text style={styles.statUnit}>bpm</Text>
        </TouchableOpacity>

        <View style={[styles.statCard, { backgroundColor: "#6C6FA6" }]}>
          <Ionicons name="water" size={20} color="#fff" />
          <Text style={styles.statLabel}>Blood Pres.</Text>
          <Text style={styles.statValue}>144/80</Text>
          <Text style={styles.statUnit}>mmHg</Text>
        </View>
      </View>

      {/* Medications */}
      <Text style={styles.sectionTitle}>YOUR DAILY MEDICATIONS</Text>

      <View style={styles.medRow}>
        <View style={styles.medCard}>
          <Ionicons name="medkit" size={24} color="#6CC4A1" />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.medName}>Metformin</Text>
            <Text style={styles.medSub}>2 pills</Text>
            <Text style={styles.medTime}>8–9 AM</Text>
          </View>
          <Ionicons name="checkmark-circle" size={22} color="#6CC4A1" />
        </View>

        <View style={styles.medCard}>
          <Ionicons name="flash" size={24} color="#6CC4A1" />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.medName}>Trulicity</Text>
            <Text style={styles.medSub}>1 shot</Text>
          </View>
        </View>
      </View>

      {/* Checkups */}
      <Text style={styles.sectionTitle}>CHECKUPS</Text>

      <View style={styles.checkCard}>
        <Text style={styles.checkTitle}>Pressure</Text>
        <Text style={styles.checkValue}>81</Text>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: "70%", backgroundColor: "#6CC4A1" }]} />
        </View>
      </View>

      <View style={styles.checkCard}>
        <Text style={styles.checkTitle}>Sugar</Text>
        <Text style={styles.checkValue}>Low</Text>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: "35%", backgroundColor: "#E26D5C" }]} />
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  header: {
    backgroundColor: "#DFF6EA",
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backBtn: {
    position: "absolute",
    left: 15,
    top: 25,
  },

  greet: {
    fontSize: 14,
    color: "#555",
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#3D3D6B",
  },

  avatarWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#CDEEE0",
    justifyContent: "center",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    marginTop: -20,
  },

  statCard: {
    width: "48%",
    borderRadius: 18,
    padding: 16,
  },

  statLabel: {
    color: "#EDEDED",
    fontSize: 13,
    marginTop: 8,
  },

  statValue: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    marginTop: 6,
  },

  statUnit: {
    fontSize: 12,
    color: "#EEE",
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2E2E6A",
    marginHorizontal: 20,
    marginTop: 25,
  },

  medRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 12,
  },

  medCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginRight: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  medName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2E2E6A",
  },

  medSub: {
    fontSize: 12,
    color: "#777",
  },

  medTime: {
    fontSize: 11,
    color: "#999",
  },

  checkCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 20,
    marginTop: 12,
  },

  checkTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2E2E6A",
  },

  checkValue: {
    fontSize: 13,
    color: "#777",
    marginTop: 4,
  },

  progressBg: {
    height: 6,
    backgroundColor: "#E5E7EF",
    borderRadius: 10,
    marginTop: 10,
  },

  progressFill: {
    height: 6,
    borderRadius: 10,
  },
});
