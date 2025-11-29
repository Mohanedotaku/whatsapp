import { View, Text, FlatList, TextInput, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native'
import { StatusBar } from 'expo-status-bar';
import firebase from '../../Config';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
const database = firebase.database();
const auth = firebase.auth();
const ref_all_account = database.ref().child("Accounts");

export default function List() {
    const [data, setData] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const navigation = useNavigation();
    const currentUserEmail = auth.currentUser?.email;

    useEffect(() => {
        ref_all_account.on("value", (snapshot) => {
            var d = [];
            snapshot.forEach((one_account) => {
                const accountData = one_account.val();
                // Exclude current user from the list
                if (accountData.email !== currentUserEmail) {
                    d.push(accountData);
                }
            })
            setData(d);
        });
        return () => {
            ref_all_account.off();
        }
    }, [])

    const filteredData = data.filter(item => {
        // Only show users who have a phone number (visible to others)
        if (!item.phone) return false;
        
        return item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
               item.phone?.toLowerCase().includes(searchQuery.toLowerCase());
    });

    return (
        <View style={styles.bg}>
            <StatusBar style="light" />
            <SafeAreaView style={styles.safe}>
                <Text style={styles.headerTitle}>Chats</Text>
                <View style={styles.container}>
                    
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search chats..."
                        placeholderTextColor="#8696A0"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />

                    <FlatList
                        data={filteredData}
                        keyExtractor={(item, index) => index.toString()}
                        removeClippedSubviews={true}
                        maxToRenderPerBatch={10}
                        windowSize={10}
                        renderItem={({ item }) => {
                            return (
                                <TouchableOpacity 
                                    style={styles.chatItem}
                                    activeOpacity={0.7}
                                    onPress={() => {
                                        navigation.getParent()?.setOptions({
                                            tabBarStyle: { display: 'none' }
                                        });
                                        navigation.navigate('Messages', {
                                            userName: item.name || 'Unknown',
                                            userPhone: item.phone || '',
                                            receiverEmail: item.email || '',
                                            receiverUid: item.uid || '',
                                        });
                                    }}
                                >
                                    <View style={styles.avatar}>
                                        <Text style={styles.avatarText}>
                                            {item.name ? item.name.charAt(0).toUpperCase() : '?'}
                                        </Text>
                                    </View>
                                    <View style={styles.chatContent}>
                                        <Text style={styles.chatName}>{item.name || 'Unknown'}</Text>
                                        <Text style={styles.chatMessage}>{item.phone || 'No phone'}</Text>
                                    </View>
                                </TouchableOpacity>
                            );
                        }}
                        contentContainerStyle={styles.listContent}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <Text style={styles.emptyText}>No contacts yet</Text>
                            </View>
                        }
                    />
                </View>
            </SafeAreaView>
        </View>
    )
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
        fontSize: 24,
        fontWeight: '700',
        color: '#E9EDEF',
        paddingHorizontal: 16,
        paddingTop: 24,
        marginBottom: 12,
    },
    searchInput: {
        backgroundColor: '#1F2C33',
        marginHorizontal: 16,
        marginBottom: 12,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 12,
        fontSize: 16,
        color: '#E9EDEF',
    },
    listContent: {
        paddingBottom: 16,
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#0B141A',
        borderBottomWidth: 1,
        borderBottomColor: '#1F2C33',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#2A3942',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontSize: 20,
        fontWeight: '700',
        color: '#00A884',
    },
    chatContent: {
        flex: 1,
    },
    chatName: {
        fontSize: 17,
        fontWeight: '600',
        color: '#E9EDEF',
        marginBottom: 4,
    },
    chatMessage: {
        fontSize: 14,
        color: '#8696A0',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 80,
    },
    emptyText: {
        fontSize: 16,
        color: '#8696A0',
    },
});