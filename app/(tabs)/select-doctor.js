import React from "react";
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
      <Text style={styles.title}>Select a Doctor{"\n"}or Category</Text>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>

      <View style={styles.categoryRow}>
        <CategoryCard bg="#FFD978" icon="medkit" label="Dental\nSurgeon" />
        <CategoryCard bg="#E26D52" icon="heart" label="Heart\nSurgeon" />
        <CategoryCard bg="#66B07A" icon="eye" label="Eye\nSpecialist" />
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Search for doctors"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Top Doctors */}
      <Text style={styles.sectionTitle}>Top Doctors</Text>

      {/* ✅ TEMP – UI PREVIEW ONLY */}
      <DoctorCard
        name="Dr Nisha Rajan"
        desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit,"
        bg="#FFE7B3"
        image={require("../../assets/images/doctor1.png")}
        onPress={() => router.push("/doctor-profile")}
      />

      {/* ✅ TEMP – UI PREVIEW ONLY */}
      <DoctorCard
        name="Dr Yasim Khan"
        desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit,"
        bg="#DFF5E6"
        image={require("../../assets/images/doctor2.png")}
        onPress={() => router.push("/doctor-profile")}
      />
    </ScrollView>
  );
}

/* 🔹 Category Card */
function CategoryCard({ bg, icon, label }) {
  return (
    <View style={styles.categoryCard}>
      <View style={[styles.categoryIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={28} color="#fff" />
      </View>
      <Text style={styles.categoryText}>{label}</Text>
    </View>
  );
}

/* 🔹 Doctor Card */
function DoctorCard({ name, desc, bg, image, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.doctorCard, { backgroundColor: bg }]}
      onPress={onPress}
    >
      <Image source={image} style={styles.doctorImage} />
      <View style={{ flex: 1 }}>
        <Text style={styles.doctorName}>{name}</Text>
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
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#4B4B8F",
    marginTop: 20,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2E2E6A",
    marginBottom: 12,
  },

  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  categoryCard: {
    width: "30%",
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    paddingVertical: 16,
    elevation: 3,
  },

  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  categoryText: {
    textAlign: "center",
    fontSize: 13,
    fontWeight: "500",
    color: "#2E2E6A",
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  searchInput: {
    flex: 1,
    height: 46,
    backgroundColor: "#F2F2F2",
    borderRadius: 30,
    paddingHorizontal: 18,
    fontSize: 14,
  },

  searchButton: {
    marginLeft: 10,
    backgroundColor: "#FF7A65",
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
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
    marginBottom: 4,
  },

  doctorDesc: {
    fontSize: 12,
    color: "#555",
  },
});
