import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Heart, ShoppingCart } from 'lucide-react-native';

interface ProductCardProps {
    product: {
        id: number;
        name: string;
        price: number | string;
        image: any;
    };
    isFavorite?: boolean;
    onToggleFavorite?: (id: number) => void;
    onPress?: () => void;
    onAddToCart?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
    product,
    isFavorite = false,
    onToggleFavorite,
    onPress,
    onAddToCart,
}) => {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <View style={styles.imageContainer}>
                <Image
                    source={product.image}
                    style={{ width: 100, height: 100, resizeMode: 'contain' }}
                />
            </View>

            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>
                {typeof product.price === 'number'
                    ? `Rp ${product.price.toLocaleString('id-ID')}`
                    : product.price}
            </Text>

            <View style={styles.actions}>
                {onToggleFavorite && (
                    <TouchableOpacity
                        style={styles.favoriteButton}
                        onPress={() => onToggleFavorite(product.id)}
                    >
                        <Heart
                            size={22}
                            color="#009145"
                            fill={isFavorite ? '#009145' : 'none'}
                        />
                    </TouchableOpacity>
                )}

                {onAddToCart && (
                    <TouchableOpacity style={styles.addButton} onPress={onAddToCart}>
                        <ShoppingCart color="#fff" size={18} />
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: '45%',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        margin: 9,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    imageContainer: {
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    name: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
        marginBottom: 4,
    },
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    favoriteButton: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButton: {
        width: 36,
        height: 36,
        backgroundColor: '#009145',
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ProductCard;