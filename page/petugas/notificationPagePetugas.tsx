import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
    import { ArrowLeft, ChevronRight } from 'lucide-react-native';

const NotificationPagePetugas = ({ navigation }: any) => {
    const [notifications] = useState([
        {
            id: 1,
            title: 'Stock Habis!',
            message: 'Barang dengan nama Beras 5kg, memiliki sisa stock 1. Segera Restock!',
            productName: 'Beras 5kg',
            read: false,
            date: '2024-01-15',
        },
        {
            id: 2,
            title: 'Pesanan Baru',
            message: 'Ada pesanan baru dari pelanggan. Silakan cek detail pesanan.',
            read: false,
            date: '2024-01-15',
        },
        {
            id: 3,
            title: 'Pembayaran Berhasil',
            message: 'Pembayaran untuk pesanan #12345 telah berhasil diproses.',
            read: true,
            date: '2024-01-14',
        },
        {
            id: 4,
            title: 'Stock Habis!',
            message: 'Barang dengan nama Minyak Goreng, memiliki sisa stock 2. Segera Restock!',
            productName: 'Minyak Goreng',
            read: true,
            date: '2024-01-14',
        },
    ]);

    const handleNotificationPress = (notification: any) => {
        if (notification.productName) {
            console.log('Navigate to product:', notification.productName);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <ArrowLeft size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notif</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                {notifications.map((notification) => (
                    <TouchableOpacity
                        key={notification.id}
                        style={[
                            styles.notificationCard,
                            !notification.read && styles.notificationUnread,
                        ]}
                        onPress={() => handleNotificationPress(notification)}
                    >
                        <View style={styles.notificationContent}>
                            <Text style={styles.notificationTitle}>
                                {notification.title}
                            </Text>
                            <Text style={styles.notificationMessage}>
                                {notification.message}
                            </Text>
                            {notification.productName && (
                                <TouchableOpacity style={styles.productLink}>
                                    <Text style={styles.productLinkText}>
                                        Lihat Produk
                                    </Text>
                                    <ChevronRight size={16} color="#009145" />
                                </TouchableOpacity>
                            )}
                        </View>
                        {!notification.read && <View style={styles.unreadDot} />}
                    </TouchableOpacity>
                ))}

                {notifications.length === 0 && (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Tidak ada notifikasi</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        backgroundColor: '#fff',
    },
    backButton: {
        position: 'absolute',
        left: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000',
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    notificationCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        position: 'relative',
    },
    notificationUnread: {
        backgroundColor: '#F0FDF4',
        borderColor: '#009145',
    },
    notificationContent: {
        flex: 1,
        paddingRight: 20,
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
        marginBottom: 6,
    },
    notificationMessage: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    productLink: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 4,
    },
    productLinkText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#009145',
    },
    unreadDot: {
        position: 'absolute',
        top: 16,
        right: 16,
        width: 8,
        height: 8,
        borderRadius: 16,
        backgroundColor: '#009145',
    },
    emptyContainer: {
        paddingVertical: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#777',
        textAlign: 'center',
    },
});

export default NotificationPagePetugas;