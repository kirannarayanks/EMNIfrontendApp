import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Menu from "../menu"; // correct path

export default function UserDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  // 🔐 Check login status
  useEffect(() => {
    const checkLogin = async () => {
      const status = await AsyncStorage.getItem("isLoggedIn");
      setIsLoggedIn(status === "true");
    };
    checkLogin();
  }, []);

  // 🔒 Protect services
  const handleServiceAccess = (route) => {
    if (isLoggedIn) {
      router.push(route);
    } else {
      router.push("/login");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* Profile Card */}
        <TouchableOpacity
          style={styles.profileCard}
          onPress={() => router.push("../profile")}
          activeOpacity={0.7}
        >
          <Image
            source={require("../../../assets/images/profile.png")}
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.name}>Dia</Text>
            <Text style={styles.phone}>9995000000</Text>
          </View>
        </TouchableOpacity>

        {/* Hamburger Menu */}
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Ionicons name="menu" size={30} color="#1F2A7C" />
        </TouchableOpacity>
      </View>

      {/* Dashboard Cards */}
      <View style={styles.grid}>
        <DashboardCard
          title="My bookings"
          image={require("../../../assets/images/booking.png")}
          onPress={() => handleServiceAccess("/op-ticket")} // goes to OP Ticket
        />
        <DashboardCard
          title="My health"
          image={require("../../../assets/images/health.png")}
          onPress={() => handleServiceAccess("/health-data")} // goes to HealthData
        />
        <DashboardCard
          title="Departments"
          image={require("../../../assets/images/departments.png")}
          onPress={() => handleServiceAccess("/select-doctor")} // goes to Select Doctor page
        />
        <DashboardCard
          title="Hospital maps"
          image={require("../../../assets/images/maps.png")}
          onPress={() => handleServiceAccess("/nearest-hospital")} // goes to Nearest Hospital page
        />
        <DashboardCard
          title="Medical store"
          image={require("../../../assets/images/medi.png")}
          onPress={() => handleServiceAccess("/medical-store")}
        />
      </View>

      {/* Facilities Nearby */}
      <TouchableOpacity style={styles.bottomCard}>
        <Image
          source={require("../../../assets/images/facility.png")}
          style={styles.bottomImage}
        />
        <Text style={styles.bottomText}>Facilities nearby</Text>
      </TouchableOpacity>

      {/* Hamburger Menu Drawer */}
      {menuVisible && (
        <Menu visible={menuVisible} onClose={() => setMenuVisible(false)} />
      )}
    </View>
  );
}

/* 🔹 Reusable Dashboard Card */
function DashboardCard({ title, image, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={image} style={styles.cardImage} />
      <Text style={styles.cardText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6FFF3",
    paddingHorizontal: 20,
    paddingTop: 50,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },

  name: {
    backgroundColor: "#1F2A7C",
    color: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 16,
    marginBottom: 4,
  },

  phone: {
    backgroundColor: "#1F2A7C",
    color: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 16,
    alignSelf: "flex-start",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "#fff",
    width: "47%",
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: "center",
    marginBottom: 20,
  },

  cardImage: {
    width: 50,
    height: 50,
    marginBottom: 10,
    resizeMode: "contain",
  },

  cardText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },

  bottomCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    paddingVertical: 20,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "center",
  },

  bottomImage: {
    width: 60,
    height: 40,
    resizeMode: "contain",
    marginRight: 10,
  },

  bottomText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
