import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import ViewShot from 'react-native-view-shot';
import { saveImageToGallery } from '../../utils/download';

const StrukPageUser = ({ navigation, route }: any) => {
  const { totalAmount = 100000, from = "" } = route?.params || {};
  const viewShotRef = useRef<any>(null);

  const handleBack = () => {
    if (from === "BarcodePageUser") {
      navigation.navigate("HomePageUser");
    } else {
      navigation.goBack();
    }
  };

  const handleDownload = async () => {
    try {
      const uri = await viewShotRef.current.capture();
      await saveImageToGallery(uri);
    } catch (error) {
      console.error('Error capturing receipt:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack} 
        >
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Struk</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ViewShot 
          ref={viewShotRef} 
          options={{ 
            format: 'png', 
            quality: 1.0,
            result: 'tmpfile'
          }}
          style={{ backgroundColor: '#fff' }}
        >
          <View style={styles.card}>
            <Image
              source={require('../../assets/dailyMart_green_nontext.png')}
              style={styles.logo}
            />
            <Text style={styles.storeName}>DailyMart</Text>
            <Text style={styles.storeAddress}>
              Jl. Cikarang, Rt. 2 / Rw. 3 Kel. Pasar Rebo,{"\n"}Kec. Cipayung, Jakarta Timur
            </Text>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Dibuat oleh</Text>
              <Text style={styles.infoValue}>Anisa</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Metode Pembayaran</Text>
              <Text style={styles.infoValue}>QRIS</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Nama Pelanggan</Text>
              <Text style={styles.infoValue}>Patricia</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Tanggal Transaksi</Text>
              <Text style={styles.infoValue}>20/02/2026 23:18:28</Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Detail Transaksi</Text>

            <View style={styles.itemRow}>
              <View style={styles.itemLeft}>
                <Text style={styles.itemName}>Beras 5kg</Text>
                <Text style={styles.itemQty}>Qty : 1 Produk</Text>
              </View>
              <Text style={styles.itemPrice}>Rp. 70.000</Text>
            </View>

            <View style={styles.itemRow}>
              <View style={styles.itemLeft}>
                <Text style={styles.itemName}>Ayam 1 Ekor</Text>
                <Text style={styles.itemQty}>Qty : 1 Produk</Text>
              </View>
              <Text style={styles.itemPrice}>Rp. 30.000</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Total</Text>
              <Text style={styles.infoValue}>Rp. 100.000</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Pembayaran</Text>
              <Text style={styles.infoValue}>Rp. 100.000</Text>
            </View>

            <View style={styles.thankSection}>
              <Text style={styles.thankText}>Terima kasih</Text>
            </View>
          </View>
        </ViewShot>

        <TouchableOpacity 
          style={styles.downloadButton}
          onPress={handleDownload}
        >
          <Text style={styles.downloadText}>Download Struk</Text>
        </TouchableOpacity>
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
  },
  backButton: { 
    position: 'absolute', 
    left: 20 
  },
  headerTitle: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: '#000' 
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 30, 
    paddingHorizontal: 20, 
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    alignItems: 'center',
  },
  logo: {
    width: 60, 
    height: 60,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  storeName: {
    fontSize: 20, 
    fontWeight: '700',
    color: '#000',
  },
  storeAddress: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    alignSelf: 'stretch',
    marginVertical: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
    alignSelf: 'flex-start',
    marginLeft: '5%',
    marginBottom: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 10,
  },
  itemLeft: { 
    flex: 1 
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  itemQty: {
    fontSize: 12,
    color: '#888',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  thankSection: {
    alignItems: 'center',
    marginTop: 14,
  },
  thankText: {
    fontSize: 16, 
    fontWeight: '700',
    color: '#009145',
  },
  downloadButton: {
    backgroundColor: '#009145',
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 50,
    paddingVertical: 16, 
    borderRadius: 14,
    alignItems: 'center',
  },
  downloadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default StrukPageUser;