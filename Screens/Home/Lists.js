import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function Lists() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lists</Text>
      <Text style={styles.subtitle}>Your broadcast lists will appear here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#075E54",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
});
