import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Edit2 } from 'lucide-react-native';
import BottomNavigation from '../../components/bottomNavigation';

const ProfilePagePetugas = ({ navigation }: any) => {
  const profileImage = null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Profil</Text>

        <View style={styles.profileContainer}>
          <View style={styles.iconWrapper}>
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                style={styles.profileImage}
              />
            ) : (
              <User color="#009145" size={70} />
            )}
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('EditProfilePagePetugas')}
          >
            <Edit2 color="#009145" size={14} />
            <Text style={styles.editButtonText}>Edit Profil</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Nama</Text>
            <Text style={styles.value}>Ahmad Rizki</Text>
          </View>

          <View style={styles.row}>
            <View style={[styles.infoBox, styles.halfBox]}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>ahmadrizki@gmail.com</Text>
            </View>
            <View style={[styles.infoBox, styles.halfBox]}>
              <Text style={styles.label}>No Telp</Text>
              <Text style={styles.value}>081234567890</Text>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Alamat</Text>
            <Text style={styles.value}>Jl. Masjid Al-Huda No. 123, Jakarta Selatan</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Toko yang Dikelola</Text>
            <Text style={styles.value}>Toko Hijau Sentosa</Text>
          </View>
        </View>
      </ScrollView>

      <BottomNavigation navigation={navigation} activeRoute="ProfilePagePetugas" role="petugas" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 16,
    marginBottom: 12,
    paddingHorizontal: 20,
    textAlign: 'center'
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 24
  },
  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: '#fff'
  },
  profileImage: {
    width: '100%',
    height: '100%'
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#009145',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginTop: 12,
    gap: 6
  },
  editButtonText: {
    color: '#009145',
    fontSize: 13,
    fontWeight: '600'
  },
  infoContainer: {
    paddingHorizontal: 20
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16
  },
  label: {
    fontSize: 12,
    color: '#000',
    marginBottom: 4,
    fontWeight: '600'
  },
  value: {
    fontSize: 15,
    color: '#000'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12
  },
  halfBox: {
    flex: 1
  }
});

export default ProfilePagePetugas;