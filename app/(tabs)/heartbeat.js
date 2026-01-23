import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Heartbeat() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Heartbeat</Text>

        <Ionicons name="heart-outline" size={40} color="rgba(255,255,255,0.4)" />
      </View>

      {/* BPM */}
      <View style={styles.bpmRow}>
        <Text style={styles.bpm}>72</Text>
        <Text style={styles.bpmUnit}>bpm</Text>
      </View>

      {/* Graph Card */}
      <View style={styles.graphCard}>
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

        {/* Bar graph (UI mock) */}
        <View style={styles.barRow}>
          <View style={[styles.bar, { height: 40 }]} />
          <View style={[styles.bar, { height: 35 }]} />
          <View style={[styles.bar, { height: 45 }]} />
          <View style={[styles.bar, { height: 38 }]} />
          <View style={[styles.bar, { height: 50 }]} />
          <View style={[styles.bar, { height: 36 }]} />
          <View style={[styles.barActive, { height: 42 }]} />
        </View>

        <View style={styles.dateRow}>
          <Text style={styles.date}>23/3</Text>
          <Text style={styles.date}>26/3</Text>
          <Text style={styles.date}>29/3</Text>
        </View>

        {/* ECG mock */}
        <View style={styles.ecgBox}>
          <View style={styles.ecgLine} />
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Rest</Text>
          <Text style={styles.statTime}>4h 45m</Text>
          <Text style={styles.statValueRed}>67</Text>
          <Text style={styles.statSub}>avg bpm</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Active</Text>
          <Text style={styles.statTime}>30m</Text>
          <Text style={styles.statValueOrange}>86</Text>
          <Text style={styles.statSub}>avg bpm</Text>
        </View>
      </View>

      {/* Bottom Cards */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Fitness Level</Text>
          <Ionicons name="heart" size={34} color="#D96C54" />
          <Text style={styles.statBottom}>Fit</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Endurance</Text>
          <Ionicons name="battery-half" size={34} color="#E08B6C" />
          <Text style={styles.statBottom}>Ok</Text>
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
    backgroundColor: "#D97861",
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

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  bpmRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    marginTop: 20,
  },

  bpm: {
    fontSize: 42,
    fontWeight: "700",
    color: "#fff",
  },

  bpmUnit: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 6,
    marginLeft: 6,
  },

  graphCard: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 20,
    padding: 16,
  },

  legendRow: {
    flexDirection: "row",
    marginBottom: 10,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  legendText: {
    fontSize: 12,
    color: "#555",
  },

  barRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: 10,
  },

  bar: {
    width: 10,
    backgroundColor: "#F3B5A6",
    borderRadius: 6,
  },

  barActive: {
    width: 10,
    backgroundColor: "#F5A623",
    borderRadius: 6,
  },

  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  date: {
    fontSize: 11,
    color: "#999",
  },

  ecgBox: {
    backgroundColor: "#F2B3A6",
    height: 70,
    borderRadius: 14,
    marginTop: 14,
    justifyContent: "center",
  },

  ecgLine: {
    height: 2,
    backgroundColor: "#E53935",
    marginHorizontal: 10,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  statCard: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 18,
    padding: 16,
    alignItems: "center",
  },

  statLabel: {
    fontSize: 12,
    color: "#777",
  },

  statTime: {
    fontSize: 13,
    color: "#2E2E6A",
    marginTop: 4,
  },

  statValueRed: {
    fontSize: 28,
    fontWeight: "700",
    color: "#D96C54",
    marginTop: 6,
  },

  statValueOrange: {
    fontSize: 28,
    fontWeight: "700",
    color: "#F5A623",
    marginTop: 6,
  },

  statSub: {
    fontSize: 12,
    color: "#999",
  },

  statBottom: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
    color: "#2E2E6A",
  },
});
