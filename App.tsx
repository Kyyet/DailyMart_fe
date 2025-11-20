import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { CartProvider } from './context/CartContext';

import SplashScreen from './auth/splashScreen';
import OnboardingScreen from './auth/onBoardingScreen';
import LoginScreen from './auth/loginScreen';
import RegisterScreen from './auth/signUpScreen';

import HomePageUser from './page/user/homePageUser';
import FavoritePage from './page/user/favoritePage';
import ProfilePageUser from './page/user/profilePageUser';
import RiwayatPageUser from './page/user/riwayatPageUser';
import ShoppingPageUser from './page/user/shoppingPageUser';
import OrderPageUser from './page/user/orderPageUser';
import PaymentPageUser from './page/user/paymentPageUser';
import BarcodePageUser from './page/user/barcodePageUser';
import StrukPageUser from './page/user/strukPageUser';
import CartPage from './page/user/cartPageUser';
import NotificationPageUser from './page/user/notificationPageUser';
import EditProfilePageUser from './page/user/editProfilePageUser';
import DetailAktivitasPage from './page/user/detailAktivitasPage';

import HomePagePetugas from './page/petugas/homePagePetugas';
import ProfilePagePetugas from './page/petugas/profilePagePetugas';
import NotificationPagePetugas from './page/petugas/notificationPagePetugas';
import LaporanPage from './page/petugas/laporanPage';
import ShoppingPagePetugas from './page/petugas/shoppingPagePetugas';
import ProdukPage from './page/petugas/produkPage';
import DaftarProdukPage from './page/petugas/daftarProdukPage';
import RiwayatPagePetugas from './page/petugas/riwayatPagePetugas';
import DetailTransaksiPage from './page/petugas/detailTransaksiPage';
import StrukPagePetugas from './page/petugas/strukPagePetugas';
import EditProfilePagePetugas from './page/petugas/editProfilePagePetugas';
import BarcodePagePetugas from './page/petugas/barcodePagePetugas';
import OrderPetugas from './page/petugas/orderPetugas';
import OnlineOrderPage from './page/petugas/onlineOrderPage';
import OnlineOrderDetailPage from './page/petugas/detailOnlineOrderPage';
import PromoPage from './page/petugas/promoPage';
import TambahPromoPage from './page/petugas/tambahPromoPage';
import EditPromoPage from './page/petugas/editPromoPage';

