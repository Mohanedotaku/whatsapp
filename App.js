import React from "react";
import { StatusBar } from "react-native";
import Auth from "./Screens/Auth";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import CreateUser from "./Screens/CreateUser";
import Home from "./Screens/Home";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#075E54" />
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Auth"
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#fff" },
          }}
        >
          <Stack.Screen 
            name="Auth" 
            component={Auth}
            options={{
              animation: "fade",
            }}
          />
          <Stack.Screen 
            name="CreateUser" 
            component={CreateUser}
            options={{
              animation: "slide_from_bottom",
            }}
          />
          <Stack.Screen 
            name="Home" 
            component={Home}
            options={{
              animation: "fade",
              gestureEnabled: false,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}