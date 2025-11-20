import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
    import { ArrowLeft, ChevronDown } from 'lucide-react-native';

const LaporanPage = ({ navigation }: any) => {
    const [selectedPeriod, setSelectedPeriod] = useState('Harian');
    const [selectedYear, setSelectedYear] = useState('2025');

    const [dropPeriodOpen, setDropPeriodOpen] = useState(false);
    const [dropYearOpen, setDropYearOpen] = useState(false);

    const periods = ['Harian', 'Mingguan', 'Bulanan', 'Tahunan'];
    const years = ['2023', '2024', '2025', '2026'];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <ArrowLeft size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Laporan Transaksi</Text>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.filterContainer}>
                    <View style={styles.filterItem}>
                        <Text style={styles.filterLabel}>Periode</Text>

                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => {
                                setDropPeriodOpen(!dropPeriodOpen);
                                setDropYearOpen(false);
                            }}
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
                                            selectedPeriod === period && styles.dropdownItemSelected
                                        ]}
                                        onPress={() => {
                                            setSelectedPeriod(period);
                                            setDropPeriodOpen(false);
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.dropdownItemText,
                                                selectedPeriod === period && styles.dropdownItemTextSelected
                                            ]}
                                        >
                                            {period}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>

                    <View style={styles.filterItem}>
                        <Text style={styles.filterLabel}>Tahun</Text>

                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => {
                                setDropYearOpen(!dropYearOpen);
                                setDropPeriodOpen(false);
                            }}
                        >
                            <Text style={styles.dropdownText}>{selectedYear}</Text>
                            <ChevronDown size={20} color="#666" />
                        </TouchableOpacity>

                        {dropYearOpen && (
                            <View style={styles.dropdownList}>
                                {years.map((year) => (
                                    <TouchableOpacity
                                        key={year}
                                        style={[
                                            styles.dropdownItem,
                                            selectedYear === year && styles.dropdownItemSelected
                                        ]}
                                        onPress={() => {
                                            setSelectedYear(year);
                                            setDropYearOpen(false);
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.dropdownItemText,
                                                selectedYear === year && styles.dropdownItemTextSelected
                                            ]}
                                        >
                                            {year}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>
                </View>

                <View style={styles.summarySection}>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryLabel}>Jumlah Transaksi</Text>
                        <Text style={styles.summaryValue}>54</Text>
                    </View>

                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryLabel}>Jumlah Barang Terjual</Text>
                        <Text style={styles.summaryValue}>20</Text>
                    </View>
                </View>

                <View style={styles.revenueSection}>
                    <View style={styles.revenueCard}>
                        <Text style={styles.revenueLabel}>Pendapatan</Text>
                        <Text style={styles.revenueValue}>Rp. 100.000,00</Text>
                    </View>

                    <View style={styles.revenueCard}>
                        <Text style={styles.revenueLabel}>Keuntungan</Text>
                        <Text style={styles.revenueValue}>Rp. 30.000,00</Text>
                    </View>
                </View>
            </ScrollView>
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
        backgroundColor: '#fff',
        position: 'relative',
    },
    backButton: { position: 'absolute', left: 20 },
    headerTitle: { fontSize: 20, fontWeight: '700', color: '#000' },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    filterContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    filterItem: {
        flex: 1,
        position: 'relative',
    },
    filterLabel: {
        fontSize: 14,
        color: '#000',
        marginBottom: 8,
        fontWeight: '500',
    },
    dropdown: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F3F4F6',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        elevation: 2,
    },
    dropdownText: { fontSize: 14, color: '#000', fontWeight: '500' },
    dropdownList: {
        position: 'absolute',
        top: 66,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingVertical: 6,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#eee',
        zIndex: 999,
    },
    dropdownItem: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
    },
    dropdownItemSelected: {
        backgroundColor: '#00914522',
    },
    dropdownItemText: {
        fontSize: 14,
        color: '#000',
    },
    dropdownItemTextSelected: {
        fontWeight: '700',
        color: '#009145',
    },
    summarySection: {
        gap: 12,
        marginBottom: 20,
    },
    summaryCard: {
        backgroundColor: '#009145',
        borderRadius: 16,
        padding: 20,
        elevation: 4,
    },
    summaryLabel: {
        fontSize: 14,
        color: '#fff',
        marginBottom: 8,
    },
    summaryValue: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
    },
    revenueSection: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    revenueCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#f3f4f6',
        elevation: 2,
    },
    revenueLabel: { fontSize: 14, color: '#000', marginBottom: 8 },
    revenueValue: { fontSize: 16, fontWeight: '700', color: '#000' },
});

export default LaporanPage;