import HomePageDriver from './page/driver/homePageDriver';
import ProfilePageDriver from './page/driver/profilePageDriver';
import EditProfilePageDriver from './page/driver/editProfilePageDriver';
import RiwayatOrderPage from './page/driver/riwayatOrderPage';
import DetailOrderPage from './page/driver/detailOrderPage';
import ProdukPageDriver from './page/driver/produkPageDriver';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;

  HomePageUser: undefined;
  FavoritePage: undefined;
  ProfilePageUser: undefined;
  RiwayatPageUser: undefined;
  ShoppingPageUser: undefined;
  OrderPageUser: undefined;
  PaymentPageUser: undefined;
  BarcodePageUser: undefined;
  StrukPageUser: undefined;
  CartPage: undefined;
  NotificationPageUser: undefined;
  EditProfilePageUser: undefined;
  DetailAktivitasPage: undefined;
  PromoPage: undefined;

  HomePagePetugas: undefined;
  ProfilePagePetugas: undefined;
  NotificationPagePetugas: undefined;
  LaporanPage: undefined;
  ShoppingPagePetugas: undefined;
  ProdukPage: undefined;
  DaftarProdukPage: undefined;
  RiwayatPagePetugas: undefined;
  DetailTransaksiPage:  undefined;
  StrukPagePetugas: undefined;
  EditProfilePagePetugas: undefined;
  BarcodePagePetugas: undefined;
  OrderPetugas: undefined;
  OnlineOrderPage: undefined;
  OnlineOrderDetailPage: undefined;
  TambahPromoPage: undefined;
  EditPromoPage: undefined;

  HomePageDriver: undefined;
  ProfilePageDriver: undefined;
  EditProfilePageDriver: undefined;
  RiwayatOrderPage: undefined;
  DetailOrderPage: undefined;
  ProdukPageDriver: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{
              headerShown: false,
              animation: 'none',
            }}
          >
            <Stack.Screen 
              name="Splash" 
              component={SplashScreen}
              options={{ animation: 'fade' }}
            />
            <Stack.Screen 
              name="Onboarding" 
              component={OnboardingScreen}
              options={{ animation: 'fade' }}
            />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />

            <Stack.Screen name="HomePageUser" component={HomePageUser} />
            <Stack.Screen name="FavoritePage" component={FavoritePage} />
            <Stack.Screen name="ProfilePageUser" component={ProfilePageUser} />
            <Stack.Screen name="RiwayatPageUser" component={RiwayatPageUser} />
            <Stack.Screen name="ShoppingPageUser" component={ShoppingPageUser} />
            <Stack.Screen name="OrderPageUser" component={OrderPageUser} />
            <Stack.Screen name="PaymentPageUser" component={PaymentPageUser} />
            <Stack.Screen name="BarcodePageUser" component={BarcodePageUser} />
            <Stack.Screen name="StrukPageUser" component={StrukPageUser} />
            <Stack.Screen name="CartPage" component={CartPage} />
            <Stack.Screen name="NotificationPageUser" component={NotificationPageUser} />
            <Stack.Screen name="EditProfilePageUser" component={EditProfilePageUser} />
            <Stack.Screen name="DetailAktivitasPage" component={DetailAktivitasPage} />

            <Stack.Screen name="HomePagePetugas" component={HomePagePetugas} />
            <Stack.Screen name="ProfilePagePetugas" component={ProfilePagePetugas} />
            <Stack.Screen name="NotificationPagePetugas" component={NotificationPagePetugas} />
            <Stack.Screen name="LaporanPage" component={LaporanPage} />
            <Stack.Screen name="ShoppingPagePetugas" component={ShoppingPagePetugas} />
            <Stack.Screen name="ProdukPage" component={ProdukPage} />
            <Stack.Screen name="DaftarProdukPage" component={DaftarProdukPage} />
            <Stack.Screen name="RiwayatPagePetugas" component={RiwayatPagePetugas} />
            <Stack.Screen name="DetailTransaksiPage" component={DetailTransaksiPage} />
            <Stack.Screen name="StrukPagePetugas" component={StrukPagePetugas} />
            <Stack.Screen name="EditProfilePagePetugas" component={EditProfilePagePetugas} /> 
            <Stack.Screen name="BarcodePagePetugas" component={BarcodePagePetugas} />
            <Stack.Screen name="OrderPetugas" component={OrderPetugas} />
            <Stack.Screen name="OnlineOrderPage" component={OnlineOrderPage} />
            <Stack.Screen name="OnlineOrderDetailPage" component={OnlineOrderDetailPage} />
            <Stack.Screen name="PromoPage" component={PromoPage} />
            <Stack.Screen name="TambahPromoPage" component={TambahPromoPage} />
            <Stack.Screen name="EditPromoPage" component={EditPromoPage} />

            <Stack.Screen name="HomePageDriver" component={HomePageDriver} />
            <Stack.Screen name="ProfilePageDriver" component={ProfilePageDriver} />
            <Stack.Screen name="EditProfilePageDriver" component={EditProfilePageDriver} />
            <Stack.Screen name="RiwayatOrderPage" component={RiwayatOrderPage} />
            <Stack.Screen name="DetailOrderPage" component={DetailOrderPage} />
            <Stack.Screen name="ProdukPageDriver" component={ProdukPageDriver} />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </SafeAreaProvider>
  );
}

export default App;