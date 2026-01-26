import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    gender: "",
    dob: "",
    nationality: "",
    address: "",
  });

  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem("userProfile");
      if (storedUser) setUser(JSON.parse(storedUser));
    };
    loadUser();
  }, []);

  const handleSave = async () => {
    await AsyncStorage.setItem("userProfile", JSON.stringify(user));
    setIsEditing(false);
    alert("Profile updated");
  };

  return (
    <View style={styles.container}>
      {/* 🔹 Back Button Always on Top */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      {/* 🔹 Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>My Profile</Text>

        {Object.keys(user).map((key) => (
          <View key={key} style={styles.field}>
            <Text style={styles.label}>{key.toUpperCase()}</Text>
            <TextInput
              style={[styles.input, !isEditing && styles.disabledInput]}
              value={user[key]}
              editable={isEditing}
              onChangeText={(text) => setUser({ ...user, [key]: text })}
            />
          </View>
        ))}

        {isEditing ? (
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6FFF3",
    paddingTop: 20,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  backButton: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  back: {
    color: "#1F2A7C",
    fontSize: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    color: "#1F2A7C",
  },
  field: {
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#9BCFB0",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
  },
  disabledInput: {
    backgroundColor: "#F2F2F2",
  },
  button: {
    backgroundColor: "#4CAF7A",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  editButton: {
    borderWidth: 1,
    borderColor: "#4CAF7A",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  editText: {
    color: "#4CAF7A",
    fontWeight: "600",
  },
});
