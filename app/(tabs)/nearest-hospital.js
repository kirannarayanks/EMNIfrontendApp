import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function NearestHospital() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header Illustration */}
      <View style={styles.topSection}>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color="#555" />
        </TouchableOpacity>

        <Image
          source={require("../../assets/images/hospital-illustration.png")}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>
        Nearest Hospital In My{"\n"}Location
      </Text>

      {/* Card */}
      <View style={styles.card}>
        
        {/* Find Button */}
        <TouchableOpacity style={styles.findBtn}>
          <Ionicons name="location" size={16} color="#fff" />
          <Text style={styles.findText}> FIND</Text>
        </TouchableOpacity>

        {/* Search */}
        <View style={styles.searchRow}>
          <TextInput
            placeholder="search by hospital name or location"
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.searchBtn}>
            <Ionicons name="search" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Hospital List */}
        <HospitalCard
          name="Chengannur District Hospital"
          sub="ജില്ലാ ആശുപത്രി ചെങ്ങന്നൂർ"
          color="#6C6FA6"
        />

        <HospitalCard
          name="Sangeetha Hospital"
          sub="Near Police Station"
          color="#2FA36B"
        />

      </View>
    </ScrollView>
  );
}

/* 🔹 Hospital Card */
function HospitalCard({ name, sub, color }) {
  return (
    <View style={styles.hospitalCard}>
      <View>
        <Text style={styles.hospitalName}>{name}</Text>
        <Text style={styles.hospitalSub}>{sub}</Text>
      </View>
      <View style={[styles.pin, { backgroundColor: color }]}>
        <Ionicons name="location" size={18} color="#fff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7FB",
  },

  topSection: {
    backgroundColor: "#F2F4FF",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingTop: 40,
    paddingBottom: 10,
  },

  backBtn: {
    position: "absolute",
    left: 15,
    top: 40,
    zIndex: 1,
  },

  illustration: {
    width: "100%",
    height: 220,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4A4A7A",
    marginHorizontal: 20,
    marginTop: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    marginBottom: 40,
  },

  findBtn: {
    backgroundColor: "#FF5A3C",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: "center",
    paddingHorizontal: 26,
    marginBottom: 16,
  },

  findText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F2F6",
    borderRadius: 30,
    paddingHorizontal: 14,
    marginBottom: 18,
  },

  searchInput: {
    flex: 1,
    height: 42,
    fontSize: 13,
    color: "#333",
  },

  searchBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FF8A75",
    justifyContent: "center",
    alignItems: "center",
  },

  hospitalCard: {
    backgroundColor: "#F9F9FE",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  hospitalName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#4A4A7A",
  },

  hospitalSub: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

  pin: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
});
