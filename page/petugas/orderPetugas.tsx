import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  Modal,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, User, Edit2, X } from 'lucide-react-native';
import OrderItems from '../../components/orderItems';

const OrderPetugas = ({ navigation }: any) => {
  const [selectedPayment, setSelectedPayment] = useState<'cash' | 'noncash'>('cash');
  const [cashAmount, setCashAmount] = useState('100000');
  const [changeAmount, setChangeAmount] = useState('40000');
  const [selectedQuickCash, setSelectedQuickCash] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [customerName, setCustomerName] = useState('Patricia Ciara');
  const [isEditingCustomer, setIsEditingCustomer] = useState(false);

  const [orderItems, setOrderItems] = useState([
    {
      id: 1,
      name: 'Beras 5kg',
      price: 30000,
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

  const quickCashOptions = [5000, 10000, 20000, 50000, 100000];

  useEffect(() => {
    const total = calculateTotal();
    const cash = parseInt(cashAmount.replace(/\./g, '')) || 0;
    const change = cash - total;
    setChangeAmount(change > 0 ? change.toString() : '0');
  }, [cashAmount, orderItems]);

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

  const handleQuickCash = (amount: number) => {
    setSelectedQuickCash(amount);
    const total = calculateTotal();
    const newCashAmount = (total + amount).toString();
    setCashAmount(newCashAmount);
  };

  const handleConfirmPayment = () => {
    setShowModal(true);
  };

  const handleProceedPayment = () => {
    setShowModal(false);
    if (selectedPayment === 'cash') {
      navigation.navigate('DetailTransaksiPage', {
        orderItems: orderItems,
        customerName: customerName,
        paymentMethod: 'cash',
        cashAmount: cashAmount,
        changeAmount: changeAmount,
        total: calculateTotal(),
      });
    } else {
      navigation.navigate('BarcodePagePetugas', {
        orderItems: orderItems,
        customerName: customerName,
        paymentMethod: 'noncash',
        total: calculateTotal(),
      });
    }
  };

  const formatCurrency = (value: string) => {
    const number = parseInt(value.replace(/\./g, '')) || 0;
    return number.toLocaleString('id-ID');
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
        <Text style={styles.headerTitle}>
          Total Rp. {calculateTotal().toLocaleString('id-ID')}
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.customerCard}>
          <View style={styles.customerAvatar}>
            <User size={24} color="#fff" />
          </View>
          {isEditingCustomer ? (
            <TextInput
              style={styles.customerInput}
              value={customerName}
              onChangeText={setCustomerName}
              onBlur={() => setIsEditingCustomer(false)}
              autoFocus
              placeholder="Nama Pelanggan"
            />
          ) : (
            <Text style={styles.customerName}>{customerName}</Text>
          )}
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => setIsEditingCustomer(true)}
          >
            <Edit2 size={18} color="#000" />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Metode Pembayaran</Text>

        <View style={styles.paymentToggle}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              selectedPayment === 'cash' && styles.toggleButtonActive,
              { marginRight: 12 },
            ]}
            onPress={() => setSelectedPayment('cash')}
          >
            <Text
              style={[
                styles.toggleButtonText,
                selectedPayment === 'cash' && styles.toggleButtonTextActive,
              ]}
            >
              Tunai
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              selectedPayment === 'noncash' && styles.toggleButtonActive,
            ]}
            onPress={() => setSelectedPayment('noncash')}
          >
            <Text
              style={[
                styles.toggleButtonText,
                selectedPayment === 'noncash' && styles.toggleButtonTextActive,
              ]}
            >
              Non Tunai
            </Text>
          </TouchableOpacity>
        </View>

        {selectedPayment === 'cash' && (
          <>
            <View style={styles.amountSection}>
              <View style={{ flex: 1 }}>
                <Text style={styles.amountLabel}>Jumlah Uang</Text>
                <View style={styles.amountCard}>
                  <Text style={styles.amountValue}>
                    Rp. {formatCurrency(cashAmount)}
                  </Text>
                </View>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.amountLabel}>Kembalian</Text>
                <View style={styles.amountCard}>
                  <Text style={styles.amountValue}>
                    Rp. {formatCurrency(changeAmount)}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.passButton}>
              <Text style={styles.passButtonText}>Uang pas</Text>
            </TouchableOpacity>

            <View style={styles.quickCashGrid}>
              {quickCashOptions.map(amount => (
                <TouchableOpacity
                  key={amount}
                  style={styles.quickCashButton}
                  onPress={() => handleQuickCash(amount)}
                >
                  <Text style={styles.quickCashText}>
                    Rp. {amount.toLocaleString('id-ID')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        <Text style={styles.sectionTitle}>Transaksi Produk</Text>

        {orderItems.map(item => (
          <OrderItems key={item.id} item={item} updateQuantity={updateQuantity} />
        ))}

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>
            Rp. {calculateTotal().toLocaleString('id-ID')}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmPayment}>
          <Text style={styles.confirmButtonText}>Konfirmasi Pembayaran</Text>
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
                Rp. {calculateTotal().toLocaleString('id-ID')}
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
                onPress={handleProceedPayment}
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  customerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    height: 55,
    paddingHorizontal: 12,
    marginHorizontal: 20,
    marginTop: 8,
    elevation: 2,
  },
  customerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  customerName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
    marginLeft: 12,
  },
  customerInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
    marginLeft: 12,
    paddingVertical: 4,
  },
  editButton: {
    padding: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  paymentToggle: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#009145',
  },
  toggleButtonActive: {
    backgroundColor: '#009145',
  },
  toggleButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#009145',
  },
  toggleButtonTextActive: {
    color: '#fff',
  },
  amountSection: {
    flexDirection: 'row',
    marginHorizontal: 20,
    gap: 12,
    marginBottom: 12,
  },
  amountLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  amountCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  amountValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  passButton: {
    backgroundColor: '#009145',
    marginHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
  },
  passButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  quickCashGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 20,
    gap: 12,
    marginBottom: 8,
  },
  quickCashButton: {
    width: '47%',
    backgroundColor: '#F3F4F6',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  quickCashText: {
    fontSize: 14,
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
  confirmButton: {
    backgroundColor: '#009145',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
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

export default OrderPetugas;