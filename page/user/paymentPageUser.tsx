import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

const PaymentPageUser = ({ navigation, route }: any) => {
  const {
    orderItems = [],
    outlet = 'Ruko Ceger',
    outletAddress = 'Jl. Kelapa dua raya no 157, Bambu Apus, Cipayung',
    deliveryAddress = 'Jl. Masjid Al Khoir no 157, Binamarga, Kelurahan Cipayung',
    addressLabel = 'Rumah',
  } = route?.params || {};

  const [selectedPayment, setSelectedPayment] = useState<string>('qris');

  const paymentMethods = [
    {
      id: 'qris',
      name: 'QRIS',
      subtitle: 'Simpan QR dan bayar',
      icon: require('../../assets/qris.png'),
      bgColor: '#fff',
    },
    {
      id: 'gopay',
      name: 'GoPay',
      subtitle: '5105 **** **** 0505',
      icon: require('../../assets/gopay.png'),
      bgColor: '#00AAD2',
    },
    {
      id: 'credit',
      name: 'Credit card',
      subtitle: '5105 **** **** 0505',
      icon: require('../../assets/mastercard.png'),
      bgColor: '#2D2D2D',
    },
  ];

  const shippingCost = 15000;

  const calculateTotal = () => {
    if (!orderItems || orderItems.length === 0) return 100000 + shippingCost;
    const itemsTotal = orderItems.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );
    return itemsTotal + shippingCost;
  };

  const handlePayment = () => {
    navigation.navigate('BarcodePageUser');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>

        <View style={styles.deliveryInfoSection}>
          <Text style={styles.deliveryOutlet}>{outlet}</Text>

          <View style={styles.deliveryLineGroup}>
            <View style={styles.deliveryDot} />
            <View style={styles.deliveryLine} />
            <View style={styles.deliveryDot} />
          </View>

          <View style={styles.deliveryDestination}>
            <Text style={styles.deliveryTo}>Dikirim ke</Text>
            <Text style={styles.deliveryHome}>{addressLabel}</Text>
            <Text style={styles.deliveryAddress}>{deliveryAddress}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle2}>Pesan</Text>

        <View style={styles.orderList}>
          {orderItems && orderItems.length > 0 ? (
            <>
              {orderItems.map((item: any) => (
                <View key={item.id} style={styles.orderItem}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemQuantity}>x{item.quantity}</Text>
                  <Text style={styles.itemPrice}>
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </Text>
                </View>
              ))}
              <View style={styles.orderItem}>
                <Text style={styles.itemName}>Ongkir</Text>
                <Text style={styles.itemPrice}>
                  Rp {shippingCost.toLocaleString('id-ID')}
                </Text>
              </View>
            </>
          ) : (
            <>
              <View style={styles.orderItem}>
                <Text style={styles.itemName}>Beras 5kg</Text>
                <Text style={styles.itemQuantity}>x1</Text>
                <Text style={styles.itemPrice}>Rp 70.000</Text>
              </View>
              <View style={styles.orderItem}>
                <Text style={styles.itemName}>Ayam 1 Ekor</Text>
                <Text style={styles.itemQuantity}>x1</Text>
                <Text style={styles.itemPrice}>Rp 30.000</Text>
              </View>
              <View style={styles.orderItem}>
                <Text style={styles.itemName}>Ongkir</Text>
                <Text style={styles.itemPrice}>Rp 15.000</Text>
              </View>
            </>
          )}
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>
            Rp {calculateTotal().toLocaleString('id-ID')}
          </Text>
        </View>

        <View style={styles.paymentSection}>
          <View style={styles.paymentHeader}>
            <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Lihat semua</Text>
            </TouchableOpacity>
          </View>

          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentCard,
                { backgroundColor: method.bgColor },
                method.id === 'qris' && styles.paymentCardBorder,
              ]}
              onPress={() => setSelectedPayment(method.id)}
            >
              <View style={styles.paymentLeft}>
                <Image source={method.icon} style={styles.paymentIcon} />
                <View style={styles.paymentTextGroup}>
                  <Text
                    style={[
                      styles.paymentName,
                      method.id !== 'qris' && styles.paymentNameWhite,
                    ]}
                  >
                    {method.name}
                  </Text>
                  <Text
                    style={[
                      styles.paymentSubtitle,
                      method.id !== 'qris' && styles.paymentSubtitleWhite,
                    ]}
                  >
                    {method.subtitle}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.radioOuter,
                  selectedPayment === method.id && styles.radioOuterSelected,
                  method.id !== 'qris' && styles.radioOuterWhite,
                ]}
              >
                {selectedPayment === method.id && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <View style={styles.bottomLeft}>
          <Text style={styles.bottomLabel}>Total</Text>
          <Text style={styles.bottomAmount}>
            Rp {calculateTotal().toLocaleString('id-ID')}
          </Text>
        </View>

        <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
          <Text style={styles.payButtonText}>Bayar Sekarang</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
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
  deliveryInfoSection: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  deliveryOutlet: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  deliveryLineGroup: {
    alignItems: 'flex-start',
    marginLeft: 14,
    marginVertical: 4,
  },
  deliveryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#009145',
  },
  deliveryLine: {
    width: 2,
    height: 30,
    backgroundColor: '#009145',
    marginLeft: 3,
  },
  deliveryDestination: { 
    marginTop: 4 
  },
  deliveryTo: { 
    fontSize: 12, 
    color: '#898A8D', 
    marginBottom: 2 
  },
  deliveryHome: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  deliveryAddress: {
    fontSize: 11,
    color: '#898A8D',
    lineHeight: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle2: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginTop: 20,
    marginBottom: 12,
    marginHorizontal: 20,
  },
  orderList: { 
    marginHorizontal: 20 
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemName: { 
    flex: 2, 
    fontSize: 14, 
    color: '#898A8D' 
  },
  itemQuantity: {
    flex: 1,
    fontSize: 14,
    color: '#898A8D',
    textAlign: 'center',
  },
  itemPrice: {
    flex: 2,
    fontSize: 14,
    fontWeight: '600',
    color: '#898A8D',
    textAlign: 'right',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  totalLabel: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#000' 
  },
  totalAmount: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#000' 
  },
  paymentSection: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 100,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#009145',
  },
  paymentCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  paymentCardBorder: {
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  paymentIcon: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
  },
  paymentTextGroup: { 
    flex: 1 
  },
  paymentName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 2,
  },
  paymentNameWhite: { 
    color: '#fff' 
  },
  paymentSubtitle: {
    fontSize: 13,
    color: '#000',
  },
  paymentSubtitleWhite: { 
    color: '#fff' 
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: { 
    borderColor: '#009145' 
  },
  radioOuterWhite: { 
    borderColor: '#F3F4F6' 
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#009145',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomLeft: { 
    flex: 1 
  },
  bottomLabel: { 
    fontSize: 13, 
    color: '#898A8D', 
    marginBottom: 2 
  },
  bottomAmount: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#009145' 
  },
  payButton: {
    backgroundColor: '#009145',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  payButtonText: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#fff' 
  },
});

export default PaymentPageUser;