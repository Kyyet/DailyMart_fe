import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

const DetailTransaksiPage = ({ navigation, route }: any) => {
  const { from } = route?.params || {};

  const transactionData = {
    id: '#01',
    createdBy: 'Patricia (petugas)',
    paymentMethod: 'Bayar Langsung',
    customerName: 'Salmah Nadya',
    transactionDate: '20/02/2026 23:18:28',
    items: [
      { name: 'Beras 5kg', quantity: 1, price: 30000 },
      { name: 'Ayam 1 Ekor', quantity: 1, price: 30000 },
    ],
    total: 60000,
    paid: 100000,
    change: 40000,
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
        <Text style={styles.headerTitle}>Transaksi {transactionData.id}</Text>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rincian Transaksi</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Dibuat oleh</Text>
            <Text style={styles.infoValue}>{transactionData.createdBy}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Metode Pembayaran</Text>
            <Text style={styles.infoValue}>{transactionData.paymentMethod}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nama Pelanggan</Text>
            <Text style={styles.infoValue}>{transactionData.customerName}</Text>
          </View>

          <View style={[styles.infoRow, styles.infoRowLast]}>
            <Text style={styles.infoLabel}>Tanggal Transaksi</Text>
            <Text style={styles.infoValue}>{transactionData.transactionDate}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Detail Transaksi</Text>
          
          {transactionData.items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.itemLeft}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemQty}>Qty : {item.quantity} Produk</Text>
              </View>
              <Text style={styles.itemPrice}>Rp. {item.price.toLocaleString('id-ID')}</Text>
            </View>
          ))}
        </View>

        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total</Text>
            <Text style={styles.summaryValue}>Rp. {transactionData.total.toLocaleString('id-ID')}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Dibayar</Text>
            <Text style={styles.summaryValue}>Rp. {transactionData.paid.toLocaleString('id-ID')}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Kembalian</Text>
            <Text style={styles.summaryValue}>Rp. {transactionData.change.toLocaleString('id-ID')}</Text>
          </View>
        </View>
      </ScrollView>
      
      <View style={styles.bottomContainer}>
        <TouchableOpacity 
            style={styles.receiptButton}
            onPress={() => navigation.navigate('StrukPagePetugas', {
            transactionId: transactionData.id,
            transactionData: transactionData,
            from: from || "DetailTransaksiPage"
            })}
        >
            <Text style={styles.receiptButtonText}>Lihat Struck</Text>
        </TouchableOpacity>
        </View>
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
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    position: 'absolute',
    left: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 4,
  },
  infoRowLast: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 12,
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: '#000',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 6,
  },
  itemLeft: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  itemQty: {
    fontSize: 13,
    color: '#666',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
    marginLeft: 12,
  },
  summarySection: {
    marginTop: 4,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#000',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 15,
    color: '#000',
    fontWeight: '700',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  receiptButton: {
    backgroundColor: '#009145',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  receiptButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});

export default DetailTransaksiPage;