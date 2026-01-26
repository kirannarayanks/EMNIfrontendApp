import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function SelectDoctor() {
  const [search, setSearch] = useState("");

  const doctors = [
    {
      id: 1,
      name: "Dr Nisha Rajan",
      tagline: "Dentist",
      desc: "Experienced dental surgeon with 8+ years",
      bg: "#FFE7B3",
      image: require("../../assets/images/doctor1.png"),
    },
    {
      id: 2,
      name: "Dr Yasim Khan",
      tagline: "Physician",
      desc: "General physician and internal medicine expert",
      bg: "#DFF5E6",
      image: require("../../assets/images/doctor2.png"),
    },
  ];

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.tagline.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="#2E2E6A" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="menu" size={26} color="#2E6A3E" />
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.title}>Select a Doctor</Text>

      {/* Search bar directly under title */}
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Search doctor or speciality (e.g., Dentist)"
          placeholderTextColor="#999"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Top Doctors List */}
      <Text style={styles.sectionTitle}>Top Doctors</Text>

      {filteredDoctors.length > 0 ? (
        filteredDoctors.map((doc) => (
          <DoctorCard
            key={doc.id}
            name={doc.name}
            tagline={doc.tagline}
            desc={doc.desc}
            bg={doc.bg}
            image={doc.image}
            onPress={() => router.push("/doctor-profile")}
          />
        ))
      ) : (
        <Text style={styles.noResult}>No doctors found</Text>
      )}
    </ScrollView>
  );
}

/* 🔹 Doctor Card */
function DoctorCard({ name, tagline, desc, bg, image, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.doctorCard, { backgroundColor: bg }]}
      onPress={onPress}
    >
      <Image source={image} style={styles.doctorImage} />
      <View style={{ flex: 1 }}>
        <Text style={styles.doctorName}>{name}</Text>
        <Text style={styles.tagline}>{tagline}</Text>
        <Text style={styles.doctorDesc}>{desc}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#4B4B8F",
    marginBottom: 15,
  },

  searchRow: {
    marginBottom: 20,
  },

  searchInput: {
    height: 46,
    backgroundColor: "#F2F2F2",
    borderRadius: 30,
    paddingHorizontal: 18,
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2E2E6A",
    marginBottom: 12,
  },

  doctorCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    padding: 14,
    marginBottom: 15,
  },

  doctorImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
  },

  doctorName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2E2E6A",
  },

  tagline: {
    fontSize: 13,
    fontWeight: "500",
    color: "#FF7A65",
    marginBottom: 2,
  },

  doctorDesc: {
    fontSize: 12,
    color: "#555",
  },

  noResult: {
    textAlign: "center",
    color: "#999",
    marginTop: 30,
  },
});
