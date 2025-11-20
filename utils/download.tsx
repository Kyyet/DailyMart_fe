import { PermissionsAndroid, Platform, Alert } from 'react-native';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';

export const saveImageToGallery = async (uri: string): Promise<boolean> => {
  if (Platform.OS !== 'android') {
    Alert.alert('Tidak Didukung', 'Fitur ini hanya tersedia di Android');
    return false;
  }

  try {
    const androidVersion =
      typeof Platform.Version === 'string'
        ? parseInt(Platform.Version, 10)
        : Platform.Version;

    let permissionGranted = true;

    if (androidVersion >= 33) {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        {
          title: 'Izin Penyimpanan',
          message: 'Aplikasi memerlukan izin untuk menyimpan gambar ke galeri.',
          buttonPositive: 'OK',
          buttonNegative: 'Batal',
        }
      );

      permissionGranted = result === PermissionsAndroid.RESULTS.GRANTED;

    } else {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Izin Penyimpanan',
          message: 'Aplikasi memerlukan izin untuk menyimpan gambar ke galeri.',
          buttonPositive: 'OK',
          buttonNegative: 'Batal',
        }
      );

      permissionGranted = result === PermissionsAndroid.RESULTS.GRANTED;
    }

    if (!permissionGranted) {
      Alert.alert('Izin Ditolak', 'Gagal menyimpan ke galeri.');
      return false;
    }

    await CameraRoll.save(uri, { type: 'photo' });

    Alert.alert('Berhasil', 'Gambar berhasil disimpan ke galeri!');
    return true;

  } catch (error) {
    console.log('Save error:', error);
    Alert.alert('Gagal', 'Terjadi kesalahan saat menyimpan gambar.');
    return false;
  }
};