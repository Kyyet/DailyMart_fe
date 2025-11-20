import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';

interface CartSummaryProps {
  onPress?: () => void;
}

const CartSummaryBar: React.FC<CartSummaryProps> = ({ onPress }) => {
  const { total, count } = useCart();

  if (count === 0) return null;

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>Total :</Text>
        <Text style={styles.total}>Rp. {total.toLocaleString('id-ID')}</Text>
      </View>

      <TouchableOpacity style={styles.buyButton} onPress={onPress}>
        <Text style={styles.buyText}>Beli ({count})</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 115,
    left: 20,
    right: 20,
    backgroundColor: '#009145',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 8,
  },
  label: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.8,
  },
  total: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  buyButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  buyText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#009145',
  },
});

export default CartSummaryBar;