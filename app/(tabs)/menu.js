import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Alert,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Menu({ visible, onClose }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    const token = await AsyncStorage.getItem("userToken");
    setIsLoggedIn(!!token);
  };

  const handleLogout = async () => {
    try {
      // Clear all relevant user data
      await AsyncStorage.removeItem("userToken");
      await AsyncStorage.removeItem("userProfile"); // optional: clear saved profile
      // You can clear more keys if needed:
      // await AsyncStorage.removeItem("otherKey");

      Alert.alert("Logged out", "You are now in guest mode");

      onClose(); // close menu
      router.replace("/login"); // redirect to login page
    } catch (error) {
      Alert.alert("Error", "Unable to log out. Please try again.");
      console.log("Logout error:", error);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Overlay */}
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      />

      {/* Side Drawer */}
      <View style={styles.drawer}>
        <Text style={styles.title}>Menu</Text>

        {!isLoggedIn ? (
          <>
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                onClose();
                router.push("/login");
              }}
            >
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => {
                onClose();
                router.push("/signup");
              }}
            >
              <Text style={styles.outlineText}>Signup</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#E74C3C" }]}
            onPress={handleLogout}
          >
            <Text style={styles.buttonText}>Logout</Text>
          </TouchableOpacity>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    width: "70%",
    backgroundColor: "#EFFFF6",
    paddingTop: 50,
    paddingHorizontal: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 3, height: 0 },
    shadowRadius: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1F6F43",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#4CAF7A",
    height: 52,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  outlineButton: {
    height: 52,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#4CAF7A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  outlineText: {
    color: "#4CAF7A",
    fontSize: 16,
    fontWeight: "600",
  },
});
