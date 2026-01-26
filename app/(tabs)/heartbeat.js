import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Heartbeat() {
  const bpm = 72;

  const barData = [
    { id: 1, height: 40, active: false },
    { id: 2, height: 35, active: false },
    { id: 3, height: 45, active: false },
    { id: 4, height: 38, active: false },
    { id: 5, height: 50, active: false },
    { id: 6, height: 36, active: false },
    { id: 7, height: 42, active: true },
  ];

  const stats = [
    { id: 1, label: "Rest", time: "4h 45m", value: 67, color: "#D96C54" },
    { id: 2, label: "Active", time: "30m", value: 86, color: "#F5A623" },
  ];

  const bottomStats = [
    { id: 1, label: "Fitness Level", icon: "heart", color: "#D96C54", value: "Fit" },
    { id: 2, label: "Endurance", icon: "battery-half", color: "#E08B6C", value: "Ok" },
  ];

  const dates = ["23/3", "26/3", "29/3"];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()} // goes back to HealthData
        >
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Heartbeat</Text>

        <Ionicons name="heart-outline" size={40} color="rgba(255,255,255,0.4)" />
      </View>

      {/* BPM */}
      <View style={styles.bpmRow}>
        <Text style={styles.bpm}>{bpm}</Text>
        <Text style={styles.bpmUnit}>bpm</Text>
      </View>

      {/* Graph Card */}
      <View style={styles.graphCard}>
        {/* Legend */}
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: "#D96C54" }]} />
            <Text style={styles.legendText}>Rest</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: "#FF9B7A" }]} />
            <Text style={styles.legendText}>Active</Text>
          </View>
        </View>

        {/* Bar Graph */}
        <View style={styles.barRow}>
          {barData.map((bar) => (
            <View
              key={bar.id}
              style={[
                bar.active ? styles.barActive : styles.bar,
                { height: bar.height },
              ]}
            />
          ))}
        </View>

        {/* Dates */}
        <View style={styles.dateRow}>
          {dates.map((date, index) => (
            <Text key={index} style={styles.date}>{date}</Text>
          ))}
        </View>

        {/* ECG Mock */}
        <View style={styles.ecgBox}>
          <View style={styles.ecgLine} />
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {stats.map((st) => (
          <View key={st.id} style={styles.statCard}>
            <Text style={styles.statLabel}>{st.label}</Text>
            <Text style={styles.statTime}>{st.time}</Text>
            <Text style={[styles.statValue, { color: st.color }]}>{st.value}</Text>
            <Text style={styles.statSub}>avg bpm</Text>
          </View>
        ))}
      </View>

      {/* Bottom Stats */}
      <View style={styles.statsRow}>
        {bottomStats.map((bs) => (
          <View key={bs.id} style={styles.statCard}>
            <Text style={styles.statLabel}>{bs.label}</Text>
            <Ionicons name={bs.icon} size={34} color={bs.color} />
            <Text style={styles.statBottom}>{bs.value}</Text>
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

// Styles remain mostly unchanged
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F7FB" },
  header: {
    backgroundColor: "#D97861",
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: { position: "absolute", left: 15, top: 25 },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  bpmRow: { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: 20, marginTop: 20 },
  bpm: { fontSize: 42, fontWeight: "700", color: "#fff" },
  bpmUnit: { fontSize: 16, color: "#fff", marginBottom: 6, marginLeft: 6 },
  graphCard: { backgroundColor: "#fff", margin: 20, borderRadius: 20, padding: 16 },
  legendRow: { flexDirection: "row", marginBottom: 10 },
  legendItem: { flexDirection: "row", alignItems: "center", marginRight: 15 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  legendText: { fontSize: 12, color: "#555" },
  barRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 10 },
  bar: { width: 10, backgroundColor: "#F3B5A6", borderRadius: 6 },
  barActive: { width: 10, backgroundColor: "#F5A623", borderRadius: 6 },
  dateRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  date: { fontSize: 11, color: "#999" },
  ecgBox: { backgroundColor: "#F2B3A6", height: 70, borderRadius: 14, marginTop: 14, justifyContent: "center" },
  ecgLine: { height: 2, backgroundColor: "#E53935", marginHorizontal: 10 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 15 },
  statCard: { backgroundColor: "#fff", width: "48%", borderRadius: 18, padding: 16, alignItems: "center" },
  statLabel: { fontSize: 12, color: "#777" },
  statTime: { fontSize: 13, color: "#2E2E6A", marginTop: 4 },
  statValue: { fontSize: 28, fontWeight: "700", marginTop: 6 },
  statSub: { fontSize: 12, color: "#999" },
  statBottom: { fontSize: 14, fontWeight: "600", marginTop: 6, color: "#2E2E6A" },
});
