import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Plus,
  Minus,
  X,
  Circle,
} from 'lucide-react-native';
import OrderItems from '../../components/orderItems';

const OrderPageUser = ({ navigation }: any) => {
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [orderItems, setOrderItems] = useState([
    {
      id: 1,
      name: 'Beras 5kg',
      price: 70000,
      quantity: 1,
      image: require('../../assets/beras.png'),
    },
    {
      id: 2,
      name: 'Ayam 1 Ekor',
      price: 30000,
      quantity: 1,
      image: require('../../assets/beras.png'),
    },
  ]);

  const outlet = 'Ruko Ceger';
  const outletAddress = 'Jl. Kelapa dua raya no 157, Bambu Apus, Cipayung';
  const deliveryAddress = 'Jl. Masjid Al Khoir no 157, Binamarga, Kelurahan Cipayung';
  const addressLabel = 'Rumah';

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    
    if (orderItems.length === 0) {
      timer = setTimeout(() => navigation.goBack(), 100);
    }
    
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [orderItems, navigation]);

  const updateQuantity = (id: number, delta: number) => {
    setOrderItems(prev => {
      const newItems = prev
        .map(item => {
          if (item.id === id) {
            const newQuantity = item.quantity + delta;
            if (newQuantity <= 0) return null;
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter(item => item !== null) as typeof prev;

      return newItems;
    });
  };

  const calculateTotal = () => {
    return orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handlePayment = () => {
    setShowDeliveryModal(true);
  };

  const navigateToPayment = () => {
    navigation.navigate('PaymentPageUser', {
      deliveryMethod: 'delivery',
      orderItems: orderItems,
      outlet: outlet,
      outletAddress: outletAddress,
      deliveryAddress: deliveryAddress,
      addressLabel: addressLabel,
    });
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
        <Text style={styles.headerTitle}>Konfirmasi Pesanan</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.infoCard}>
          <View style={styles.infoContent}>
            <View style={styles.infoLeft}>
              <Text style={styles.infoLabel}>Outlet: {outlet}</Text>
              <Text style={styles.infoAddress}>
                {outletAddress}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoCard}>
          <View style={styles.infoContent}>
            <View style={styles.infoLeft}>
              <Text style={styles.infoLabel}>Alamat: {addressLabel}</Text>
              <Text style={styles.infoAddress}>
                {deliveryAddress}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Pesan</Text>

        {orderItems.map(item => (
        <OrderItems
          key={item.id}
          item={item}
          updateQuantity={updateQuantity}
        />
        ))}
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>
            Rp {calculateTotal().toLocaleString('id-ID')}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.paymentButton} onPress={handlePayment}>
          <Text style={styles.paymentButtonText}>Pilih Pembayaran</Text>
        </TouchableOpacity>
      </View>

      <Modal
        transparent
        visible={showDeliveryModal}
        animationType="fade"
        onRequestClose={() => setShowDeliveryModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowDeliveryModal(false)}
            >
              <X size={24} color="#009145" />
            </TouchableOpacity>

            <View style={styles.modalContent}>
              <View style={styles.modalRow}>
                <Circle size={48} color="#009145" strokeWidth={3} />
                <View style={styles.modalTextGroup}>
                  <Text style={styles.modalTitle}>Delivery</Text>
                </View>
              </View>

              <View style={styles.deliverySection}>
                <Text style={styles.deliveryOutlet}>{outlet}</Text>

                <View style={styles.deliveryLineContainer}>
                  <View style={styles.deliveryDot} />
                  <View style={styles.deliveryLine} />
                  <View style={styles.deliveryDot} />
                </View>

                <View>
                  <Text style={styles.deliveryTo}>Dikirim ke</Text>
                  <Text style={styles.deliveryHome}>{addressLabel}</Text>
                  <Text style={styles.deliveryAddress}>
                    {deliveryAddress}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowDeliveryModal(false);
                navigateToPayment();
              }}
            >
              <Text style={styles.modalButtonText}>Ya, Sudah Benar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    left: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    paddingHorizontal: 20,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#009145',
  },
  infoContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLeft: {
    flex: 1,
    marginRight: 12,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
    marginBottom: 3,
  },
  infoAddress: {
    fontSize: 11,
    color: '#666',
    lineHeight: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 12,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  itemImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 100,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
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
    borderTopColor: '#E0E0E0',
  },
  paymentButton: {
    backgroundColor: '#009145',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  paymentButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: '70%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  modalClose: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  modalContent: {
    marginBottom: 20,
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  modalTextGroup: {
    flexDirection: 'column',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#009145',
  },
  modalButton: {
    backgroundColor: '#009145',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  deliverySection: {
    width: '100%',
    marginTop: 8,
  },
  deliveryOutlet: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 6,
  },
  deliveryLineContainer: {
    marginVertical: 4,
    marginLeft: 14,
  },
  deliveryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#009145',
  },
  deliveryLine: {
    marginLeft: 3,
    width: 2,
    height: 30,
    backgroundColor: '#009145',
  },
  deliveryTo: {
    fontSize: 13,
    color: '#666',
    marginTop: 8,
  },
  deliveryHome: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  deliveryAddress: {
    fontSize: 11,
    color: '#888',
    lineHeight: 15,
    marginTop: 4,
  },
});

export default OrderPageUser;