import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Home, Heart, Clock, User, ShoppingBasket, Package } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';

interface BottomNavigationProps {
  navigation: any;
  activeRoute: string;
  role: 'user' | 'petugas' | 'driver';
}

const { width } = Dimensions.get('window');

const BottomNavigation: React.FC<BottomNavigationProps> = ({ navigation, activeRoute, role }) => {

  const routes = {
    home: role === 'driver' ? 'HomePageDriver' : role === 'petugas' ? 'HomePagePetugas' : 'HomePageUser',
    favoriteOrPackage: role === 'driver' ? 'ProdukPageDriver' : role === 'petugas' ? 'ProdukPage' : 'FavoritePage',
    shopping: role === 'petugas' ? 'ShoppingPagePetugas' : 'ShoppingPageUser',
    riwayat: role === 'driver' ? 'RiwayatOrderPage' : role === 'petugas' ? 'RiwayatPagePetugas' : 'RiwayatPageUser',
    profile: role === 'driver' ? 'ProfilePageDriver' : role === 'petugas' ? 'ProfilePagePetugas' : 'ProfilePageUser',
  };

  if (role === 'driver') {
    return (
      <View style={styles.container}>
        <View style={styles.flatBottomNav}>
          
          <NavItem
            icon={<Home size={26} color="#fff" />}
            onPress={() => navigation.navigate(routes.home)}
            active={activeRoute === routes.home}
          />

          <NavItem
            icon={<Package size={24} color="#fff" />}
            onPress={() => navigation.navigate(routes.favoriteOrPackage)}
            active={activeRoute === routes.favoriteOrPackage}
          />

          <NavItem
            icon={<Clock size={24} color="#fff" />}
            onPress={() => navigation.navigate(routes.riwayat)}
            active={activeRoute === routes.riwayat}
          />

          <NavItem
            icon={<User size={24} color="#fff" />}
            onPress={() => navigation.navigate(routes.profile)}
            active={activeRoute === routes.profile}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Svg width={width + 2} height="80" style={styles.svgCurve}>
        <Path
          d={`M0,20 L${width * 0.30},20 C${width * 0.35},20 ${width * 0.38},22 ${width * 0.40},28 
              C${width * 0.43},40 ${width * 0.46},55 ${width * 0.5},55 
              C${width * 0.54},55 ${width * 0.57},40 ${width * 0.60},28 
              C${width * 0.62},22 ${width * 0.65},20 ${width * 0.70},20 
              L${width},20 L${width},80 L0,80 Z`}
          fill="#009145"
        />
      </Svg>

      <View style={styles.bottomNav}>

        <NavItem
          icon={<Home size={26} color="#fff" />}
          onPress={() => navigation.navigate(routes.home)}
          active={activeRoute === routes.home}
        />

        <NavItem
          icon={
            role === 'petugas'
              ? <Package size={24} color="#fff" />
              : <Heart size={24} color="#fff" />
          }
          onPress={() => navigation.navigate(routes.favoriteOrPackage)}
          active={activeRoute === routes.favoriteOrPackage}
        />

        <View style={styles.navItemCenter}>
          <TouchableOpacity
            onPress={() => navigation.navigate(routes.shopping)}
            style={{ alignItems: 'center' }}
          >
            <View style={styles.cartCircle}>
              <ShoppingBasket size={28} color="#fff" />
              {activeRoute === routes.shopping && (
                <View style={styles.activeDotInside} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        <NavItem
          icon={<Clock size={24} color="#fff" />}
          onPress={() => navigation.navigate(routes.riwayat)}
          active={activeRoute === routes.riwayat}
        />

        <NavItem
          icon={<User size={24} color="#fff" />}
          onPress={() => navigation.navigate(routes.profile)}
          active={activeRoute === routes.profile}
        />

      </View>
    </View>
  );
};

const NavItem = ({ icon, onPress, active }: { icon: React.ReactNode; onPress: () => void; active: boolean }) => (
  <TouchableOpacity style={styles.navItem} onPress={onPress}>
    {icon}
    {active && <View style={styles.activeDot} />}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  svgCurve: {
    position: 'absolute',
    bottom: 0,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    paddingBottom: 10,
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  flatBottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    paddingBottom: 10,
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    backgroundColor: '#009145',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingBottom: 5,
  },
  navItemCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginBottom: 28,
  },
  cartCircle: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#009145',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    borderWidth: 5,
    borderColor: '#009145',
    position: 'relative',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
    marginTop: 3,
  },
  activeDotInside: {
    bottom: 2,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
    marginTop: 3,
  },
});

export default BottomNavigation;