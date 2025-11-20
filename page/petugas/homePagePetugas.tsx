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
  Wallet,
  Package,
  Users,
  FileText,
  ArrowRight,
  Bell,
  MapPin,
  ListOrdered,
} from 'lucide-react-native';
import BottomNavigation from '../../components/bottomNavigation';
import ProductModal from '../../components/productModal'; 
import CartSummaryBar from '../../components/cartSummary'; 
import { useCart } from '../../context/CartContext'; 

const HomePagePetugas = ({ navigation }: any) => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const { count } = useCart();

  const products = [
    { id: 1, name: 'Beras 5kg', price: 70000, image: require('../../assets/beras.png') },
    { id: 2, name: 'Ayam 1 Ekor', price: 30000, image: require('../../assets/beras.png') },
  ];

  const openProduct = (product: any) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const handleBuy = () => {
    navigation.navigate('OrderPetugas'); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greeting}>Hai, Patricia Clara</Text>
          <Text style={styles.subGreeting}>Petugas</Text>
        </View>
        <TouchableOpacity 
          style={styles.avatar} 
          onPress={() => navigation.navigate("ProfilePagePetugas")}
        >
          <User color="#fff" size={26} />
        </TouchableOpacity>
      </View>

      <View style={styles.locationContainer}>
        <View style={styles.locationTopRow}>
          <View style={styles.leftSide}>
            <Text style={styles.locationLabel}>Toko yang dikelola</Text>

            <View style={styles.locationBottomRow}>
              <MapPin color="#009145" size={16} />
              <Text style={styles.locationText}>Malioboro, Ceger</Text>
            </View>
          </View>

          <View style={styles.iconGroup}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('NotificationPagePetugas')}>
              <Bell color="#fff" size={20} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        <View style={styles.salesBanner}>
          <View style={styles.bannerIconContainer}>
            <Calendar color="#fff" size={20} />
            <Text style={styles.bannerDate}>20/03/24</Text>
          </View>
          <Text style={styles.bannerTitle}>Penjualan meningkat sebanyak 2,3%</Text>
          <TouchableOpacity style={styles.seeButton}>
            <Text style={styles.seeButtonText}>See</Text>
            <ArrowRight color="#009145" size={16} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Wallet color="#009145" size={20} />
              <Text style={styles.statLabel}>Total Saldo</Text>
            </View>
            <Text style={styles.statValue}>Rp. 100.000,00</Text>
            <View style={styles.statChange}>
              <View style={styles.changeTag}>
                <Text style={styles.changeText}>+2,3%</Text>
                <ArrowRight color="#fff" size={14} />
              </View>
              <Text style={styles.vsLastMonth}>vs bulan lalu</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Package color="#009145" size={20} />
              <Text style={styles.statLabel}>Produk Terjual</Text>
            </View>
            <Text style={styles.statValue}>6 Barang</Text>
            <View style={styles.statChange}>
              <View style={styles.changeTag}>
                <Text style={styles.changeText}>+2,3%</Text>
                <ArrowRight color="#fff" size={14} />
              </View>
              <Text style={styles.vsLastMonth}>vs bulan lalu</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>Menu</Text>

          <View style={styles.menuGrid}>
            <TouchableOpacity 
              style={styles.menuCard}
              onPress={() => navigation.navigate('OnlineOrderPage')}
            >
              <View style={styles.menuIconContainer}>
                <ListOrdered color="#009145" size={32} />
              </View>
              <Text style={styles.menuLabel}>List Order</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuCard}
              onPress={() => navigation.navigate('LaporanPage')}
            >
              <View style={styles.menuIconContainer}>
                <FileText color="#009145" size={32} />
              </View>
              <Text style={styles.menuLabel}>Laporan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <ProductModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        product={selectedProduct}
      />

      <CartSummaryBar onPress={handleBuy} />

      <BottomNavigation 
        navigation={navigation} 
        activeRoute="HomePagePetugas" 
        role='petugas'
      />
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
  locationContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  locationTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftSide: { flexDirection: 'column', flex: 1 },
  locationLabel: { fontSize: 13, color: '#868686', fontWeight: '500', marginBottom: 8 },
  locationBottomRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { fontSize: 14, fontWeight: '600', color: '#0F0E0D', marginLeft: 6 },
  iconGroup: { flexDirection: 'row', gap: 12, marginTop: 2 },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  salesBanner: {
    backgroundColor: '#009145',
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
  },
  bannerIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bannerDate: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
    marginLeft: 6,
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  seeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  seeButtonText: {
    color: '#009145',
    fontSize: 13,
    fontWeight: '600',
    marginRight: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 13,
    color: '#868686',
    fontWeight: '500',
    marginLeft: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  statChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  changeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#009145',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  changeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  vsLastMonth: {
    fontSize: 11,
    color: '#868686',
  },
  menuSection: {
    paddingHorizontal: 20,
    marginBottom: 100,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  menuGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  menuCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuIconContainer: {
    width: 64,
    height: 64,
    justifyContent: 'center',
    left: 8,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
});

export default HomePagePetugas;