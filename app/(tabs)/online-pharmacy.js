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

export default function OnlinePharmacy() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Illustration */}
      <Image
        source={require("../../assets/images/pharmacy-illustration.png")}
        style={styles.illustration}
        resizeMode="contain"
      />

      <Text style={styles.title}>Online Pharmacy</Text>

      {/* Medicine Card 1 */}
      <View style={styles.medicineCard}>
        <Text style={styles.medicineText}>Cetrezine</Text>

        <View style={styles.rightRow}>
          <View style={styles.iconCircle}>
            <Image
              source={require("../../assets/images/pills1.png")}
              style={styles.icon}
            />
          </View>

          <TouchableOpacity style={styles.addBtn}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Medicine Card 2 */}
      <View style={styles.medicineCard}>
        <Text style={styles.medicineText}>Paracetamol</Text>

        <View style={styles.rightRow}>
          <View style={styles.iconCircle}>
            <Image
              source={require("../../assets/images/pills2.png")}
              style={styles.icon}
            />
          </View>

          <TouchableOpacity style={styles.addBtn}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Buttons */}
      <TouchableOpacity style={styles.cartBtn}>
        <Text style={styles.btnText}>CART</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn}>
        <Text style={styles.btnText}>BACK</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5EA",
    paddingHorizontal: 20,
  },

  illustration: {
    width: "100%",
    height: 220,
    marginTop: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2D2D6E",
    textAlign: "center",
    marginBottom: 25,
  },

  medicineCard: {
    backgroundColor: "#7BC9C9",
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  medicineText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },

  rightRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconCircle: {
    backgroundColor: "#DFF5F2",
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  icon: {
    width: 26,
    height: 26,
    resizeMode: "contain",
  },

  addBtn: {
    backgroundColor: "#5CBF6A",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  cartBtn: {
    backgroundColor: "#D96A4A",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 20,
  },

  backBtn: {
    backgroundColor: "#D96A4A",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 15,
    marginBottom: 30,
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
