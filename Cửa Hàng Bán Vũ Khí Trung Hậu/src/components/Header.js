import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function Header() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.eyebrow}>BÁCH KHOA SÀI GÒN • SEMINAR</Text>
      <Text style={styles.title}>WEAPON</Text>
      <Text style={styles.titleAccent}>SEMINAR LIBRARY</Text>
      <Text style={styles.sub}>Thư viện học tập về lịch sử, quang học và an toàn</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: {backgroundColor: '#10243a', padding: 22, paddingTop: 30, borderBottomLeftRadius: 24, borderBottomRightRadius: 24},
  eyebrow: {color: '#9eb6cb', fontSize: 11, letterSpacing: 1.4, fontWeight: '700'},
  title: {color: '#fff', fontSize: 30, fontWeight: '900', letterSpacing: 2, marginTop: 12},
  titleAccent: {color: '#e7b65c', fontSize: 19, fontWeight: '800', letterSpacing: 1},
  sub: {color: '#d3dfeb', marginTop: 10, fontSize: 13, lineHeight: 19},
});
