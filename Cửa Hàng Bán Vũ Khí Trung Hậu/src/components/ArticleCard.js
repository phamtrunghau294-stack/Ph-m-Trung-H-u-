import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';

export default function ArticleCard({item, onPress}) {
  return (
    <Pressable onPress={onPress} style={({pressed}) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.top}>
        <Text style={styles.icon}>{item.icon ?? '📖'}</Text>
        <Text style={styles.arrow}>↗</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
      <Text style={styles.more}>ĐỌC TỔNG QUAN</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#e1e8ef'},
  pressed: {opacity: 0.75},
  top: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  icon: {fontSize: 24},
  arrow: {fontSize: 20, color: '#b17a2e'},
  title: {fontSize: 16, fontWeight: '800', color: '#142b42'},
  subtitle: {fontSize: 12, color: '#64778a', marginTop: 5},
  more: {fontSize: 10, letterSpacing: 1, fontWeight: '800', color: '#b17a2e', marginTop: 15},
});
