import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

const DetailAktivitasPage = ({ navigation, route }: any) => {
  const {
    outlet = 'Ceger',
    deliveryAddress = 'Jl. Masjid Al Khoir no 157, Binamarga, Kelurahan Cipayung',
    addressLabel = 'rumah',
    orderItems = [],
  } = route?.params || {};

  const items = orderItems.length > 0 ? orderItems : [
    { id: 1, name: 'Beras 5kg', quantity: 1, price: 70000 },
    { id: 2, name: 'Ayam1 Ekor', quantity: 1, price: 30000 },
  ];

  const shippingCost = 15000;

  const calculateTotal = () => {
    const itemsTotal = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
    return itemsTotal + shippingCost;
  };

  const statusTimeline = [
    { id: 1, title: 'Menunggu Pickup', completed: true },
    { id: 2, title: 'Dalam Pengantaran', completed: true },
    { id: 3, title: 'Driver menuju Ceger', completed: false },
    { id: 4, title: '......', completed: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail Aktivitas</Text>
        </View>

        <View style={styles.deliveryInfoSection}>
          <Text style={styles.deliveryOutlet}>{outlet}</Text>

          <View style={styles.deliveryLineGroup}>
            <View style={styles.deliveryDot} />
            <View style={styles.deliveryLine} />
            <View style={styles.deliveryDot} />
          </View>

          <View style={styles.deliveryDestination}>
            <Text style={styles.deliveryTo}>Dikirim ke</Text>
            <Text style={styles.deliveryHome}>{addressLabel}</Text>
            <Text style={styles.deliveryAddress}>{deliveryAddress}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Pesan</Text>

        <View style={styles.orderList}>
          {items.map((item: any) => (
            <View key={item.id} style={styles.orderItem}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQuantity}>x{item.quantity}</Text>
              <Text style={styles.itemPrice}>Rp.{(item.price * item.quantity).toLocaleString('id-ID')}</Text>
            </View>
          ))}

          <View style={styles.orderItem}>
            <Text style={styles.itemName}>Ongkir</Text>
            <Text style={styles.itemQuantity}></Text>
            <Text style={styles.itemPrice}>Rp. {shippingCost.toLocaleString('id-ID')}</Text>
          </View>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>Rp. {calculateTotal().toLocaleString('id-ID')}</Text>
        </View>

        <Text style={styles.sectionTitle}>Status</Text>

        <View style={styles.timelineContainer}>
          {statusTimeline.map((item, index) => (
            <View key={item.id} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View
                  style={[
                    styles.timelineDot,
                    item.completed && styles.timelineDotCompleted,
                  ]}
                >
                  {item.completed && <View style={styles.timelineDotInner} />}
                </View>

                {index < statusTimeline.length - 1 && (
                  <View
                    style={[
                      styles.timelineLine,
                      item.completed && styles.timelineLineCompleted,
                    ]}
                  />
                )}
              </View>

              <Text
                style={[
                  styles.timelineText,
                  item.completed && styles.timelineTextCompleted,
                ]}
              >
                {item.title}
              </Text>
            </View>
          ))}
        </View>

      </ScrollView>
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
  deliveryInfoSection: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  deliveryOutlet: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  deliveryLineGroup: {
    alignItems: 'flex-start',
    marginLeft: 14,
    marginVertical: 4,
  },
  deliveryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#009145',
  },
  deliveryLine: {
    width: 2,
    height: 30,
    backgroundColor: '#009145',
    marginLeft: 3,
    marginVertical: 2,
  },
  deliveryDestination: {
    marginTop: 4,
  },
  deliveryTo: {
    fontSize: 12,
    color: '#898A8D',
    marginBottom: 2,
  },
  deliveryHome: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  deliveryAddress: {
    fontSize: 11,
    color: '#898A8D',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginTop: 24,
    marginBottom: 12,
    marginHorizontal: 20,
  },
  orderList: {
    marginHorizontal: 20,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemName: {
    flex: 2,
    fontSize: 14,
    color: '#898A8D',
  },
  itemQuantity: {
    flex: 1,
    fontSize: 14,
    color: '#898A8D',
    textAlign: 'center',
  },
  itemPrice: {
    flex: 2,
    fontSize: 14,
    color: '#898A8D',
    textAlign: 'right',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  timelineContainer: {
    marginHorizontal: 20,
    marginTop: 8,
    paddingBottom: 40,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 60,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 16,
    width: 24,
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineDotCompleted: {
    borderColor: '#009145',
    backgroundColor: '#009145',
  },
  timelineDotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E0E0E0',
    marginTop: 4,
    minHeight: 36,
  },
  timelineLineCompleted: {
    backgroundColor: '#009145',
  },
  timelineText: {
    fontSize: 15,
    color: '#898A8D',
    paddingTop: 2,
    flex: 1,
  },
  timelineTextCompleted: {
    color: '#000',
    fontWeight: '600',
  },
});

export default DetailAktivitasPage;