import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Signup() {
  const [mobile, setMobile] = useState("");
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [nationality, setNationality] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [invalidFields, setInvalidFields] = useState({});
  const [showDatePicker, setShowDatePicker] = useState(false);

  const mobileRef = useRef(null);
  const nameRef = useRef(null);
  const genderRef = useRef(null);
  const nationalityRef = useRef(null);
  const emailRef = useRef(null);
  const addressRef = useRef(null);

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      const day = ("0" + selectedDate.getDate()).slice(-2);
      const month = ("0" + (selectedDate.getMonth() + 1)).slice(-2);
      const year = selectedDate.getFullYear();
      setDob(`${day}/${month}/${year}`);
    }
  };

  const handleSendOtp = () => {
    const newInvalidFields = {};

    if (!mobile) newInvalidFields.mobile = true;
    if (!name) newInvalidFields.name = true;
    if (!dob) newInvalidFields.dob = true;
    if (!gender) newInvalidFields.gender = true;
    if (!nationality) newInvalidFields.nationality = true;
    if (!email) newInvalidFields.email = true;
    if (!address) newInvalidFields.address = true;

    const mobileRegex = /^\d{10}$/;
    if (mobile && !mobileRegex.test(mobile)) newInvalidFields.mobile = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) newInvalidFields.email = true;

    const dobRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/;
    if (dob && !dobRegex.test(dob)) newInvalidFields.dob = true;

    const allowedGenders = ["male", "female", "other"];
    if (gender && !allowedGenders.includes(gender.trim().toLowerCase()))
      newInvalidFields.gender = true;

    if (nationality && nationality.trim().length < 2)
      newInvalidFields.nationality = true;

    setInvalidFields(newInvalidFields);

    if (Object.keys(newInvalidFields).length > 0) {
      // Focus first invalid field
      if (newInvalidFields.mobile) mobileRef.current.focus();
      else if (newInvalidFields.name) nameRef.current.focus();
      else if (newInvalidFields.dob) setShowDatePicker(true);
      else if (newInvalidFields.gender) genderRef.current.focus();
      else if (newInvalidFields.nationality) nationalityRef.current.focus();
      else if (newInvalidFields.email) emailRef.current.focus();
      else if (newInvalidFields.address) addressRef.current.focus();

      Alert.alert(
        "Invalid Input",
        "Please correct the highlighted fields before proceeding."
      );
      return;
    }

    router.push("/otp");
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        {/* Illustration */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../../assets/images/signup-illustration1.png")}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.title}>Create an account</Text>

        {/* Mobile */}
        <TextInput
          ref={mobileRef}
          placeholder="Mobile Number"
          placeholderTextColor="#5FAF8E"
          keyboardType="phone-pad"
          style={[styles.input, invalidFields.mobile && styles.invalidInput]}
          value={mobile}
          onChangeText={setMobile}
        />

        {/* Name */}
        <TextInput
          ref={nameRef}
          placeholder="Patient Name"
          placeholderTextColor="#5FAF8E"
          style={[styles.input, invalidFields.name && styles.invalidInput]}
          value={name}
          onChangeText={setName}
        />

        {/* DOB with calendar icon */}
        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
          <View style={[styles.dateInputContainer, invalidFields.dob && styles.invalidInput]}>
            <Text style={{ color: dob ? "#000" : "#5FAF8E", fontSize: 16 }}>
              {dob || "Date of Birth"}
            </Text>
            <Ionicons name="calendar-outline" size={24} color="#5FAF8E" />
          </View>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={dob ? new Date(dob.split("/").reverse().join("-")) : new Date()}
            mode="date"
            display="default"
            maximumDate={new Date()}
            onChange={handleDateChange}
          />
        )}

        {/* Gender Picker */}
        <View style={[styles.pickerContainer, invalidFields.gender && styles.invalidInput]}>
          <Picker
            ref={genderRef}
            selectedValue={gender}
            onValueChange={(itemValue) => setGender(itemValue)}
          >
            <Picker.Item label="Select Gender" value="" />
            <Picker.Item label="Male" value="Male" />
            <Picker.Item label="Female" value="Female" />
            <Picker.Item label="Other" value="Other" />
          </Picker>
        </View>

        {/* Nationality */}
        <TextInput
          ref={nationalityRef}
          placeholder="Nationality"
          placeholderTextColor="#5FAF8E"
          style={[styles.input, invalidFields.nationality && styles.invalidInput]}
          value={nationality}
          onChangeText={setNationality}
        />

        {/* Email */}
        <TextInput
          ref={emailRef}
          placeholder="Email Address"
          placeholderTextColor="#5FAF8E"
          keyboardType="email-address"
          style={[styles.input, invalidFields.email && styles.invalidInput]}
          value={email}
          onChangeText={setEmail}
        />

        {/* Address */}
        <TextInput
          ref={addressRef}
          placeholder="Address"
          placeholderTextColor="#5FAF8E"
          style={[styles.input, styles.addressInput, invalidFields.address && styles.invalidInput]}
          multiline
          value={address}
          onChangeText={setAddress}
        />

        <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
          <Text style={styles.buttonText}>Send OTP</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { paddingBottom: 30 },
  container: { flex: 1, backgroundColor: "#EFFFF6", paddingHorizontal: 24, paddingTop: 40 },
  imageContainer: { height: 220, backgroundColor: "#E5F7EE", borderRadius: 16, justifyContent: "center", alignItems: "center", marginBottom: 30 },
  image: { width: "100%", height: "100%", borderRadius: 16 },
  title: { fontSize: 22, fontWeight: "600", color: "#1F6F43", marginBottom: 20 },
  input: { height: 52, borderWidth: 2, borderColor: "#9BCFB0", borderRadius: 30, paddingHorizontal: 20, fontSize: 16, backgroundColor: "#FFFFFF", marginBottom: 15, justifyContent: "center" },
  dateInputContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", height: 52, borderWidth: 2, borderColor: "#9BCFB0", borderRadius: 30, paddingHorizontal: 20, backgroundColor: "#fff", marginBottom: 15 },
  invalidInput: { borderColor: "#FF4D4F" },
  addressInput: { height: 90, textAlignVertical: "top", paddingTop: 15 },
  button: { height: 52, borderRadius: 30, backgroundColor: "#4CAF7A", justifyContent: "center", alignItems: "center", marginTop: 10, elevation: 4 },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  pickerContainer: { borderWidth: 2, borderColor: "#9BCFB0", borderRadius: 30, marginBottom: 15, justifyContent: "center" },
});
