import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';

import List from './Home/List';
import Groups from './Home/Groups';
import Account from './Home/Account';
import Messages from './Home/Messages';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ListStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
            <Stack.Screen name="ListScreen" component={List} options={{ headerShown: false }} />
            <Stack.Screen 
                name="Messages" 
                component={Messages}
                options={{ 
                    headerShown: false,
                }}
            />
        </Stack.Navigator>
    );
}

export default function Home() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,

                tabBarStyle: {
                    position: 'absolute',
                    backgroundColor: '#1F2C33',
                    borderTopWidth: 0,
                    elevation: 10,

                    left: 16,
                    right: 16,
                    bottom: 20,
                    height: 65,
                    borderRadius: 20,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: '#00A884',
                tabBarInactiveTintColor: '#8696A0',
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    marginTop: 4,
                },
                tabBarHideOnKeyboard: true,

                // ICÔNES
                tabBarIcon: ({ color, size, focused }) => {
                    let iconName;

                    if (route.name === 'List') {
                        iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    } else if (route.name === 'Groups') {
                        iconName = focused ? 'people' : 'people-outline';
                    } else if (route.name === 'Account') {
                        iconName = focused ? 'person-circle' : 'person-circle-outline';
                    }

                    return <Ionicons name={iconName} size={22} color={color} />;
                },
            })}
        >
            <Tab.Screen 
                name="List" 
                component={ListStack}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        navigation.setOptions({
                            tabBarStyle: {
                                position: 'absolute',
                                backgroundColor: '#1F2C33',
                                borderTopWidth: 0,
                                elevation: 10,
                                left: 16,
                                right: 16,
                                bottom: 20,
                                height: 65,
                                borderRadius: 20,
                                paddingBottom: 8,
                                paddingTop: 8,
                            }
                        });
                    }
                })}
            />
            <Tab.Screen name="Groups" component={Groups} />
            <Tab.Screen name="Account" component={Account} />
        </Tab.Navigator>
    );
}
