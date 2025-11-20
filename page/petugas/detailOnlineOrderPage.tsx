import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Modal,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  User,
  ChevronDown,
} from 'lucide-react-native';

const OnlineOrderDetailPage = ({ navigation }: any) => {
  const [selectedCourier, setSelectedCourier] = useState('ajijar');
  const [showCourierDropdown, setShowCourierDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const orderItems = [
    {
      id: 1,
      name: 'Beras 5kg',
      quantity: 1,
      price: 70000,
    },
    {
      id: 2,
      name: 'Ayam1 Ekor',
      quantity: 1,
      price: 30000,
    },
  ];

  const couriers = [
    'Neyaneyo',
    'yotyotyodiyot',
  ];

  const totalPrice = orderItems.reduce((sum, item) => sum + item.price, 0);

  const formatPrice = (price: number) => {
    return `Rp. ${price.toLocaleString('id-ID')}`;
  };

  const handleConfirmOrder = () => {
    setShowModal(true);
  };

  const handleProceedOrder = () => {
    setShowModal(false);
    navigation.navigate('DetailTransaksiPage')
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail Transaksi Online</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Nama Pesanan</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>Victoria Blessy</Text>
          </View>
        </View>

        <View style={styles.rowSection}>
          <View style={styles.halfSection}>
            <Text style={styles.sectionLabel}>No. Telepon</Text>
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>08992055273</Text>
            </View>
          </View>

          <View style={styles.halfSection}>
            <Text style={styles.sectionLabel}>Total Harga</Text>
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>{formatPrice(totalPrice)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Alamat</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addressText}>
              Jl. Raya Cilangkap Gg. Masjid Al Khoir No.157
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.itemsTitle}>Barang yang Dikirim</Text>
          
          {orderItems.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQuantity}>x{item.quantity}</Text>
              <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.courierSection}>
          <View style={styles.courierRow}>
            <Text style={styles.courierLabel}>Pilih Kurir :</Text>
            
            <View style={styles.courierContainer}>
              <TouchableOpacity
                style={styles.courierSelector}
                onPress={() => setShowCourierDropdown(!showCourierDropdown)}
              >
                <View style={styles.courierIconContainer}>
                  <User color="#fff" size={20} />
                </View>
                <Text style={styles.courierName}>{selectedCourier}</Text>
                <ChevronDown 
                  color="#666" 
                  size={20} 
                  style={[
                    styles.chevronIcon,
                    showCourierDropdown && styles.chevronRotated
                  ]} 
                />
              </TouchableOpacity>

              {showCourierDropdown && (
                <View style={styles.dropdownList}>
                  {couriers.map((courier, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.dropdownItem,
                        selectedCourier === courier && styles.dropdownItemSelected,
                      ]}
                      onPress={() => {
                        setSelectedCourier(courier);
                        setShowCourierDropdown(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.dropdownItemText,
                          selectedCourier === courier && styles.dropdownItemTextSelected,
                        ]}
                      >
                        {courier}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirmOrder}
        >
          <Text style={styles.confirmButtonText}>Konfirmasi Pesanan</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Konfirmasi Pesanan</Text>

            <View style={styles.modalImageContainer}>
              <Image
                source={require('../../assets/payment.png')} 
                style={styles.modalImage}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.modalDescription}>
              Transaksi dilakukan kepada pelanggan dengan nominal{' '}
              <Text style={styles.modalAmountHighlight}>
                {formatPrice(totalPrice)}
              </Text>
            </Text>

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.modalCancelText}>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalConfirmButton}
                onPress={handleProceedOrder}
              >
                <Text style={styles.modalConfirmText}>Lanjutkan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  scrollView: {
    flex: 1,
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
  section: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  sectionLabel: {
    fontSize: 13,
    color: '#000',
    fontWeight: '500',
    marginBottom: 8,
  },
  infoCard: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  infoText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  rowSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  halfSection: {
    flex: 1,
  },
  addressCard: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    minHeight: 70,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    elevation: 2,
  },
  addressText: {
    fontSize: 14,
    color: '#000',
    lineHeight: 20,
  },
  itemsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemName: {
    fontSize: 14,
    color: '#000',
    flex: 1,
  },
  itemQuantity: {
    fontSize: 14,
    color: '#000',
    marginRight: 24,
  },
  itemPrice: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
    minWidth: 100,
    textAlign: 'right',
  },
  courierSection: {
    paddingHorizontal: 20,
    marginTop: 28,
  },
  courierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  courierLabel: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  courierContainer: {
    position: 'relative',
    flex: 1,
  },
  courierSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    elevation: 2,
  },
  courierIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  courierName: {
    flex: 1,
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  chevronIcon: {
    marginLeft: 8,
  },
  chevronRotated: {
    transform: [{ rotate: '180deg' }],
  },
  dropdownList: {
    position: 'absolute',
    top: 56,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#fff',
    zIndex: 999,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  dropdownItemSelected: {
    backgroundColor: '#00914522',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#000',
  },
  dropdownItemTextSelected: {
    fontWeight: '700',
    color: '#009145',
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
    borderTopColor: '#E8E8E8',
  },
  confirmButton: {
    backgroundColor: '#009145',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '85%',
    maxWidth: 340,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },
  modalImageContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  modalImage: {
    width: 100,
    height: 100,
  },
  modalDescription: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  modalAmountHighlight: {
    color: '#009145',
    fontWeight: '700',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  modalCancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  modalCancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  modalConfirmButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#009145',
  },
  modalConfirmText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
});

export default OnlineOrderDetailPage;