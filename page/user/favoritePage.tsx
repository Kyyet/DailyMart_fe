import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';

import BottomNavigation from '../../components/bottomNavigation';
import ProductModal from '../../components/productModal';
import ProductCard from '../../components/productCard';

const FavoritePage = ({ navigation }: any) => {
  const [favorites, setFavorites] = useState([
    { id: 1, name: 'Beras 5kg', price: 70000, image: require('../../assets/beras.png') },
    { id: 2, name: 'Ayam 1 Ekor', price: 30000, image: require('../../assets/beras.png') },
  ]);

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openProduct = (item: any) => {
    setSelectedProduct(item);
    setModalVisible(true);
  };

  const removeFavorite = (itemId: number) => {
    setFavorites(prev => prev.filter(item => item.id !== itemId));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Daftar Belanja Favorit</Text>

        {favorites.length > 0 ? (
          <View style={styles.productGrid}>
            {favorites.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={true}
                onToggleFavorite={() => removeFavorite(product.id)}
                onPress={() => openProduct(product)}
                onAddToCart={() => console.log('Tambah ke keranjang:', product.name)}
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Heart size={80} color="#E0E0E0" />
            <Text style={styles.emptyTitle}>Belum Ada Favorit</Text>
            <Text style={styles.emptySubtitle}>
              Tambahkan produk favorit kamu dari halaman utama
            </Text>
          </View>
        )}
      </ScrollView>
      
      <ProductModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        product={selectedProduct}
      />

      <BottomNavigation navigation={navigation} activeRoute="FavoritePage" role='user'/>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollView: { flex: 1, paddingBottom: 100 },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 16,
    marginBottom: 12,
    paddingHorizontal: 20,
    textAlign: 'center',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 24,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
});

export default FavoritePage;