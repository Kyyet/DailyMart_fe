import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Modal,
  Image,
  TextInput,
  PanResponder,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Send, ChevronRight } from 'lucide-react-native';

const DetailOrderPage = ({ navigation }: any) => {
  const [showModal, setShowModal] = useState(false);
  const [statusText, setStatusText] = useState('');

  const orderItems = [
    { id: 1, name: 'Beras 5kg', quantity: 1, price: 70000 },
    { id: 2, name: 'Ayam 1 Ekor', quantity: 1, price: 30000 },
  ];

  const totalPrice = orderItems.reduce((sum, item) => sum + item.price, 0);

  const formatPrice = (price: number) =>
    `Rp. ${price.toLocaleString('id-ID')}`;

  const resetSlider = () => {
    Animated.spring(slideX, {
        toValue: 0,
        useNativeDriver: false,
    }).start();
  };

  const handleConfirmOrder = () => {
    setShowModal(true);
  };

  const handleProceedOrder = () => {
    setShowModal(false);
    resetSlider();    
    navigation.navigate('HomePageDriver');
  };

  const handleCancelModal = () => {
    setShowModal(false);
    resetSlider();    
  };

  const sliderWidth = 330;
  const knobSize = 50;
  const maxSlide = sliderWidth - knobSize - 10;

  const slideX = useRef(new Animated.Value(0)).current;

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gesture) => {
      if (gesture.dx >= 0 && gesture.dx <= maxSlide) {
        slideX.setValue(gesture.dx);
      }
    },
    onPanResponderRelease: (_, gesture) => {
      if (gesture.dx > maxSlide - 20) {
        Animated.timing(slideX, {
          toValue: maxSlide,
          duration: 150,
          useNativeDriver: false,
        }).start(() => handleConfirmOrder());
      } else {
        Animated.spring(slideX, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      }
    },
  });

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

        <View style={styles.section}>
          <Text style={styles.updateLabel}>Update Status Pesanan</Text>

          <View style={styles.updateRow}>
            <TextInput
              style={styles.updateInput}
              placeholder="Update Status.."
              placeholderTextColor="#999"
              value={statusText}
              onChangeText={setStatusText}
            />

            <TouchableOpacity style={styles.sendButton}>
              <Text style={styles.sendText}>Kirim</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 150 }} />
      </ScrollView>

      <View style={styles.sliderContainer}>
        <View style={styles.sliderTrack}>
          <Text style={styles.sliderText}>Geser untuk Selesaikan</Text>

          <Animated.View
            {...panResponder.panHandlers}
            style={[
              styles.sliderKnob,
              { transform: [{ translateX: slideX }] },
            ]}
          >
            <ChevronRight size={28} color="#009145" />
          </Animated.View>
        </View>
      </View>

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Konfirmasi Pesanan</Text>

            <Image
              source={require('../../assets/payment.png')}
              style={styles.modalImage}
            />

            <Text style={styles.modalDescription}>
              Transaksi dilakukan kepada pelanggan dengan nominal
              {' '}
              <Text style={styles.modalAmountHighlight}>
                {formatPrice(totalPrice)}
              </Text>
            </Text>

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={handleCancelModal}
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
  container: { flex: 1, backgroundColor: '#fff' },
  scrollView: { flex: 1 },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'relative',
  },
  backButton: { position: 'absolute', left: 20 , top:17},
  headerTitle: { fontSize: 20, fontWeight: '700' },

  section: { paddingHorizontal: 20, marginTop: 16 },
  sectionLabel: { fontSize: 13, marginBottom: 8, fontWeight: '500' },

  infoCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    padding: 12,
    borderRadius: 16,
  },
  infoText: { fontSize: 14, fontWeight: '500' },

  rowSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  halfSection: { flex: 1 },

  addressCard: {
    borderWidth: 1,
    borderColor: '#f3f4f6',
    padding: 16,
    borderRadius: 16,
    elevation: 2,
    backgroundColor: '#fff',
  },
  addressText: { fontSize: 14, lineHeight: 20 },

  itemsTitle: { fontSize: 16, fontWeight: '700', marginBottom: 16 },
  itemRow: { flexDirection: 'row', marginBottom: 12 },
  itemName: { flex: 1, fontSize: 14 },
  itemQuantity: { marginRight: 20 },
  itemPrice: { width: 90, textAlign: 'right', fontWeight: '600' },

  updateLabel: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  updateRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  updateInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#009145',
    borderRadius: 20,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#009145',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  sendText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  sliderContainer: {
    position: 'absolute',
    bottom: 25,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  sliderTrack: {
    width: 350,
    height: 60,
    backgroundColor: '#009145',
    borderRadius: 40,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  sliderText: {
    position: 'absolute',
    alignSelf: 'center',
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  sliderKnob: {
    width: 50,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '80%',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  modalImage: { width: 100, height: 100, marginVertical: 12 },
  modalDescription: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: 14,
  },
  modalAmountHighlight: {
    color: '#009145',
    fontWeight: '700',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginTop: 10,
  },
  modalCancelButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#eee',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalCancelText: { color: '#555', fontWeight: '600' },
  modalConfirmButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#009145',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalConfirmText: { color: '#fff', fontWeight: '600' },
});

export default DetailOrderPage;