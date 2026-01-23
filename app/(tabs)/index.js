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

        if (isLoggedIn === "true") {
          // already logged in
          router.replace("/dashboard/user");
        } 
        else if (hasAccount === "true") {
          // has account but logged out
          router.replace("/login");
        } 
        else {
          // guest user
          router.replace("/dashboard/user");
        }
      } catch (error) {
        // fallback → guest
        router.replace("/dashboard/user");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>

      {/* App Name */}
      <Text style={styles.title}>EMNI</Text>

      {/* Tagline */}
      <Text style={styles.subtitle}>
        your appointment companion
      </Text>

      {/* Center Logo */}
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
