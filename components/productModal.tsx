import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { Minus, Plus, ShoppingCart } from 'lucide-react-native';
import { useCart } from '../context/CartContext'; 

interface ProductModalProps {
  visible: boolean;
  onClose: () => void;
  product: any;
}

const ProductModal: React.FC<ProductModalProps> = ({ visible, onClose, product }) => {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart(); 

  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 220,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  useEffect(() => {
    if (product) setQty(1);
  }, [product]);

  const closeSlide = () => {
    Animated.timing(slideAnim, {
      toValue: 300,
      duration: 180,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(onClose);
  };

  if (!product) return null;

  const increase = () => setQty(q => q + 1);
  const decrease = () => setQty(q => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    const numericPrice =
      typeof product.price === 'string'
        ? parseInt(product.price.replace(/[^0-9]/g, ''))
        : product.price || 0;

    addItem(numericPrice, qty);
    closeSlide();
  };

  const handleAddToCartPage = () => {
    const numericPrice =
      typeof product.price === 'string'
        ? parseInt(product.price.replace(/[^0-9]/g, ''))
        : product.price || 0;

    addItem(numericPrice, qty); 
    closeSlide();
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={closeSlide} />

      <Animated.View style={[styles.modalBox, { transform: [{ translateY: slideAnim }] }]}>
        <Image source={product.image} style={styles.productImage} />
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>
          {typeof product.price === 'number'
            ? `Rp ${product.price.toLocaleString('id-ID')}`
            : product.price}
        </Text>

        <View style={styles.qtyHeaderRow}>
          <Text style={styles.label}>Jumlah</Text>

          <View style={styles.qtyControls}>
            <TouchableOpacity style={styles.qtyBtn} onPress={decrease}>
              <Minus size={20} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.qtyText}>{qty}</Text>

            <TouchableOpacity style={styles.qtyBtn} onPress={increase}>
              <Plus size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.iconButton} onPress={handleAddToCartPage}>
            <ShoppingCart color="#fff" size={22} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
            <Text style={styles.addButtonText}>Beli Sekarang</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  modalBox: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  productImage: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
    marginBottom: 18,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#009145',
    marginBottom: 22,
  },
  qtyHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  label: { fontSize: 14, fontWeight: '600', color: '#444' },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  qtyBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 20,
    fontWeight: '700',
    width: 36,
    textAlign: 'center',
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 56,
    height: 56,
    backgroundColor: '#009145',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    flex: 1,
    backgroundColor: '#009145',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ProductModal;
