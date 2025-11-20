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
import {
  User,
  Calendar,
  Bell,
  ArrowRight,
} from 'lucide-react-native';
import BottomNavigation from '../../components/bottomNavigation';

const HomePageDriver = ({ navigation }: any) => {
  const [selectedDate, setSelectedDate] = useState('20/02/2026');

  const deliveries = [
    {
      id: 1,
      name: 'Victoria Blessy',
      address: 'Jl. Sutoyo, Malioboro',
      phone: '089939295527',
      orderDate: '23/03/2024 23.59',
    },
    {
      id: 2,
      name: 'Victoria Blessy',
      address: 'Jl. Sutoyo, Malioboro',
      phone: '089939295527',
      orderDate: '23/03/2024 23.59',
    },
    {
      id: 3,
      name: 'Victoria Blessy',
      address: 'Jl. Sutoyo, Malioboro',
      phone: '089939295527',
      orderDate: '23/03/2024 23.59',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Hai, Patricia Clara</Text>
            <Text style={styles.subGreeting}>Driver</Text>
          </View>
          <TouchableOpacity
            style={styles.avatar}
            onPress={() => navigation.navigate("ProfilePageDriver")}
          >
            <User color="#fff" size={26} />
          </TouchableOpacity>
        </View>
        
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>Tanggal</Text>

          <View style={styles.dateCard}>
            <View style={styles.dateIconContainer}>
              <Calendar color="#fff" size={20} />
            </View>
            <Text style={styles.dateText}>{selectedDate}</Text>
          </View>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => navigation.navigate('NotificationPageDriver')}
          >
            <Bell color="#fff" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.deliverySection}>
          <Text style={styles.deliveryTitle}>Pesanan yang diantar hari ini :</Text>

          {deliveries.map((delivery) => (
            <View key={delivery.id} style={styles.deliveryCard}>
              <Text style={styles.customerName}>{delivery.name}</Text>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Alamat</Text>
                <Text style={styles.infoValue}>: {delivery.address}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>No. Telp</Text>
                <Text style={styles.infoValue}>: {delivery.phone}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Tanggal Pesan</Text>
                <Text style={styles.infoValue}>: {delivery.orderDate}</Text>
              </View>

              <TouchableOpacity style={styles.inlineDetailButton} onPress={() => {navigation.navigate('DetailOrderPage')}}>
                <Text style={styles.inlineDetailText}>Lihat Detail</Text>
                <View style={styles.inlineArrowCircle}>
                  <ArrowRight color="#fff" size={16} />
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNavigation navigation={navigation} activeRoute="HomePageDriver" role="driver" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  scrollView: {
    flex: 1
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flex: 1
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4
  },
  subGreeting: {
    fontSize: 13,
    color: '#0F0E0D'
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 10,
    position: 'relative',
  },
  dateLabel: {
    fontSize: 13,
    color: '#868686',
    fontWeight: '500',
    marginBottom: 10,
  },
  dateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
    marginRight: 60,
    elevation: 2, 
  },
  dateIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F0E0D'
  },
  notificationButton: {
    position: 'absolute',
    right: 20,
    top: 34,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliverySection: {
    paddingHorizontal: 20,
  },
  deliveryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  deliveryCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fff',
    marginBottom: 12,
    elevation: 2,
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 6,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 13,
    color: '#000',
    width: 110,
  },
  infoValue: {
    fontSize: 13,
    color: '#000',
  },
  inlineDetailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  inlineDetailText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
    marginRight: 6,
  },
  inlineArrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomePageDriver;
