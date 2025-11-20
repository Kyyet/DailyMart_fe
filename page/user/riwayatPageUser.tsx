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
import { ShoppingBag, ReceiptText, ArrowRight } from 'lucide-react-native';
import BottomNavigation from '../../components/bottomNavigation';

const RiwayatPageUser = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'Transaksi' | 'Aktivitas'>('Transaksi');

  const transaksiData = [
    {
      id: 1,
      outlet: 'DailyMart, Ceger',
      date: '7 September 2025',
      status: 'Selesai',
      amount: 115000,
    },
    {
      id: 2,
      outlet: 'DailyMart, Cipayung',
      date: '5 September 2025',
      status: 'Selesai',
      amount: 85000,
    },
    {
      id: 3,
      outlet: 'DailyMart, Ceger',
      date: '3 September 2025',
      status: 'Dibatalkan',
      amount: 50000,
    },
    {
      id: 4,
      outlet: 'DailyMart, Kelapa Dua',
      date: '1 September 2025',
      status: 'Selesai',
      amount: 150000,
    },
    {
      id: 5,
      outlet: 'DailyMart, Kelapa Dua',
      date: '1 September 2025',
      status: 'Selesai',
      amount: 150000,
    },
    {
      id: 6,
      outlet: 'DailyMart, Kelapa Dua',
      date: '1 September 2025',
      status: 'Selesai',
      amount: 150000,
    },
  ];

  const aktivitasData = [
    {
      id: 1,
      title: 'Pesananmu Dalam Perjalanan',
      subtitle: 'Tiba dalam 20 - 30 menit',
      from: 'DailyMart, Ceger',
      to: 'Jl. Gandaria, Cilangkap',
    },
    {
      id: 2,
      title: 'Menunggu Konfirmasi',
      subtitle: 'Sedang diproses oleh toko',
      from: 'DailyMart, Cipayung',
      to: 'Jl. Masjid Al Khoir, Cipayung',
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Transaksi':
        return (
          <>
            {transaksiData.map((item) => (
              <View key={item.id} style={styles.transactionCard}>
                <View style={styles.transactionHeader}>
                  <View style={styles.iconContainer}>
                    <ShoppingBag color="#009145" size={20} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.transactionTitle}>{item.outlet}</Text>
                    <Text style={styles.transactionDate}>{item.date}</Text>
                  </View>
                  <Text 
                    style={[
                      styles.statusText, 
                      { color: item.status === 'Selesai' ? '#009145' : '#FF4444' }
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>

                <View style={styles.transactionFooter}>
                  <Text style={styles.transactionPrice}>
                    Rp. {item.amount.toLocaleString('id-ID')}
                  </Text>
                  <TouchableOpacity onPress={() => navigation.navigate('StrukPageUser')}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={styles.detailButton}>Lihat Detail </Text>
                      <ArrowRight color="#009145" size={16} />
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        );

      case 'Aktivitas':
        return (
          <>
            {aktivitasData.map((item) => (
              <View key={item.id} style={styles.card}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>

                <View style={styles.locationRow}>
 
                  <View style={styles.locationItem}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={[styles.dot, { backgroundColor: '#009145' }]} />
                      <Text style={styles.locationText}>{item.from}</Text>
                    </View>

                    <Text style={{ width: 60 }} /> 
                  </View>

                  <View style={styles.locationItem}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={[styles.dot, { borderWidth: 1, borderColor: '#009145' }]} />
                      <Text style={styles.locationText}>{item.to}</Text>
                    </View>

                    <TouchableOpacity onPress={() => navigation.navigate('DetailAktivitasPage')}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.seeMoreText}>Lihat </Text>
                        <ArrowRight color="#009145" size={16} />
                      </View>
                    </TouchableOpacity>
                  </View>

                </View>
              </View>
            ))}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.headerFixed}>
        <Text style={styles.pageTitle}>Riwayat</Text>

        <View style={styles.tabContainer}>
          {['Transaksi', 'Aktivitas'].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab as any)}
              style={[
                styles.tabButton,
                activeTab === tab && styles.activeTabButton,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView 
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderContent()}
      </ScrollView>

      <BottomNavigation navigation={navigation} activeRoute="RiwayatPageUser" role='user'/>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  headerFixed: {
    backgroundColor: '#fff',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#fff',
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 16,
    marginBottom: 12,
    paddingHorizontal: 20,
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 7,
    paddingHorizontal: 16,
  },
  tabButton: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 20,
  },
  activeTabButton: {
    backgroundColor: '#009145',
  },
  tabText: {
    color: '#6A6A6A',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#fff',
  },
  contentContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  transactionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F8EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  transactionTitle: {
    fontWeight: '700',
    fontSize: 15,
  },
  transactionDate: {
    fontSize: 12,
    color: '#666',
  },
  statusText: {
    fontWeight: '700',
  },
  transactionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  detailButton: {
    color: '#009145',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontWeight: '700',
    fontSize: 16,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#555',
  },
  locationRow: {
    marginTop: 14,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  receiptLink: {
    alignSelf: 'flex-end',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  locationText: {
    color: '#000',
  },
  seeMoreText: {
    color: '#009145',
    fontWeight: '600',
  },
  receiptCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 2,
  },
  receiptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  receiptTitle: {
    fontWeight: '700',
    fontSize: 15,
  },
  receiptDate: {
    fontSize: 12,
    color: '#888',
  },
  receiptRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  receiptAmount: {
    fontWeight: '600',
    color: '#000',
    marginLeft: 8,
    flex: 1,
  },
  receiptLinkText: {
    color: '#009145',
    fontWeight: '600',
  },
});

export default RiwayatPageUser;