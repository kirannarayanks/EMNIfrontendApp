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

export default function HospitalLocationResult() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color="#555" />
        </TouchableOpacity>

        <Image
          source={require("../../assets/images/map-pin-illustration.png")}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      {/* Hospital Info */}
      <View style={styles.infoRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Chengannur District Hospital</Text>
          <Text style={styles.subtitle}>
            ജില്ലാ ആശുപത്രി ചെങ്ങന്നൂർ
          </Text>
        </View>

        <TouchableOpacity style={styles.callBtn}>
          <Ionicons name="call" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Map Preview (UI ONLY) */}
      <View style={styles.mapCard}>
        <Image
          source={require("../../assets/images/map-preview.png")}
          style={styles.map}
          resizeMode="cover"
        />
      </View>

      {/* Address */}
      <View style={styles.addressRow}>
        <Ionicons name="location" size={20} color="#FF5A3C" />
        <Text style={styles.addressText}>
          Kottarakkara - Kottayam Road, near Engineering College,
          Chengannur, Kerala 689121
        </Text>
      </View>

      {/* Buttons */}
      <TouchableOpacity style={styles.directionBtn}>
        <Text style={styles.directionText}>Direction</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.shareBtn}>
        <Text style={styles.shareText}>Share</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    paddingTop: 40,
    paddingBottom: 10,
    alignItems: "center",
  },

  backBtn: {
    position: "absolute",
    left: 15,
    top: 45,
    zIndex: 1,
  },

  illustration: {
    width: 120,
    height: 120,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4A4A7A",
  },

  subtitle: {
    fontSize: 13,
    color: "#6A6A9A",
    marginTop: 4,
  },

  callBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#9BE3B1",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  mapCard: {
    backgroundColor: "#F4F4FA",
    borderRadius: 22,
    marginHorizontal: 20,
    marginTop: 20,
    overflow: "hidden",
  },

  map: {
    width: "100%",
    height: 220,
  },

  addressRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    marginTop: 20,
  },

  addressText: {
    fontSize: 14,
    color: "#5A5A8A",
    marginLeft: 8,
    lineHeight: 20,
    flex: 1,
  },

  directionBtn: {
    backgroundColor: "#FF7A5C",
    marginHorizontal: 80,
    marginTop: 30,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },

  directionText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },

  shareBtn: {
    backgroundColor: "#5A5AA8",
    marginHorizontal: 80,
    marginTop: 14,
    marginBottom: 30,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },

  shareText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});
