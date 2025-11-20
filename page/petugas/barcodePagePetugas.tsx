import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Check } from 'lucide-react-native';

const BarcodePagePetugas = ({ navigation, route }: any) => {
  const { totalAmount = 115000 } = route?.params || {};
  
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [redirectTimer, setRedirectTimer] = useState(3);

  useEffect(() => {
    const successTimer = setTimeout(() => {
      setShowSuccessModal(true);
    }, 10000);

    return () => clearTimeout(successTimer);
  }, []);

  useEffect(() => {
    let countdownTimer: ReturnType<typeof setInterval>;

    if (showSuccessModal) {
        countdownTimer = setInterval(() => {
        setRedirectTimer((prev) => (prev > 0 ? prev - 1 : prev));
        }, 1000);
    }

    return () => {
        if (countdownTimer) clearInterval(countdownTimer);
    };
    }, [showSuccessModal]);

    useEffect(() => {
    if (redirectTimer === 0 && showSuccessModal) {
        navigation.replace('StrukPagePetugas', { ...route?.params, from: 'BarcodePagePetugas' } );
    }
    }, [redirectTimer, showSuccessModal, navigation, route]);


  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel}>
          <X size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pembayaran QRIS</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalAmount}>
          Rp. {totalAmount.toLocaleString('id-ID')}
        </Text>

          <Image
            source={require('../../assets/barcode.png')}
            style={styles.qrCode}
            resizeMode="contain"
          />
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Batalkan</Text>
        </TouchableOpacity>
      </View>

      <Modal
        transparent
        visible={showSuccessModal}
        animationType="fade"
        onRequestClose={() => {}}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.successIcon}>
              <Check size={48} color="#fff" strokeWidth={3} />
            </View>

            <Text style={styles.modalTitle}>Pembayaran Berhasil</Text>
            <Text style={styles.modalSubtitle}>
              Pembayaran kamu sukses.{'\n'}
              A receipt for this purchase has{'\n'}
              been sent to your email.
            </Text>

            <Text style={styles.redirectText}>
              Redirect dalam {redirectTimer} detik...
            </Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#009145',
    marginBottom: 30,
  },
  qrCode: {
    width: 400,
    height: 400,
    marginTop: 20
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
  },
  cancelButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E53935',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E53935',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: '70%',
    maxWidth: 280,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#009145',
    marginBottom: 12,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  redirectText: {
    fontSize: 13,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default BarcodePagePetugas;