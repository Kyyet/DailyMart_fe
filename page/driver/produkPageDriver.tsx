import React, { useState, useEffect} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    ScrollView,
    TextInput,
    Image,
    Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Search, MoreHorizontal, Send, ListFilter } from 'lucide-react-native';
import BottomNavigation from '../../components/bottomNavigation';

const ProdukPageDriver = ({ navigation }: any) => {
    const [searchText, setSearchText] = useState('');
    const [debouncedSearchText, setDebouncedSearchText] = useState('');
    const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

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
            name: 'Beras 5kg',
            buyPrice: 50000,
            sellPrice: 70000,
            category: 'Bahan Pokok',
            stock: 1,
            image: require('../../assets/beras.png')
        },
        {
            id: 3,
            name: 'Beras 5kg',
            buyPrice: 50000,
            sellPrice: 70000,
            category: 'Bahan Pokok',
            stock: 1,
            image: require('../../assets/beras.png')
        },
        {
            id: 4,
            name: 'Beras 5kg',
            buyPrice: 50000,
            sellPrice: 70000,
            category: 'Bahan Pokok',
            stock: 1,
            image: require('../../assets/beras.png')
        },
    ];

    const filteredProducts = products.filter(item =>
        item.name.toLowerCase().includes(debouncedSearchText.toLowerCase())
    );

    const handleEditProduct = (productId: number, event: any) => {
        event.target.measure((x: number, y: number, width: number, height: number, pageX: number, pageY: number) => {
            setMenuPosition({
                x: pageX,
                y: pageY + height
            });
            setSelectedProductId(productId);
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />

            <View style={styles.header}>
                <Text style={styles.headerTitle}>Daftar Produk</Text>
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
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.productList}>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((item) => (
                            <View key={item.id} style={styles.productCard}>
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
                            </View>
                        ))
                    ) : (
                        <Text style={styles.noProductText}>Produk tidak ditemukan</Text>
                    )}
                </View>
            </ScrollView>
            <BottomNavigation navigation={navigation} activeRoute="ProdukPageDriver" role="driver" />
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
    },
    backButton: {
        position: 'absolute',
        left: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000',
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 14,
    },
    searchContainer: {
        paddingTop: 10,
        paddingBottom: 20,
        paddingHorizontal: 15,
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
    editButton: {
        width: 30,
        height: 30,
        backgroundColor: '#009145',
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 63,
    },
    noProductText: {
        marginTop: 20,
        textAlign: 'center',
        width: '100%',
        fontSize: 16,
        color: '#6A6A6A',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    menuContainer: {
        backgroundColor: '#009145',
        borderRadius: 12,
        paddingVertical: 8,
        paddingHorizontal: 12,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        right: 20,
    },
    menuButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
    },
    menuIcon: {
        marginRight: 8,
    },
    menuButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default ProdukPageDriver;