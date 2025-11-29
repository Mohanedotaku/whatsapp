import { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import firebase from '../../Config';

export default function Messages({ route, navigation }) {
    const { userName = 'Unknown', userPhone = '', receiverEmail = '', receiverUid = '' } = route?.params || {};
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    
    const database = firebase.database();
    const auth = firebase.auth();
    const currentUser = auth.currentUser;
    const currentUserId = currentUser?.uid;
    const currentUserEmail = currentUser?.email;
    
    // Create a unique chat ID based on both users' IDs (sorted to ensure consistency)
    const chatId = [currentUserId, receiverUid].sort().join('_');

    useEffect(() => {
        // Load messages from Firebase
        const messagesRef = database.ref(`Messages/${chatId}`);
        
        messagesRef.on('value', (snapshot) => {
            const messagesData = [];
            snapshot.forEach((childSnapshot) => {
                messagesData.push({
                    id: childSnapshot.key,
                    ...childSnapshot.val()
                });
            });
            // Sort by timestamp
            messagesData.sort((a, b) => a.timestamp - b.timestamp);
            setMessages(messagesData);
        });

        return () => {
            messagesRef.off();
        };
    }, [chatId]);

    useEffect(() => {
        const unsubscribe = navigation.addListener('beforeRemove', () => {
            navigation.getParent()?.setOptions({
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
        });

        return unsubscribe;
    }, [navigation]);

    const sendMessage = () => {
        if (message.trim() && currentUserId && receiverUid) {
            const messagesRef = database.ref(`Messages/${chatId}`);
            const newMessageRef = messagesRef.push();
            
            newMessageRef.set({
                text: message.trim(),
                senderId: currentUserId,
                senderEmail: currentUserEmail,
                receiverId: receiverUid,
                receiverEmail: receiverEmail,
                timestamp: Date.now(),
                read: false
            }).then(() => {
                setMessage('');
            }).catch((error) => {
                console.error('Error sending message:', error);
            });
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={0}
        >
            <View style={styles.container}>
                <StatusBar style="light" />
                
                {/* Header */}
                <SafeAreaView edges={['top']} style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#E9EDEF" />
                </TouchableOpacity>
                
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {userName ? userName.charAt(0).toUpperCase() : '?'}
                    </Text>
                </View>
                
                <View style={styles.headerInfo}>
                    <Text style={styles.headerName}>{userName || 'Unknown'}</Text>
                    <Text style={styles.headerStatus}>online</Text>
                </View>
                
                <TouchableOpacity style={styles.headerButton}>
                    <Ionicons name="videocam" size={24} color="#E9EDEF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerButton}>
                    <Ionicons name="call" size={22} color="#E9EDEF" />
                </TouchableOpacity>
            </SafeAreaView>

            {/* Messages List */}
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.messagesList}
                renderItem={({ item }) => {
                    const isMyMessage = item.senderId === currentUserId;
                    return (
                        <View style={[
                            styles.messageContainer,
                            isMyMessage ? styles.myMessage : styles.theirMessage
                        ]}>
                            <Text style={styles.messageText}>{item.text}</Text>
                            <Text style={styles.messageTime}>
                                {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </Text>
                        </View>
                    );
                }}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No messages yet</Text>
                        <Text style={styles.emptySubtext}>Start the conversation</Text>
                    </View>
                }
            />

            {/* Input Area */}
            <SafeAreaView edges={['bottom']} style={styles.inputContainer}>
                <TouchableOpacity style={styles.iconButton}>
                    <Ionicons name="happy-outline" size={26} color="#8696A0" />
                </TouchableOpacity>
                
                <TextInput
                    style={styles.input}
                    placeholder="Message"
                    placeholderTextColor="#8696A0"
                    value={message}
                    onChangeText={setMessage}
                    multiline
                />
                
                <TouchableOpacity style={styles.iconButton}>
                    <Ionicons name="attach" size={24} color="#8696A0" />
                </TouchableOpacity>
                
                {message.trim() ? (
                    <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                        <Ionicons name="send" size={20} color="#FFFFFF" />
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="mic" size={26} color="#8696A0" />
                        </TouchableOpacity>
                    )}
                </SafeAreaView>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B141A',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1F2C33',
        paddingHorizontal: 8,
        paddingVertical: 8,
    },
    backButton: {
        padding: 8,
        marginRight: 4,
    },
    avatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#2A3942',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#00A884',
    },
    headerInfo: {
        flex: 1,
    },
    headerName: {
        fontSize: 17,
        fontWeight: '600',
        color: '#E9EDEF',
        marginBottom: 2,
    },
    headerStatus: {
        fontSize: 13,
        color: '#8696A0',
    },
    headerButton: {
        padding: 8,
        marginLeft: 4,
    },
    messagesList: {
        paddingHorizontal: 12,
        paddingVertical: 16,
        paddingBottom: 100,
    },
    messageContainer: {
        maxWidth: '75%',
        marginVertical: 4,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    myMessage: {
        alignSelf: 'flex-end',
        backgroundColor: '#005C4B',
        borderBottomRightRadius: 2,
    },
    theirMessage: {
        alignSelf: 'flex-start',
        backgroundColor: '#1F2C33',
        borderBottomLeftRadius: 2,
    },
    messageText: {
        fontSize: 15,
        color: '#E9EDEF',
        marginBottom: 4,
    },
    messageTime: {
        fontSize: 11,
        color: '#8696A0',
        alignSelf: 'flex-end',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 120,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#8696A0',
        marginBottom: 6,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#667781',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: '#1F2C33',
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
    iconButton: {
        padding: 8,
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: '#2A3942',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 8,
        fontSize: 16,
        color: '#E9EDEF',
        maxHeight: 100,
        marginHorizontal: 4,
    },
    sendButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#00A884',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 4,
    },
});
