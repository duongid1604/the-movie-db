import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { IMAGES } from '../assets/images';

export const Header: React.FC = () => {
  return (
    <View style={styles.header}>
      <Image source={IMAGES.LOGO} style={styles.logo} resizeMode="contain" />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  logo: {
    width: 80,
    height: 60,
  },
});
