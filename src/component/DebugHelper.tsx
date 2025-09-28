import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { dbService } from "../Config/supabaseService";
import { getData } from "../util";

export const DebugHelper = () => {
  const [debugInfo, setDebugInfo] = useState<string>("");

  const testConnection = async () => {
    try {
      const userData = await getData("user");
      console.log("User data:", userData);

      // Test database connection
      const doctors = await dbService.getDoctors();
      console.log("Doctors:", doctors);

      setDebugInfo(`
User Data: ${JSON.stringify(userData, null, 2)}
Doctors count: ${doctors?.length || 0}
Database connection: OK
      `);
    } catch (error) {
      console.error("Debug test error:", error);
      setDebugInfo(`Error: ${error}`);
    }
  };

  const testChat = async () => {
    try {
      const userData = await getData("user");
      if (!userData?.uid) {
        Alert.alert("Error", "No user data found");
        return;
      }

      // Test chat creation with a test doctor ID
      const testDoctorId = "test-doctor-123";
      const chatId = `${userData.uid}_${testDoctorId}`;

      console.log("Testing chat with:", {
        userUid: userData.uid,
        doctorUid: testDoctorId,
        chatId,
      });

      // Test message send
      const messageData = {
        chat_id: chatId,
        user_id: userData.uid,
        doctor_id: testDoctorId,
        content: "Test message from debug helper",
        sender_type: "user",
        send_by: userData.uid,
        chat_date: new Date().toLocaleDateString(),
        chat_time: new Date().toLocaleTimeString(),
        created_at: new Date().toISOString(),
      };

      await dbService.sendMessage(messageData);
      Alert.alert("Success", "Test message sent successfully!");
    } catch (error) {
      console.error("Chat test error:", error);
      Alert.alert("Error", `Chat test failed: ${error}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Debug Helper</Text>
      <Button title="Test Connection" onPress={testConnection} />
      <Button title="Test Chat" onPress={testChat} />
      {debugInfo ? <Text style={styles.debugText}>{debugInfo}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f0f0f0",
    margin: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  debugText: {
    fontSize: 12,
    backgroundColor: "#fff",
    padding: 10,
    marginTop: 10,
    borderRadius: 5,
  },
});
