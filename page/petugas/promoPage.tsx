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
  ArrowLeft,
  ArrowRight,
  Search,
  ListFilter,
} from 'lucide-react-native';

const PromoPage = ({ navigation }: any) => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState<any[]>([]);

  const deliveries = [
    {
      id: 1,
      judulPromo: 'Promo Akhir Tahun',
      nominal: 'Rp 50.000',
      tanggalMulai: '01/12/2024',
      tanggalAkhir: '31/12/2024',
    },
    {
      id: 2,
      judulPromo: 'Diskon Spesial Member',
      nominal: 'Rp 25.000',
      tanggalMulai: '15/01/2025',
      tanggalAkhir: '28/02/2025',
    },
    {
      id: 3,
      judulPromo: 'Promo Belanja Hemat',
      nominal: 'Rp 10.000',
      tanggalMulai: '05/03/2025',
      tanggalAkhir: '20/03/2025',
    },
    {
      id: 4,
      judulPromo: 'Promo Belanja Hemat',
      nominal: 'Rp 10.000',
      tanggalMulai: '05/03/2025',
      tanggalAkhir: '20/03/2025',
    },
  ];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchText.trim() === '') {
        setFilteredData(deliveries);
      } else {
        const filtered = deliveries.filter(item =>
          item.judulPromo.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredData(filtered);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchText]);

  useEffect(() => {
    setFilteredData(deliveries);
  }, []);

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

        <Text style={styles.headerTitle}>Promo</Text>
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

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.deliverySection}>
          {filteredData.length === 0 ? (
            <View style={styles.notFoundContainer}>
              <Text style={styles.notFoundText}>Promo tidak ditemukan</Text>
            </View>
          ) : (
            filteredData.map((promo) => (
              <View key={promo.id} style={styles.deliveryCard}>
                <Text style={styles.customerName}>{promo.judulPromo}</Text>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Nominal</Text>
                  <Text style={styles.infoValue}>: {promo.nominal}</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Tanggal Mulai</Text>
                  <Text style={styles.infoValue}>: {promo.tanggalMulai}</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Tanggal Akhir</Text>
                  <Text style={styles.infoValue}>: {promo.tanggalAkhir}</Text>
                </View>

                <TouchableOpacity
                  style={styles.inlineDetailButton}
                  onPress={() => navigation.navigate('EditPromoPage')}
                >
                  <Text style={styles.inlineDetailText}>Edit Promo</Text>
                  <View style={styles.inlineArrowCircle}>
                    <ArrowRight color="#fff" size={16} />
                  </View>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView >

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.receiptButton}
          onPress={() => navigation.navigate('TambahPromoPage')}
        >
          <Text style={styles.receiptButtonText}>Tambah Promo</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backButton: { position: 'absolute', left: 20, top: 20 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#000' },

  scrollView: { flex: 1 },

  searchContainer: {
    paddingTop: 10,
    paddingBottom: 20,
    marginHorizontal: 18,
    marginBottom: 5,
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
  filterButton: { padding: 4, borderRadius: 8 },

  deliverySection: { paddingHorizontal: 20 },

  deliveryCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fff',
    marginBottom: 12,
    elevation: 2,
  },

  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 6,
  },
  infoRow: { flexDirection: 'row', marginBottom: 3, alignItems: 'center' },
  infoLabel: { fontSize: 13, color: '#000', width: 110 },
  infoValue: { fontSize: 13, color: '#000' },

  inlineDetailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    marginTop: 8,
  },
  inlineDetailText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
    marginRight: 6,
  },
  inlineArrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundContainer: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    fontSize: 15,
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
    borderTopColor: '#f0f0f0',
    elevation: 5,
  },
  receiptButton: {
    backgroundColor: '#009145',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  receiptButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});

export default PromoPage;