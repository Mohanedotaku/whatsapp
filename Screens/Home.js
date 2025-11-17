import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Accounts from "./Home/Accounts";
import Groups from "./Home/Groups";
import Lists from "./Home/Lists";

const Tab = createBottomTabNavigator();

export default function Home() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#25D366",
        tabBarInactiveTintColor: "#666",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderTopColor: "#e0e0e0",
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "600",
        },
        headerStyle: {
          backgroundColor: "#075E54",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
        },
      }}
    >
      <Tab.Screen 
        name="Accounts" 
        component={Accounts}
        options={{
          tabBarLabel: "Accounts",
          headerTitle: "WhatsApp - Accounts",
        }}
      />
      <Tab.Screen 
        name="Groups" 
        component={Groups}
        options={{
          tabBarLabel: "Groups",
          headerTitle: "WhatsApp - Groups",
        }}
      />
      <Tab.Screen 
        name="Lists" 
        component={Lists}
        options={{
          tabBarLabel: "Lists",
          headerTitle: "WhatsApp - Lists",
        }}
      />
    </Tab.Navigator>
  );
}
