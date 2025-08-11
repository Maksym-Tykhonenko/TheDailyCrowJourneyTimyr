import React, { useState, useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  View,
  StyleSheet,
  Text,
  Image,
  ImageBackground,
  Animated,
} from 'react-native';

const Louder = () => {
  const appearingAnim = useRef(new Animated.Value(0)).current;
  const appearingSecondAnim = useRef(new Animated.Value(0)).current;
  const appearingThreeAnim = useRef(new Animated.Value(0)).current;
  const appearingFourAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(appearingAnim, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    setTimeout(() => {
      Animated.timing(appearingSecondAnim, {
        toValue: 1,
        duration: 2500,
        useNativeDriver: true,
      }).start();
    }, 2000);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      Animated.timing(appearingThreeAnim, {
        toValue: 1,
        duration: 2500,
        useNativeDriver: true,
      }).start();
    }, 4000);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      Animated.timing(appearingFourAnim, {
        toValue: 1,
        duration: 2500,
        useNativeDriver: true,
      }).start();
    }, 6000);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        style={{ flex: 1 }}
        source={require('../assets/img/ffbecb8cdffc0b0aee55fc7c34339381ed9ece71.png')}
      >
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <Animated.Image
            source={require('../assets/img/lauer/Layer2.png')}
            style={{
              //...props.style,
              opacity: appearingAnim,
              width: 100,
              height: 100,
              position: 'absolute',
            }}
          />
          <Animated.Image
            source={require('../assets/img/lauer/Layer1.png')}
            style={{
              //...props.style,
              opacity: appearingSecondAnim,
              width: 100,
              height: 100,
              position: 'absolute',
            }}
          />
          <Animated.Image
            source={require('../assets/img/lauer/Layer3.png')}
            style={{
              //...props.style,
              opacity: appearingThreeAnim,
              width: 100,
              height: 100,
              position: 'absolute',
            }}
          />
          <Animated.Image
            source={require('../assets/img/lauer/Layer4.png')}
            style={{
              //...props.style,
              opacity: appearingFourAnim,
              width: 100,
              height: 100,
              position: 'absolute',
            }}
          />
        </View>
      </ImageBackground>
    </View>
  );
};

export default Louder;
