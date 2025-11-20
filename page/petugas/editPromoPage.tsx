import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  Alert,
  Modal,
  Image,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Search, ListFilter, X, Calendar, Clock } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const EditPromoPage = ({ navigation, route }: any) => {
  const promoData = route?.params?.promo;

  const [namaDiskon, setNamaDiskon] = useState('');
  const [nominalDiskon, setNominalDiskon] = useState('');
  const [tanggalMulai, setTanggalMulai] = useState(new Date());
  const [waktuMulai, setWaktuMulai] = useState(new Date());
  const [tanggalAkhir, setTanggalAkhir] = useState(new Date());
  const [waktuAkhir, setWaktuAkhir] = useState(new Date());
  const [showProductModal, setShowProductModal] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  
  const [showDatePickerMulai, setShowDatePickerMulai] = useState(false);
  const [showTimePickerMulai, setShowTimePickerMulai] = useState(false);
  const [showDatePickerAkhir, setShowDatePickerAkhir] = useState(false);
  const [showTimePickerAkhir, setShowTimePickerAkhir] = useState(false);

  useEffect(() => {
    if (promoData) {
      setNamaDiskon(promoData.namaDiskon || '');
      setNominalDiskon(promoData.nominalDiskon || '');
      
      if (promoData.tanggalMulai) {
        setTanggalMulai(new Date(promoData.tanggalMulai));
      }
      if (promoData.waktuMulai) {
        setWaktuMulai(new Date(promoData.waktuMulai));
      }
      if (promoData.tanggalAkhir) {
        setTanggalAkhir(new Date(promoData.tanggalAkhir));
      }
      if (promoData.waktuAkhir) {
        setWaktuAkhir(new Date(promoData.waktuAkhir));
      }
      
      setSelectedProducts(promoData.selectedProducts || []);
    }
  }, [promoData]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchText]);

  const products = [
    {
      id: 1,
      name: 'Beras 5kg',
      buyPrice: 50000,
      sellPrice: 70000,
      category: 'Bahan Pokok',
      stock: 1,
      image: require('../../assets/beras.png')
    },
    {
      id: 2,
      name: 'Minyak Goreng 2L',
      buyPrice: 30000,
      sellPrice: 45000,
      category: 'Bahan Pokok',
      stock: 5,
      image: require('../../assets/beras.png')
    },
    {
      id: 3,
      name: 'Gula Pasir 1kg',
      buyPrice: 15000,
      sellPrice: 20000,
      category: 'Bahan Pokok',
      stock: 10,
      image: require('../../assets/beras.png')
    },
    {
      id: 4,
      name: 'Tepung Terigu 1kg',
      buyPrice: 12000,
      sellPrice: 18000,
      category: 'Bahan Pokok',
      stock: 8,
      image: require('../../assets/beras.png')
    },
  ];

  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(debouncedSearchText.toLowerCase())
  );

  const handleToggleProduct = (productId: number) => {
    setSelectedProducts(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const handleSimpanProduk = () => {
    setShowProductModal(false);
    setSearchText('');
  };

  const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

const onChangeDateMulai = (event: any, selectedDate?: Date) => {
    setShowDatePickerMulai(false);
    if (selectedDate) {
      setTanggalMulai(selectedDate);
    }
  };

  const onChangeTimeMulai = (event: any, selectedTime?: Date) => {
    setShowTimePickerMulai(false);
    if (selectedTime) {
      setWaktuMulai(selectedTime);
    }
  };

  const onChangeDateAkhir = (event: any, selectedDate?: Date) => {
    setShowDatePickerAkhir(false);
    if (selectedDate) {
      setTanggalAkhir(selectedDate);
    }
  };

  const onChangeTimeAkhir = (event: any, selectedTime?: Date) => {
    setShowTimePickerAkhir(false);
    if (selectedTime) {
      setWaktuAkhir(selectedTime);
    }
  };

  const handleSimpanPerubahan = () => {
    console.log('Simpan Perubahan:', {
      id: promoData?.id,
      namaDiskon,
      nominalDiskon,
      tanggalMulai,
      waktuMulai,
      tanggalAkhir,
      waktuAkhir,
      selectedProducts,
    });
    navigation.goBack();
  };

  const handleHapusPromo = () => {
    Alert.alert(
      'Hapus Promo',
      'Apakah Anda yakin ingin menghapus promo ini?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            console.log('Hapus Promo:', promoData?.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit Promo</Text>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleHapusPromo}
        >
          <Text style={styles.deleteButtonText}>Hapus</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
                   <View style={styles.formGroup}>
            <Text style={styles.label}>Nama Diskon</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh : 12.12"
              placeholderTextColor="#999"
              value={namaDiskon}
              onChangeText={setNamaDiskon}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Nominal Diskon (%)</Text>
            <TextInput
              style={styles.input}
              placeholder="0%"
              placeholderTextColor="#999"
              value={nominalDiskon}
              onChangeText={setNominalDiskon}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.rowGroup}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Tanggal Mulai</Text>
              <TouchableOpacity 
                style={styles.dateTimeInput}
                onPress={() => setShowDatePickerMulai(true)}
              >
                <Calendar size={18} color="#000" style={styles.iconLeft} />
                <Text style={styles.dateTimeText}>{formatDate(tanggalMulai)}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Waktu Mulai</Text>
              <TouchableOpacity 
                style={styles.dateTimeInput}
                onPress={() => setShowTimePickerMulai(true)}
              >
                <Clock size={18} color="#000" style={styles.iconLeft} />
                <Text style={styles.dateTimeText}>{formatTime(waktuMulai)}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.rowGroup}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Tanggal Akhir</Text>
              <TouchableOpacity 
                style={styles.dateTimeInput}
                onPress={() => setShowDatePickerAkhir(true)}
              >
                <Calendar size={18} color="#000" style={styles.iconLeft} />
                <Text style={styles.dateTimeText}>{formatDate(tanggalAkhir)}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Waktu Akhir</Text>
              <TouchableOpacity 
                style={styles.dateTimeInput}
                onPress={() => setShowTimePickerAkhir(true)}
              >
                <Clock size={18} color="#000" style={styles.iconLeft} />
                <Text style={styles.dateTimeText}>{formatTime(waktuAkhir)}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {showDatePickerMulai && (
            <DateTimePicker
              value={tanggalMulai}
              mode="date"
              display="default"
              onChange={onChangeDateMulai}
            />
          )}

          {showTimePickerMulai && (
            <DateTimePicker
              value={waktuMulai}
              mode="time"
              display="default"
              onChange={onChangeTimeMulai}
            />
          )}

          {showDatePickerAkhir && (
            <DateTimePicker
              value={tanggalAkhir}
              mode="date"
              display="default"
              onChange={onChangeDateAkhir}
            />
          )}

          {showTimePickerAkhir && (
            <DateTimePicker
              value={waktuAkhir}
              mode="time"
              display="default"
              onChange={onChangeTimeAkhir}
            />
          )}

          <View style={styles.formGroup}>
            <Text style={styles.label}>Produk Diskon</Text>
            <TouchableOpacity 
              style={styles.produkButton}
              onPress={() => setShowProductModal(true)}
            >
              <Text style={styles.produkButtonText}>
                {selectedProducts.length > 0 
                  ? `${selectedProducts.length} Produk Dipilih` 
                  : 'Atur Produk Diskon'}
              </Text>
            </TouchableOpacity>
          </View>

          {selectedProducts.length > 0 && (
            <View style={styles.selectedProductsContainer}>
              <Text style={styles.selectedProductsTitle}>
                Produk yang Dipilih ({selectedProducts.length})
              </Text>
              {selectedProducts.map((productId) => {
                const product = products.find(p => p.id === productId);
                if (!product) return null;
                
                return (
                  <View key={product.id} style={styles.selectedProductCard}>
                    <Image
                      source={product.image}
                      style={styles.selectedProductImage}
                      resizeMode="contain"
                    />
                    <View style={styles.selectedProductInfo}>
                      <Text style={styles.selectedProductName}>{product.name}</Text>
                      <Text style={styles.selectedProductDetail}>
                        Harga Jual : Rp. {product.sellPrice.toLocaleString('id-ID')}
                      </Text>
                      <Text style={styles.selectedProductDetail}>
                        Kategori : {product.category}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => handleToggleProduct(product.id)}
                    >
                      <X size={18} color="#dc2626" />
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.simpanButton} onPress={handleSimpanPerubahan}>
          <Text style={styles.simpanButtonText}>Simpan Perubahan</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showProductModal}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowProductModal(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <StatusBar backgroundColor="#fff" barStyle="dark-content" />

          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.modalBackButton}
              onPress={() => setShowProductModal(false)}
            >
              <ArrowLeft size={24} color="#000" />
            </TouchableOpacity>
            <Text style={styles.modalHeaderTitle}>Pilih Produk</Text>
            <TouchableOpacity
              style={styles.modalSaveButton}
              onPress={handleSimpanProduk}
            >
              <Text style={styles.modalSaveText}>Simpan</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <View style={styles.searchBox}>
              <Search size={20} color="#3C2F2F" />
              <TextInput
                placeholder="Search"
                placeholderTextColor="#3C2F2F"
                style={styles.searchInput}
                value={searchText}
                onChangeText={setSearchText}
              />
              <TouchableOpacity style={styles.filterButton}>
                <ListFilter size={20} color="#3C2F2F" />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView 
            style={styles.modalScrollView}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.productList}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.productCard,
                      selectedProducts.includes(item.id) && styles.productCardSelected
                    ]}
                    onPress={() => handleToggleProduct(item.id)}
                    activeOpacity={0.7}
                  >
                    <Image
                      source={item.image}
                      style={styles.productImage}
                      resizeMode="contain"
                    />
                    <View style={styles.productInfo}>
                      <Text style={styles.productName}>{item.name}</Text>
                      <Text style={styles.productDetail}>
                        Harga Beli : Rp. {item.buyPrice.toLocaleString('id-ID')}
                      </Text>
                      <Text style={styles.productDetail}>
                        Harga Jual : Rp. {item.sellPrice.toLocaleString('id-ID')}
                      </Text>
                      <Text style={styles.productDetail}>
                        Kategori : {item.category}
                      </Text>
                      <Text style={styles.productDetail}>
                        Stok : {item.stock}
                      </Text>
                    </View>
                    <View style={[
                      styles.checkBox,
                      selectedProducts.includes(item.id) && styles.checkBoxSelected
                    ]}>
                      {selectedProducts.includes(item.id) && (
                        <Text style={styles.checkMark}>✓</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.noProductText}>Produk tidak ditemukan</Text>
              )}
            </View>
          </ScrollView>
        </SafeAreaView>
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
    borderBottomWidth: 1,
    borderBottomColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  deleteButton: {
    position: 'absolute',
    right: 20,
    top: 20,
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#dc2626',
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: '#000',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rowGroup: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  halfWidth: {
    flex: 1,
  },
  produkButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#009145',
  },
  produkButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#009145',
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
    borderTopColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  simpanButton: {
    backgroundColor: '#009145',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simpanButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalBackButton: {
    position: 'absolute',
    left: 20,
  },
  modalHeaderTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  modalSaveButton: {
    position: 'absolute',
    right: 20,
  },
  modalSaveText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#009145',
  },
  modalScrollView: {
    flex: 1,
    paddingHorizontal: 14,
  },
  searchContainer: {
    paddingTop: 10,
    paddingBottom: 20,
    marginLeft: 5,
    marginRight: 5,
    paddingHorizontal: 14,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    height: 50,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#000',
  },
  filterButton: {
    padding: 4,
    borderRadius: 8,
  },
  productList: {
    paddingBottom: 100,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 16,
    paddingLeft: 8,
    paddingRight: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    elevation: 2,
    marginHorizontal: 5,
  },
  productCardSelected: {
    borderColor: '#009145',
    borderWidth: 2,
    backgroundColor: '#f0fdf4',
  },
  productImage: {
    width: 95,
    height: 95,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  productDetail: {
    fontSize: 12,
    color: '#000',
    marginBottom: 2,
  },
  checkBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  checkBoxSelected: {
    backgroundColor: '#009145',
    borderColor: '#009145',
  },
  checkMark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  noProductText: {
    marginTop: 20,
    textAlign: 'center',
    width: '100%',
    fontSize: 16,
    color: '#6A6A6A',
  },
  selectedProductsContainer: {
    marginTop: 10,
  },
  selectedProductsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  selectedProductCard: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingVertical: 12,
    paddingLeft: 8,
    paddingRight: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
  },
  selectedProductImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  selectedProductInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  selectedProductName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  selectedProductDetail: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 2,
  },
  removeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateTimeInput: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: '#000',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateTimeText: {
    fontSize: 14,
    color: '#000',
    flex: 1,
  },
  iconLeft: {
    marginRight: 8,
  },
});

export default EditPromoPage;