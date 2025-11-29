import React, { useState } from 'react';
import {
    Alert,
    Image,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import firebase from '../Config';

export default function CreateUser({ navigation }) {
    const auth = firebase.auth();
    const database = firebase.database();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmedPassword, setConfirmedPassword] = useState('');

    const handleSignUp = () => {
        if (!email || !password || !confirmedPassword) {
            Alert.alert('Missing info', 'Please fill all fields.');
            return;
        }

        if (password !== confirmedPassword) {
            Alert.alert('Password', 'Verify same password!');
            return;
        }

        auth
            .createUserWithEmailAndPassword(email.trim(), password)
            .then(() => {
                const uid = auth.currentUser?.uid;
                const userEmail = auth.currentUser?.email;
                
                // Create account in Realtime Database with only email
                const ref_all_account = database.ref('Accounts');
                const key = ref_all_account.push().key;
                const ref_account = ref_all_account.child(key);
                ref_account.set({
                    email: userEmail,
                    uid: uid,
                    name: '',
                    phone: '',
                    bio: '',
                    createdAt: new Date().toISOString()
                }).then(() => {
                    navigation.replace('Home', { currentUser: uid });
                });
            })
            .catch((err) => {
                Alert.alert('Error', err.message);
            });
    };

    return (
        <View style={styles.bg}>
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView 
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    <SafeAreaView style={styles.safe}>
                        <View style={styles.container}>
                        {/* Logo */}
                        <View style={styles.logoWrapper}>
                            <Image
                                source={require('../assets/icon.png')}
                                style={styles.logo}
                            />
                        </View>

                        {/* Titre */}
                        <Text style={styles.title}>Create account</Text>

                        {/* Card */}
                        <View style={styles.card}>
                            <TextInput
                                style={styles.input}
                                placeholder="Email"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />

                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                placeholderTextColor="#9CA3AF"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                            />

                            <TextInput
                                style={styles.input}
                                placeholder="Confirm password"
                                placeholderTextColor="#9CA3AF"
                                secureTextEntry
                                value={confirmedPassword}
                                onChangeText={setConfirmedPassword}
                            />

                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={handleSignUp}
                            >
                                <Text style={styles.primaryButtonText}>Sign Up</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={() => navigation.goBack()}
                            >
                                <Text style={styles.secondaryButtonText}>
                                    Back to Sign In
                                </Text>
                            </TouchableOpacity>
                        </View>
                        </View>
                    </SafeAreaView>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    bg: {
        flex: 1,
        backgroundColor: '#0B141A',
    },
    safe: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    logoWrapper: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: '600',
        color: '#E9EDEF',
        textAlign: 'center',
        marginBottom: 30,
    },
    card: {
        backgroundColor: '#1F2C33',
        borderRadius: 8,
        paddingVertical: 24,
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    input: {
        backgroundColor: '#2A3942',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#3B4A54',
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#E9EDEF',
        marginBottom: 16,
    },
    primaryButton: {
        marginTop: 8,
        backgroundColor: '#00A884',
        borderRadius: 4,
        paddingVertical: 14,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButton: {
        marginTop: 12,
        backgroundColor: '#1F2C33',
        borderRadius: 4,
        paddingVertical: 14,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#00A884',
    },
    secondaryButtonText: {
        color: '#00A884',
        fontSize: 16,
        fontWeight: '600',
    },
});
