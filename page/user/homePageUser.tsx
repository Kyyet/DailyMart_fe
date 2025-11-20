import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  User,
  ShoppingCart,
  Bell,
  MapPin,
  ChevronDown,
} from 'lucide-react-native';
import BottomNavigation from '../../components/bottomNavigation';
import ProductModal from '../../components/productModal';
import CartSummaryBar from '../../components/cartSummary';
import ProductCard from '../../components/productCard';
import { useCart } from '../../context/CartContext';

const HomePageUser = ({ navigation }: any) => {
  const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const { count } = useCart();

  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Malioboro, Ceger");

  const locations = [
    "Malioboro, Ceger",
    "Cibubur Junction",
    "Kelapa Gading",
    "Pondok Indah Mall",
  ];

  const products = [
    { id: 1, name: 'Beras 5kg', price: 70000, image: require('../../assets/beras.png') },
    { id: 2, name: 'Ayam 1 Ekor', price: 30000, image: require('../../assets/beras.png') },
    { id: 3, name: 'Minyak Goreng', price: 30000, image: require('../../assets/beras.png') },
    { id: 4, name: 'Susu', price: 5000, image: require('../../assets/beras.png') },
  ];

  const offers = [
    { id: 1, image: require('../../assets/discount.png') },
    { id: 2, image: require('../../assets/discount.png') },
    { id: 3, image: require('../../assets/discount.png') },
  ];

  const toggleFavorite = (itemId: number) => {
    setFavorites(prev => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const openProduct = (product: any) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const handleBuy = () => {
    navigation.navigate('OrderPageUser');
  };

  return (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor="#fff" />

    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.greeting}>Hai, Patricia Clara</Text>
        <Text style={styles.subGreeting}>Mau beli apa hari ini?</Text>
      </View>
      <TouchableOpacity style={styles.avatar} onPress={() => navigation.navigate("ProfilePageUser")}>
        <User color="#fff" size={26} />
      </TouchableOpacity>
    </View>

    <View style={styles.locationContainer}>
      <View style={styles.locationTopRow}>
        <View style={styles.leftSide}>
          <View style={{ position: "relative" }}>
            <Text style={styles.locationLabel}>Toko Terdekat</Text>

            <TouchableOpacity
              style={styles.locationBottomRow}
              onPress={() => setShowLocationDropdown(!showLocationDropdown)}
            >
              <MapPin color="#009145" size={16} />
              <Text style={styles.locationText}>{selectedLocation}</Text>
              <ChevronDown
                color="#000"
                size={16}
                style={{
                  marginLeft: 4,
                  transform: [{ rotate: showLocationDropdown ? "180deg" : "0deg" }],
                }}
              />
            </TouchableOpacity>

            {showLocationDropdown && (
              <View style={styles.dropdownContainer}>
                {locations.map((loc) => (
                  <TouchableOpacity
                    key={loc}
                    style={[
                      styles.dropdownItem,
                      loc === selectedLocation && styles.dropdownItemSelected,
                    ]}
                    onPress={() => {
                      setSelectedLocation(loc);
                      setShowLocationDropdown(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.dropdownItemText,
                        loc === selectedLocation && styles.dropdownItemTextSelected,
                      ]}
                    >
                      {loc}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        <View style={styles.iconGroup}>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('CartPage')}>
            <ShoppingCart color="#fff" size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('NotificationPageUser')}>
            <Bell color="#fff" size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </View>

    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

      <View style={{ marginTop: 12 }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={offers}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ paddingHorizontal: 6 }}
          ItemSeparatorComponent={() => <View style={{ width: 2 }} />}
          renderItem={({ item }) => (
            <Image source={item.image} style={styles.fullBanner} />
          )}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ShoppingPage')}>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.productGrid}>
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites[product.id]}
            onToggleFavorite={toggleFavorite}
            onPress={() => openProduct(product)}
            onAddToCart={() => openProduct(product)}
          />
        ))}
      </View>

    </ScrollView>

    <ProductModal visible={modalVisible} onClose={() => setModalVisible(false)} product={selectedProduct} />

    <CartSummaryBar onPress={handleBuy} />

    <BottomNavigation navigation={navigation} activeRoute="HomePageUser" role='user' />
  </SafeAreaView>
);
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 13,
    color: '#0F0E0D',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  locationTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftSide: {
    flexDirection: 'column',
    flex: 1,
  },
  locationLabel: {
    fontSize: 13,
    color: '#868686',
    fontWeight: '500',
    marginBottom: 8,
  },
  locationBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F0E0D',
    marginLeft: 6,
  },
  dropdownContainer: {
    position: "absolute",
    top: 40,
    left: 0,
    width: 210,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    elevation: 10,
    zIndex: 999,
  },
  dropdownItem: {
    padding: 12,
    borderRadius: 8,
  },
  dropdownItemSelected: {
    backgroundColor: "#00914522",
  },
  dropdownItemText: {
    fontSize: 14,
    color: "#000",
  },
  dropdownItemTextSelected: {
    color: "#009145",
    fontWeight: "700",
  },
  iconGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 2,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullBanner: {
    width: 380,
    height: 190,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  seeAllText: {
    fontSize: 14,
    color: '#009145',
    fontWeight: '600',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 140,
  },
});

export default HomePageUser;