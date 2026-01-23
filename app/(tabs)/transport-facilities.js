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

export default function TransportFacilities() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header Illustration */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color="#2E2E6A" />
        </TouchableOpacity>

        <Image
          source={require("../../assets/images/transport-illustration.png")}
          style={styles.headerImage}
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Transport{"\n"}facilities nearby</Text>

      {/* Options */}
      <TransportRow
        icon={require("../../assets/images/ambulance.png")}
        label="Ambulance"
      />

      <TransportRow
        icon={require("../../assets/images/bus.png")}
        label="Bus"
      />

      <TransportRow
        icon={require("../../assets/images/train.png")}
        label="Train"
      />

    </ScrollView>
  );
}

/* 🔹 Transport Row */
function TransportRow({ icon, label }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconCircle}>
        <Image source={icon} style={styles.icon} resizeMode="contain" />
      </View>

      <TouchableOpacity style={styles.findBtn}>
        <Text style={styles.findText}>Find</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF6",
  },

  header: {
    alignItems: "center",
    paddingTop: 40,
  },

  backBtn: {
    position: "absolute",
    left: 20,
    top: 45,
  },

  headerImage: {
    width: "100%",
    height: 220,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2E2E6A",
    paddingHorizontal: 25,
    marginTop: 10,
    marginBottom: 30,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 25,
    marginBottom: 28,
  },

  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#F7A98C",
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    width: 40,
    height: 40,
  },

  findBtn: {
    marginLeft: "auto",
    backgroundColor: "#D7F5E2",
    paddingVertical: 8,
    paddingHorizontal: 26,
    borderRadius: 20,
  },

  findText: {
    color: "#2E2E6A",
    fontSize: 15,
    fontWeight: "600",
  },
});
