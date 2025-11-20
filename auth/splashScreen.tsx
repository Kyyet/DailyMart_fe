import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import Logo from '../assets/dailyMart_white_text1.svg';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }: any) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const circleScaleAnim = useRef(new Animated.Value(0)).current;
  const logoFadeAnim = useRef(new Animated.Value(0)).current;
  
  const [currentLogo, setCurrentLogo] = useState(0);
  const [showGreenBg, setShowGreenBg] = useState(false);
  const [statusBarLight, setStatusBarLight] = useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(logoFadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        Animated.timing(logoFadeAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }).start(() => {
          setCurrentLogo(1);
          setStatusBarLight(true);
          Animated.parallel([
            Animated.timing(circleScaleAnim, {
              toValue: 1,
              duration: 800,
              useNativeDriver: true,
            }),
            Animated.timing(logoFadeAnim, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
          ]).start(() => {
            setShowGreenBg(true);
            setTimeout(() => {
              Animated.timing(logoFadeAnim, {
                toValue: 0,
                duration: 400,
                useNativeDriver: true,
              }).start(() => {
                setCurrentLogo(2);
                Animated.parallel([
                  Animated.timing(logoFadeAnim, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                  }),
                  Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                  }),
                  Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 600,
                    useNativeDriver: true,
                  }),
                ]).start();
              });
            }, 800);
          });
        });
      }, 1000);
    });

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: showGreenBg ? '#009145' : '#FFFFFF' }]}>
      <StatusBar 
        barStyle={statusBarLight ? "light-content" : "dark-content"} 
        backgroundColor={statusBarLight ? "#009145" : "#FFFFFF"} 
      />

      {!showGreenBg && (
        <Animated.View
          style={[
            styles.expandingCircle,
            {
              transform: [
                { scale: circleScaleAnim }
              ],
            },
          ]}
        />
      )}

      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoFadeAnim,
            transform: [{ scale: currentLogo === 0 ? scaleAnim : 1 }],
          },
        ]}
      >
        {currentLogo === 0 && (
          <Image
            source={require('../assets/dailyMart_green_nontext.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        )}
        {currentLogo === 1 && (
          <Image
            source={require('../assets/dailyMart_white_nontext.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        )}
        {currentLogo === 2 && (
          <Logo width={200} height={200} />
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  expandingCircle: {
    position: 'absolute',
    backgroundColor: '#009145',
    width: Math.max(width, height) * 3,
    height: Math.max(width, height) * 3,
    borderRadius: Math.max(width, height) * 1.5,
    left: '50%',
    top: '50%',
    marginLeft: -Math.max(width, height) * 1.5,
    marginTop: -Math.max(width, height) * 1.5,
  },
  logoContainer: {
    marginBottom: 40,
  },
  logoImage: {
    width: 140,
    height: 140,
  },
  logoImageLarge: {
    width: 200,
    height: 200,
  },
});

export default SplashScreen;