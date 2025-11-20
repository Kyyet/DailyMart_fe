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
import { Search, Calendar, SlidersHorizontal, ChevronDown } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import BottomNavigation from '../../components/bottomNavigation';

const RiwayatPagePetugas = ({ navigation }: any) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Harian');
  const [selectedCategory, setSelectedCategory] = useState('Tunai');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [dropPeriodOpen, setDropPeriodOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const periods = ['Harian', 'Mingguan', 'Bulanan', 'Tahunan'];

  const allTransactions = [
    { id: '#01', date: '20/02/2026 23:18:28', amount: 'Rp. 10.000' },
    { id: '#02', date: '20/02/2026 23:18:28', amount: 'Rp. 10.000' },
    { id: '#03', date: '20/02/2026 23:18:28', amount: 'Rp. 10.000' },
    { id: '#04', date: '21/02/2026 10:30:15', amount: 'Rp. 25.000' },
    { id: '#05', date: '21/02/2026 14:45:22', amount: 'Rp. 15.000' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredTransactions = allTransactions.filter((transaction) =>
    transaction.id.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <Text style={styles.title}>Riwayat</Text>
      </View>

      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <Search size={20} color="#3C2F2F" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari Transaksi..."
            placeholderTextColor="#3C2F2F"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <SlidersHorizontal size={20} color="#3C2F2F" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        
        <View style={styles.content}>

          <View style={styles.dateSection}>
            <View style={styles.periodContainer}>
              <Text style={styles.periodLabel}>Periode</Text>

              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setDropPeriodOpen(!dropPeriodOpen)}
              >
                <Text style={styles.dropdownText}>{selectedPeriod}</Text>
                <ChevronDown size={20} color="#666" />
              </TouchableOpacity>

              {dropPeriodOpen && (
                <View style={styles.dropdownList}>
                  {periods.map((period) => (
                    <TouchableOpacity
                      key={period}
                      style={[
                        styles.dropdownItem,
                        selectedPeriod === period && styles.dropdownItemSelected,
                      ]}
                      onPress={() => {
                        setSelectedPeriod(period);
                        setDropPeriodOpen(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.dropdownItemText,
                          selectedPeriod === period && styles.dropdownItemTextSelected,
                        ]}
                      >
                        {period}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View style={styles.dateContainer}>
              <Text style={styles.periodLabel}>Tanggal</Text>

              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Calendar color="#3C2F2F" size={18} />
                <Text style={styles.dateText}>{formatDate(date)}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {showDatePicker && (
            <DateTimePicker value={date} mode="date" display="default" onChange={onDateChange} />
          )}

          <View style={styles.categoryTabs}>
            {['Tunai', 'Non Tunai'].map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryTab,
                  selectedCategory === item && styles.categoryTabActive,
                ]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    selectedCategory === item && styles.categoryTabTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Jumlah Transaksi</Text>
            <Text style={styles.summaryCount}>54</Text>
          </View>

          <View style={styles.revenueSection}>
            <View style={styles.revenueCardSingle}>
              <Text style={styles.revenueLabel}>Pendapatan</Text>
              <Text style={styles.revenueValue}>Rp. 100.000,00</Text>
            </View>

            <View style={styles.revenueCardSingle}>
              <Text style={styles.revenueLabel}>Keuntungan</Text>
              <Text style={styles.revenueValue}>Rp. 30.000,00</Text>
            </View>
          </View>
        </View>

        <View style={styles.transactionList}>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction, index) => (
              <TouchableOpacity
                key={index}
                style={styles.transactionCard}
                onPress={() =>
                  navigation.navigate('DetailTransaksiPage', {
                    transactionId: transaction.id,
                    transactionData: transaction,
                    from: 'RiwayatPagePetugas',
                  })
                }
              >
                <View>
                  <Text style={styles.transactionId}>Transaksi {transaction.id}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                  <Text style={styles.transactionAmount}>{transaction.amount}</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>Transaksi tidak ditemukan</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <BottomNavigation navigation={navigation} activeRoute="RiwayatPagePetugas" role="petugas" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 6,
  },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: '#000' },

  searchWrapper: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingBottom: 8,
    paddingTop: 4,
    zIndex: 999,
  },

  searchBox: {
    height: 50,
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16, color: '#000' },

  content: { paddingHorizontal: 16, paddingTop: 10 },

  dateSection: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },

  periodContainer: { flex: 1, marginRight: 8, position: 'relative' },

  dateContainer: { flex: 1, marginLeft: 8 },

  periodLabel: { fontSize: 12, color: '#666', marginBottom: 6 },

  dropdown: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  dropdownText: { fontSize: 14, fontWeight: '500', color: '#000' },

  dropdownList: {
    position: 'absolute',
    top: 66,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#eee',
    zIndex: 1000,
  },

  dropdownItem: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 },

  dropdownItemSelected: { backgroundColor: '#00914522' },

  dropdownItemText: { fontSize: 14, color: '#000' },

  dropdownItemTextSelected: { fontWeight: '700', color: '#009145' },

  dateButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  dateText: { fontSize: 14, color: '#000', marginLeft: 8 },

  categoryTabs: { flexDirection: 'row', gap: 12, marginBottom: 16 },

  categoryTab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#009145',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  categoryTabActive: { backgroundColor: '#009145' },

  categoryTabText: { fontSize: 14, color: '#009145', fontWeight: '500' },

  categoryTabTextActive: { color: '#fff', fontWeight: '600' },

  summaryCard: {
    backgroundColor: '#009145',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  summaryLabel: { fontSize: 13, color: '#fff' },

  summaryCount: { fontSize: 28, color: '#fff', fontWeight: 'bold' },

  revenueSection: { flexDirection: 'row', gap: 12, marginBottom: 20 },

  revenueCardSingle: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
  },

  revenueLabel: { fontSize: 12, color: '#666' },

  revenueValue: { fontSize: 15, fontWeight: 'bold', color: '#000' },

  transactionList: { paddingHorizontal: 16 },

  transactionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },

  transactionId: { fontSize: 15, fontWeight: 'bold' },

  transactionDate: { fontSize: 12, color: '#666', marginBottom: 6 },

  transactionAmount: { fontSize: 15, fontWeight: 'bold' },

  emptyState: { alignItems: 'center', paddingVertical: 40 },

  emptyStateText: { fontSize: 14, color: '#666' },
});

export default RiwayatPagePetugas;