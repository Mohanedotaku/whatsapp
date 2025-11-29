import { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import firebase from '../../Config';

export default function Account({ navigation }) {
    const database = firebase.database();
    const auth = firebase.auth();
    const [isEditing, setIsEditing] = useState(false);
    const [accountKey, setAccountKey] = useState(null);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [bio, setBio] = useState('');
    const [createdAt, setCreatedAt] = useState('');
    const [profileImage, setProfileImage] = useState(null);

    const pseudo = name ? `@${name.toLowerCase().replace(/\s+/g, '')}` : '@user';
    const accountSince = createdAt ? `Member since ${new Date(createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}` : 'Member since November 2025';

    useEffect(() => {
        const user = auth.currentUser;
        if (user) {
            // Load user data from database
            database.ref('Accounts').orderByChild('email').equalTo(user.email).once('value', (snapshot) => {
                snapshot.forEach((childSnapshot) => {
                    const data = childSnapshot.val();
                    setAccountKey(childSnapshot.key);
                    setEmail(data.email || '');
                    setName(data.name || '');
                    setPhone(data.phone || '');
                    setBio(data.bio || '');
                    setCreatedAt(data.createdAt || '');
                    setProfileImage(data.profileImage || null);
                });
            });
        }
    }, []);

    const toggleEdit = () => {
        setIsEditing((prev) => !prev);
    };

    const pickImage = async () => {
        // Request permission
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (status !== 'granted') {
            Alert.alert('Permission needed', 'Please grant camera roll permissions to change your profile picture.');
            return;
        }

        // Launch image picker
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });

        if (!result.canceled && result.assets[0]) {
            const imageUri = result.assets[0].uri;
            setProfileImage(imageUri);
            
            // Save to database
            if (accountKey) {
                database.ref('Accounts').child(accountKey).update({
                    profileImage: imageUri
                }).then(() => {
                    Alert.alert('Success', 'Profile picture updated');
                }).catch((error) => {
                    Alert.alert('Error', error.message);
                });
            }
        }
    };


    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={0}
        >
            <View style={styles.bg}>
                <StatusBar style="light" />
                <SafeAreaView style={styles.safe}>
                    <ScrollView 
                        style={styles.container} 
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                    <Text style={styles.headerTitle}>Account</Text>

                    {/* Profile Header */}
                    <View style={styles.profileHeader}>
                        <TouchableOpacity onPress={pickImage} style={styles.avatarLarge}>
                            {profileImage ? (
                                <Image source={{ uri: profileImage }} style={styles.avatarImage} />
                            ) : (
                                <Text style={styles.avatarInitialLarge}>
                                    {name && name[0] ? name[0].toUpperCase() : 'U'}
                                </Text>
                            )}
                            <View style={styles.cameraIcon}>
                                <Ionicons name="camera" size={18} color="#FFFFFF" />
                            </View>
                        </TouchableOpacity>
                        {isEditing ? (
                            <TextInput
                                style={[styles.input, styles.nameInput]}
                                value={name}
                                onChangeText={setName}
                                placeholder="Name"
                                placeholderTextColor="#667781"
                            />
                        ) : (
                            <>
                                <Text style={styles.nameTitle}>{name}</Text>
                                <Text style={styles.pseudo}>{pseudo}</Text>
                            </>
                        )}
                    </View>

                    {/* Info Section */}
                    <View style={styles.infoSection}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>About</Text>
                            {isEditing ? (
                                <TextInput
                                    style={[styles.input, styles.bioInput]}
                                    value={bio}
                                    onChangeText={setBio}
                                    placeholder="Bio"
                                    placeholderTextColor="#667781"
                                    multiline
                                />
                            ) : (
                                <Text style={styles.infoValue}>{bio}</Text>
                            )}
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Phone</Text>
                            {isEditing ? (
                                <TextInput
                                    style={styles.input}
                                    value={phone}
                                    onChangeText={setPhone}
                                    placeholder="Phone"
                                    placeholderTextColor="#667781"
                                    keyboardType="phone-pad"
                                />
                            ) : (
                                <Text style={styles.infoValue}>{phone}</Text>
                            )}
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Email</Text>
                            {isEditing ? (
                                <TextInput
                                    style={styles.input}
                                    value={email}
                                    onChangeText={setEmail}
                                    placeholder="Email"
                                    placeholderTextColor="#667781"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            ) : (
                                <Text style={styles.infoValue}>{email}</Text>
                            )}
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Member Since</Text>
                            <Text style={styles.infoValue}>{accountSince}</Text>
                        </View>
                    </View>

                    {/* Buttons */}
                    <TouchableOpacity 
                        style={styles.editButton} 
                        onPress={() => {
                            if (isEditing && accountKey) {
                                // Update existing account
                                const ref_account = database.ref('Accounts').child(accountKey);
                                ref_account.update({
                                    name: name,
                                    phone: phone,
                                    bio: bio,
                                    profileImage: profileImage
                                }).then(() => {
                                    Alert.alert('Success', 'Profile updated successfully');
                                    toggleEdit();
                                }).catch((error) => {
                                    Alert.alert('Error', error.message);
                                });
                            } else if (isEditing) {
                                Alert.alert('Error', 'Account not found');
                            } else {
                                toggleEdit();
                            }
                        }}
                    >
                        <Text style={styles.editButtonText}>
                            {isEditing ? 'Save Changes' : 'Edit Profile'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={() => navigation.replace('Auth')}
                    >
                        <Text style={styles.logoutButtonText}>Logout</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => {
                            Alert.alert(
                                'Delete Account',
                                'Are you sure you want to delete your account? This action cannot be undone.',
                                [
                                    {
                                        text: 'Cancel',
                                        style: 'cancel'
                                    },
                                    {
                                        text: 'Delete',
                                        style: 'destructive',
                                        onPress: async () => {
                                            const user = auth.currentUser;
                                            if (user) {
                                                try {
                                                    // First, delete all user data from Realtime Database
                                                    await database.ref('Accounts').orderByChild('email').equalTo(user.email).once('value')
                                                        .then((snapshot) => {
                                                            const promises = [];
                                                            snapshot.forEach((childSnapshot) => {
                                                                promises.push(childSnapshot.ref.remove());
                                                            });
                                                            return Promise.all(promises);
                                                        });

                                                    // Then delete user authentication
                                                    await user.delete();
                                                    
                                                    Alert.alert('Success', 'Account deleted successfully');
                                                    navigation.replace('Auth');
                                                } catch (error) {
                                                    if (error.code === 'auth/requires-recent-login') {
                                                        Alert.alert(
                                                            'Re-authentication Required',
                                                            'For security reasons, please sign out and sign in again to delete your account.'
                                                        );
                                                    } else {
                                                        Alert.alert('Error', error.message);
                                                    }
                                                }
                                            }
                                        }
                                    }
                                ]
                            );
                        }}
                    >
                        <Text style={styles.deleteButtonText}>Delete Account</Text>
                    </TouchableOpacity>
                    </ScrollView>
                </SafeAreaView>
            </View>
        </KeyboardAvoidingView>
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
    container: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#E9EDEF',
        paddingHorizontal: 20,
        paddingTop: 24,
        marginBottom: 16,
    },
    profileHeader: {
        backgroundColor: '#1F2C33',
        alignItems: 'center',
        paddingVertical: 32,
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    avatarLarge: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#2A3942',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        borderWidth: 3,
        borderColor: '#00A884',
        overflow: 'hidden',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    cameraIcon: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        backgroundColor: '#00A884',
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#1F2C33',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    avatarInitialLarge: {
        fontSize: 42,
        fontWeight: '700',
        color: '#00A884',
    },
    nameTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#E9EDEF',
        marginBottom: 6,
    },
    pseudo: {
        fontSize: 15,
        color: '#8696A0',
    },
    infoSection: {
        backgroundColor: '#1F2C33',
        paddingHorizontal: 20,
        paddingVertical: 8,
        marginBottom: 16,
    },
    infoRow: {
        paddingVertical: 14,
    },
    infoLabel: {
        fontSize: 13,
        color: '#8696A0',
        marginBottom: 6,
        fontWeight: '600',
    },
    infoValue: {
        fontSize: 16,
        color: '#E9EDEF',
        lineHeight: 22,
    },
    divider: {
        height: 1,
        backgroundColor: '#2A3942',
    },
    input: {
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#00A884',
        paddingVertical: 10,
        paddingHorizontal: 14,
        fontSize: 16,
        color: '#E9EDEF',
        backgroundColor: '#0B141A',
        marginTop: 4,
    },
    nameInput: {
        fontWeight: '600',
        fontSize: 18,
        textAlign: 'center',
        marginTop: 12,
    },
    bioInput: {
        minHeight: 70,
        textAlignVertical: 'top',
    },
    editButton: {
        marginHorizontal: 20,
        marginTop: 8,
        backgroundColor: '#00A884',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
    },
    editButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    logoutButton: {
        marginHorizontal: 20,
        marginTop: 12,
        backgroundColor: 'transparent',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: '#FF3B30',
    },
    logoutButtonText: {
        color: '#FF3B30',
        fontSize: 16,
        fontWeight: '700',
    },
    deleteButton: {
        marginHorizontal: 20,
        marginTop: 8,
        marginBottom: 120,
        backgroundColor: '#8B0000',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
    },
    deleteButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
