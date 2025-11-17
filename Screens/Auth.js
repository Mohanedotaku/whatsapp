import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ImageBackground } from "react-native";
import { useState } from "react";

export default function Auth({ navigation }) {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");

  return (
    <ImageBackground 
      source={require('../assets/fond-texture-de-peinture-a-l-huile-bleue.jpg')} 
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>
        
        <TextInput 
          style={styles.input} 
          value={text1}
          onChangeText={setText1}
          placeholder="Username"
          placeholderTextColor="#999"
        />
        <TextInput 
          style={styles.input} 
          value={text2}
          onChangeText={setText2}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
        />
        
        <TouchableOpacity 
          style={styles.loginButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => navigation.navigate('CreateUser')}>
          <Text style={styles.forgotPassword}>Don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.75)",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    width: 340,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#075E54",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 25,
  },
  input: {
    height: 55,
    width: "100%",
    marginVertical: 8,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  loginButton: {
    backgroundColor: "#25D366",
    width: "100%",
    height: 55,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    shadowColor: "#25D366",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 5,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  cancelButton: {
    backgroundColor: "transparent",
    width: "100%",
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    borderWidth: 2,
    borderColor: "#DC4C3E",
  },
  cancelButtonText: {
    color: "#DC4C3E",
    fontSize: 16,
    fontWeight: "600",
  },
  forgotPassword: {
    color: "#075E54",
    fontSize: 14,
    marginTop: 15,
    textDecorationLine: "underline",
  },
});