import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ShoppingCart,
  Search,
  SlidersHorizontal,
} from 'lucide-react-native';

import BottomNavigation from '../../components/bottomNavigation';
import ProductModal from '../../components/productModal';
import CartSummaryBar from '../../components/cartSummary';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/productCard';

const ShoppingPagePetugas = ({ navigation }: any) => {
  const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const { count } = useCart();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  const openProduct = (item: any) => {
    setSelectedProduct(item);
    setModalVisible(true);
  };

  const toggleFavorite = (id: number) => {
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleBuy = () => {
    navigation.navigate('OrderPetugas');
  };

  const categories = ['All', 'Minuman', 'Sayur', 'Bumbu', 'Daging', 'Sembako'];

  const products = [
    { id: 1, name: 'Beras 5kg', price: 70000, category: 'Sembako', image: require('../../assets/beras.png') },
    { id: 2, name: 'Ayam 1 Ekor', price: 30000, category: 'Daging', image: require('../../assets/beras.png') },
    { id: 3, name: 'Minyak Goreng', price: 20000, category: 'Minuman', image: require('../../assets/beras.png') },
    { id: 4, name: 'Susu', price: 15000, category: 'Minuman', image: require('../../assets/beras.png') },
    { id: 5, name: 'Telur 1kg', price: 18000, category: 'Sembako', image: require('../../assets/beras.png') },
  ];

  const filteredProducts = products.filter(item => {
    const matchCategory =
      activeCategory === 'All' || item.category === activeCategory;

    const matchSearch =
      item.name.toLowerCase().includes(debouncedSearch.toLowerCase());

    return matchCategory && matchSearch;
  });


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Search size={20} color="#3C2F2F" />
          <TextInput
            placeholder="Search"
            placeholderTextColor="#3C2F2F"
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
          />
            <SlidersHorizontal size={20} />
        </View>

        <View style={styles.cartBtn}>
          <ShoppingCart size={20} color="#fff" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              style={[
                styles.categoryTab,
                activeCategory === cat && styles.categoryActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.productGrid}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(item => (
              <ProductCard
                key={item.id}
                product={item}
                isFavorite={favorites[item.id]}
                onToggleFavorite={() => toggleFavorite(item.id)}
                onPress={() => openProduct(item)}
                onAddToCart={() => openProduct(item)}
              />
            ))
          ) : (
            <Text style={styles.noProductText}>Produk tidak ditemukan</Text>
          )}
        </View>

      </ScrollView>

      <ProductModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        product={selectedProduct}
      />

      <CartSummaryBar onPress={handleBuy} />

      <BottomNavigation navigation={navigation} activeRoute="ShoppingPageUser" role='petugas'/>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFF' 
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingTop: 20,
    paddingBottom: 4,
    backgroundColor: '#fff',
  },
  searchBox: {
    flex: 1,
    height: 50,
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginLeft: 5,
    marginRight: 5,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#000',
  },
  filterInside: {
    paddingHorizontal: 4,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBtn: {
    width: 50,
    height: 50,
    backgroundColor: '#009145',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    marginRight: 5,
  },
  categoryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    marginTop: 12,
    marginLeft: 5,
    marginRight: 5,
  },
  categoryTab: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    marginRight: 8,
  },
  categoryActive: {
    backgroundColor: '#009145',
  },
  categoryText: {
    fontSize: 14,
    color: '#6A6A6A',
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 140,
  },
  noProductText: {
    marginTop: 20,
    textAlign: 'center',
    width: '100%',
    fontSize: 16,
    color: '#6A6A6A',
  },
});

export default ShoppingPagePetugas;