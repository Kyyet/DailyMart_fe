import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight } from 'lucide-react-native';
import BottomNavigation from '../../components/bottomNavigation';

const ProdukPage = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Produk</Text>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('DaftarProdukPage')}
        >
          <View style={styles.cardTextWrapper}>
            <Text style={styles.cardTitle}>Daftar Produk</Text>
            <Text style={styles.cardDesc}>
              Lihat dan kelola data produk yang tersedia dalam sistem.
            </Text>
          </View>

          <ArrowRight color="#000" size={22} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('PromoPage')}
        >
          <View style={styles.cardTextWrapper}>
            <Text style={styles.cardTitle}>Promo</Text>
            <Text style={styles.cardDesc}>
              Buat dan kelola promo untuk produk yang dipilih.
            </Text>
          </View>

          <ArrowRight color="#000" size={22} />
        </TouchableOpacity>
      </ScrollView>

      <BottomNavigation
        navigation={navigation}
        activeRoute="ProdukPage"
        role="petugas"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 16,
    marginBottom: 20,
    paddingHorizontal: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginHorizontal: 20,
    marginBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTextWrapper: {
    width: '85%',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: '#444',
  },
});

export default ProdukPage;
