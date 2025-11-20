import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  StatusBar,
} from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';
import Logo from '../assets/dailyMart_white_text1.svg';

const { width } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }: any) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: require('../assets/people_login.png'),
      title: 'Belanja Mudah dari Rumah Jadi Lebih Praktis',
      description:
        'Pesan kebutuhan harimu tanpa harus keluar rumah. Semua bahan pokok tersedia lengkap di DailyMart!',
    },
    {
      image: require('../assets/basketPeople_login.png'),
      title: 'Produk Lengkap & Harga Terjangkau',
      description:
        'Nikmati beragam pilihan sembako segar dan berkualitas dengan harga ramah di kantong setiap hari.',
    },
    {
      image: require('../assets/buy_login.png'),
      title: 'Diskon dan Promo Setiap Hari',
      description:
        'Nikmati berbagai promo menarik dan potongan harga spesial setiap harinya di DailyMart!',
    },
    {
      image: require('../assets/keranjang.png'),
      title: 'Welcome to DailyMart',
      description:
        'Siap Belanja di DailyMart? Gabung sekarang dan rasakan kemudahan berbelanja kebutuhan harian hanya dalam satu aplikasi.',
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isLastSlide ? 'white' : '#009145' },
      ]}
    >
      <StatusBar
        barStyle={isLastSlide ? 'dark-content' : 'light-content'}
        backgroundColor={isLastSlide ? '#FFFFFF' : '#009145'}
      />

      {isLastSlide ? (
        <Image
          source={require('../assets/dailyMart_text.png')}
          style={styles.lastLogo}
          resizeMode="contain"
        />
      ) : (
        <Logo width={100} height={50} style={styles.logo} />
      )}

      {isLastSlide ? (
        <View style={styles.lastSlideContainer}>
          <Image
            source={slides[currentSlide].image}
            style={styles.lastImage}
            resizeMode="contain"
          />
          <Text style={styles.lastTitle}>{slides[currentSlide].title}</Text>
          <Text style={styles.lastDescription}>
            {slides[currentSlide].description}
          </Text>

          <View style={styles.verticalButtons}>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.signupButton} onPress={() => navigation.navigate('Register')}>
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <View style={styles.topSection}>
            <Image
              source={slides[currentSlide].image}
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          <View style={styles.bottomSection}>
            <View style={styles.curveContainer}>
              <Svg height="60" width={width} style={styles.curve}>
                <Path
                  d={`M0,0 Q${width / 2},110 ${width},0 L${width},60 L0,60 Z`}
                  fill="white"
                />
              </Svg>
            </View>

            <View style={styles.content}>
              <Text style={styles.title}>{slides[currentSlide].title}</Text>
              <Text style={styles.description}>
                {slides[currentSlide].description}
              </Text>

              <View style={styles.pagination}>
                {slides.map((_, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setCurrentSlide(index)}
                    style={[
                      styles.dot,
                      index === currentSlide
                        ? styles.activeDot
                        : styles.inactiveDot,
                    ]}
                  />
                ))}
              </View>
            </View>

            <TouchableOpacity
              style={styles.nextButton}
              onPress={nextSlide}
              activeOpacity={0.8}
            >
              <ArrowRight size={30} color="white"/>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logo: {
    width: 100,
    height: 50,
    marginLeft: 20,
    marginTop: 20,
  },
  lastLogo: {
    width: 100,
    height: 50,
    marginLeft: 20,
    marginTop: 20,
  },
  topSection: {
    flex: 1,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 450,
    height: 450,
    marginTop: 40,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: 'white',
  },
  curveContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: -60,
  },
  curve: {
    position: 'absolute',
  },
  content: {
    paddingTop: 20,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0F0E0D',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  activeDot: {
    backgroundColor: '#009145',
  },
  inactiveDot: {
    backgroundColor: '#d1d5db',
  },
  nextButton: {
    position: 'absolute',
    bottom: -20,
    right: -20,
    width: 150,
    height: 150,
    backgroundColor: '#009145',
    borderTopLeftRadius: 170,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: {
    fontSize: 36,
    color: 'white',
    fontWeight: 'bold',
    marginLeft: -10,
    marginTop: -10,
  },
  lastSlideContainer: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  lastImage: {
    width: 400,
    height: 400,
    marginTop: -80,
  },
  lastTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F0E0D',
    textAlign: 'center',
    marginBottom: 10,
  },
  lastDescription: {
    fontSize: 14,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
  },
  verticalButtons: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  loginButton: {
    backgroundColor: '#009145',
    paddingVertical: 14,
    paddingHorizontal: 80,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
    marginTop: 40,
  },
  signupButton: {
    borderWidth: 2,
    borderColor: '#009145',
    paddingVertical: 14,
    paddingHorizontal: 80,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  loginText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signupText: {
    color: '#009145',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
