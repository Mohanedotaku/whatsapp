import { View, Text, StyleSheet, SafeAreaView } from 'react-native'
import { StatusBar } from 'expo-status-bar';
import React from 'react'

export default function Groups() {
    return (
        <View style={styles.bg}>
            <StatusBar style="light" />
            <SafeAreaView style={styles.safe}>
                <View style={styles.container}>
                    <Text style={styles.headerTitle}>Groups</Text>
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No groups yet</Text>
                        <Text style={styles.emptySubtext}>Create or join groups to see them here</Text>
                    </View>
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
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#E9EDEF',
        paddingTop: 24,
        marginBottom: 20,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 80,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#8696A0',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#667781',
        textAlign: 'center',
    },
});