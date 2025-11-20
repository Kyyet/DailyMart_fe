import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    ScrollView,
    Image,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Search, Minus, Plus, SlidersHorizontal } from 'lucide-react-native';

const CartPage = ({ navigation }: any) => {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: 'Beras 5kg',
            price: 70000,
            quantity: 1,
            image: require('../../assets/beras.png'),
            selected: false,
        },
        {
            id: 2,
            name: 'Ayam 1 Ekor',
            price: 30000,
            quantity: 2,
            image: require('../../assets/beras.png'),
            selected: false,
        },
        {
            id: 3,
            name: 'Minyak Goreng 2L',
            price: 35000,
            quantity: 1,
            image: require('../../assets/beras.png'),
            selected: false,
        },
        {
            id: 4,
            name: 'Telur 1kg',
            price: 28000,
            quantity: 3,
            image: require('../../assets/beras.png'),
            selected: false,
        },
        {
            id: 5,
            name: 'Susu UHT 1L',
            price: 18000,
            quantity: 2,
            image: require('../../assets/beras.png'),
            selected: false,
        },
        {
            id: 6,
            name: 'Gula Pasir 1kg',
            price: 15000,
            quantity: 1,
            image: require('../../assets/beras.png'),
            selected: false,
        },
        {
            id: 7,
            name: 'Kopi Bubuk 200g',
            price: 25000,
            quantity: 1,
            image: require('../../assets/beras.png'),
            selected: false,
        },
        {
            id: 8,
            name: 'Tepung Terigu 1kg',
            price: 12000,
            quantity: 2,
            image: require('../../assets/beras.png'),
            selected: false,
        },
    ]);

    const [selectAll, setSelectAll] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchText);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchText]);

    const filteredCartItems = cartItems.filter(item =>
        item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    const toggleItem = (id: number) => {
        setCartItems(prev =>
            prev.map(item =>
                item.id === id ? { ...item, selected: !item.selected } : item
            )
        );
    };

    const toggleSelectAll = () => {
        const newSelectAll = !selectAll;
        setSelectAll(newSelectAll);
        setCartItems(prev =>
            prev.map(item => ({ ...item, selected: newSelectAll }))
        );
    };

    const updateQuantity = (id: number, change: number) => {
        setCartItems(prev =>
            prev.map(item => {
                if (item.id === id) {
                    const newQuantity = Math.max(1, item.quantity + change);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    const calculateTotal = () => {
        return cartItems
            .filter(item => item.selected)
            .reduce((sum, item) => sum + item.price * item.quantity, 0);
    };

    const selectedCount = cartItems.filter(item => item.selected).length;

    const handleCheckout = () => {
        const selectedItems = cartItems.filter(item => item.selected);
        if (selectedItems.length > 0) {
            navigation.navigate('OrderPageUser', {
                orderItems: selectedItems
            });
        }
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
                <Text style={styles.headerTitle}>Keranjang</Text>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBox}>
                    <Search size={20} color="#777" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search"
                        placeholderTextColor="#777"
                        value={searchText}
                        onChangeText={setSearchText}
                    />
                    <SlidersHorizontal size={20} color="#000" />
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                {filteredCartItems.length > 0 ? (
                    filteredCartItems.map((item) => (
                        <View key={item.id} style={styles.cartCard}>
                            <TouchableOpacity
                                style={styles.checkboxContainer}
                                onPress={() => toggleItem(item.id)}
                            >
                                <View style={[
                                    styles.checkbox,
                                    item.selected && styles.checkboxSelected
                                ]}>
                                    {item.selected && (
                                        <Text style={styles.checkmark}>✓</Text>
                                    )}
                                </View>
                            </TouchableOpacity>

                            <Image source={item.image} style={styles.productImage} />

                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>{item.name}</Text>

                                <View style={styles.priceQuantityRow}>
                                    <Text style={styles.productPrice}>
                                        Rp. {item.price.toLocaleString('id-ID')}
                                    </Text>

                                    <View style={styles.quantityContainer}>
                                        <TouchableOpacity
                                            style={styles.quantityButton}
                                            onPress={() => updateQuantity(item.id, -1)}
                                        >
                                            <Minus size={16} color="#fff" strokeWidth={3} />
                                        </TouchableOpacity>

                                        <Text style={styles.quantityText}>{item.quantity}</Text>

                                        <TouchableOpacity
                                            style={styles.quantityButton}
                                            onPress={() => updateQuantity(item.id, 1)}
                                        >
                                            <Plus size={16} color="#fff" strokeWidth={3} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </View>
                    ))
                ) : (
                    <Text style={styles.emptyText}>Produk tidak ditemukan</Text>
                )}
            </ScrollView>

            <View style={styles.bottomContainer}>
                <TouchableOpacity
                    style={styles.selectAllContainer}
                    onPress={toggleSelectAll}
                >
                    <View style={[
                        styles.checkbox,
                        selectAll && styles.checkboxSelected
                    ]}>
                        {selectAll && (
                            <Text style={styles.checkmark}>✓</Text>
                        )}
                    </View>
                    <Text style={styles.selectAllText}>Semua</Text>
                </TouchableOpacity>

                <View style={styles.checkoutContainer}>
                    <Text style={styles.totalPrice}>
                        Rp. {calculateTotal().toLocaleString('id-ID')}
                    </Text>
                    <TouchableOpacity
                        style={[
                            styles.checkoutButton,
                            selectedCount === 0 && styles.checkoutButtonDisabled
                        ]}
                        onPress={handleCheckout}
                        disabled={selectedCount === 0}
                    >
                        <Text style={styles.checkoutText}>
                            Checkout ({selectedCount})
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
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
    searchContainer: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 16,
        backgroundColor: '#fff',
    },
    searchBox: {
        height: 50,
        backgroundColor: '#f3f4f6',
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 16,
        color: '#000',
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
    },
    cartCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
        borderColor: '#F3F4F6',
        borderWidth: 1,
    },
    checkboxContainer: {
        marginRight: 12,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#D1D5DB',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSelected: {
        backgroundColor: '#009145',
        borderColor: '#009145',
    },
    checkmark: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    productImage: {
        width: 80,
        height: 80,
        resizeMode: 'contain',
        marginRight: 12,
    },
    productInfo: {
        flex: 1,
    },
    productName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 8,
    },
    priceQuantityRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    productPrice: {
        fontSize: 15,
        color: '#000',
        fontWeight: '600',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    quantityButton: {
        width: 32,
        height: 32,
        borderRadius: 12,
        backgroundColor: '#009145',
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        minWidth: 24,
        textAlign: 'center',
    },
    bottomContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: '#E8E8E8',
    },
    selectAllContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    selectAllText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
    },
    checkoutContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    totalPrice: {
        fontSize: 18,
        fontWeight: '700',
        color: '#009145',
    },
    checkoutButton: {
        backgroundColor: '#009145',
        paddingVertical: 12,
        paddingHorizontal: 28,
        borderRadius: 12,
    },
    checkoutButtonDisabled: {
        backgroundColor: '#6A6A6A',
    },
    checkoutText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
    emptyText: {
        marginTop: 20,
        textAlign: 'center',
        width: '100%',
        fontSize: 16,
        color: '#6A6A6A',
    },
});

export default CartPage;