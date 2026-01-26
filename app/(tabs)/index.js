import { View, Text, StyleSheet } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const isLoggedIn = await AsyncStorage.getItem("isLoggedIn");
        const hasAccount = await AsyncStorage.getItem("hasAccount");
        const userRole = await AsyncStorage.getItem("userRole"); 
        // "user" or "doctor"

        // ✅ Already logged in
        if (isLoggedIn === "true") {
          if (userRole === "doctor") {
            router.replace("/dashboard/doctorDashboard");
          } else {
            router.replace("/dashboard/user");
          }
        }

        // ✅ Has account but logged out
        else if (hasAccount === "true") {
          router.replace("/login");
        }

        // ✅ New user → signup
        else {
          router.replace("/signup");
        }

      } catch (error) {
        // safe fallback → login
        router.replace("/login");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>EMNI</Text>

      <Text style={styles.subtitle}>
        your appointment companion
      </Text>

      <View style={styles.circle}>
        <View style={styles.iconBar} />
        <View style={styles.iconRow}>
          <View style={styles.iconSmall} />
          <View style={styles.iconSmall} />
        </View>
        <View style={styles.iconBar} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8EFE6",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 34,
    letterSpacing: 6,
    color: "#1F6F43",
    fontWeight: "500",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "#1F6F43",
    letterSpacing: 1,
    marginBottom: 50,
  },

  circle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#9BCFB0",
    alignItems: "center",
    justifyContent: "center",
  },

  iconBar: {
    width: 90,
    height: 12,
    backgroundColor: "#F3F3F3",
    borderRadius: 10,
    marginVertical: 10,
  },

  iconRow: {
    flexDirection: "row",
    gap: 12,
  },

  iconSmall: {
    width: 16,
    height: 16,
    backgroundColor: "#F3F3F3",
    borderRadius: 8,
  },
});
