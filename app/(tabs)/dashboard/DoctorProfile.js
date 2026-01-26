import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function DoctorProfile() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1f3c88" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Doctor Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image
          source={require("../../../assets/images/doctor1.png")}
          style={styles.profileImage}
        />

        <Text style={styles.name}>Dr. Nisha</Text>
        <Text style={styles.speciality}>General Physician</Text>

        <View style={styles.infoRow}>
          <InfoItem label="Experience" value="8 Years" />
          <InfoItem label="Patients" value="1,240+" />
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <Detail label="Mobile Number" value="9876543210" />
        <Detail label="Email" value="drnisha@emni.com" />
        <Detail label="Gender" value="Female" />
        <Detail label="Nationality" value="Indian" />
      </View>

      {/* Professional Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Professional Details</Text>

        <Detail label="Department" value="General Medicine" />
        <Detail label="Hospital" value="EMNI Multi-Speciality Hospital" />
        <Detail label="Consultation Type" value="In-Person & Online" />
      </View>

      {/* Edit Profile Button */}
      <TouchableOpacity style={styles.editButton}>
        <Ionicons name="create-outline" size={20} color="#fff" />
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

/* 🔹 Small Components */
function InfoItem({ label, value }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoValue}>{value}</Text>
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
  );
}

function Detail({ label, value }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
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
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f3c88",
  },

  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    paddingVertical: 24,
    marginBottom: 20,
  },

  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
  },

  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f3c88",
  },

  speciality: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },

  infoItem: {
    alignItems: "center",
  },

  infoValue: {
    fontSize: 16,
    fontWeight: "600",
  },

  infoLabel: {
    fontSize: 12,
    color: "#777",
  },

  section: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  detailRow: {
    marginBottom: 10,
  },

  detailLabel: {
    fontSize: 12,
    color: "#777",
  },

  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },

  editButton: {
    flexDirection: "row",
    backgroundColor: "#2f80ed",
    padding: 16,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  editText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});
