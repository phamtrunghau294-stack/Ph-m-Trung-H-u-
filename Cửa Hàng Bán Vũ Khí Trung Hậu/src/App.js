import React, {useMemo, useState} from 'react';
import {SafeAreaView, ScrollView, View, Text, TextInput, Pressable, StyleSheet, StatusBar} from 'react-native';
import Header from './components/Header';
import ArticleCard from './components/ArticleCard';
import {articles, categories, categoryName} from './data/catalog';

export default function App() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => articles.filter(item =>
    (filter === 'all' || item.category === filter) &&
    `${item.title} ${item.subtitle} ${item.description}`.toLowerCase().includes(query.toLowerCase())
  ), [filter, query]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#10243a" />
      <ScrollView contentContainerStyle={styles.content}>
        <Header />
        {selected ? (
          <View style={styles.detail}>
            <Pressable onPress={() => setSelected(null)}><Text style={styles.back}>← QUAY LẠI THƯ VIỆN</Text></Pressable>
            <Text style={styles.detailCategory}>{categoryName(selected.category).toUpperCase()}</Text>
            <Text style={styles.detailTitle}>{selected.title}</Text>
            <Text style={styles.detailSubtitle}>{selected.subtitle}</Text>
            <Text style={styles.body}>{selected.description}</Text>
            <Text style={styles.section}>ĐIỂM CHÍNH</Text>
            {selected.facts.map((fact, index) => (
              <View key={fact} style={styles.fact}><Text style={styles.number}>{String(index + 1).padStart(2, '0')}</Text><Text style={styles.factText}>{fact}</Text></View>
            ))}
            <View style={styles.warning}><Text style={styles.warningTitle}>LƯU Ý AN TOÀN</Text><Text style={styles.warningText}>{selected.safety}</Text></View>
          </View>
        ) : (
          <View style={styles.main}>
            <Text style={styles.heading}>Khám phá chủ đề</Text>
            <Text style={styles.caption}>Nội dung giáo dục • Không phải cửa hàng giao dịch vũ khí</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
              <Pressable onPress={() => setFilter('all')} style={[styles.chip, filter === 'all' && styles.activeChip]}><Text style={[styles.chipText, filter === 'all' && styles.activeChipText]}>Tất cả</Text></Pressable>
              {categories.map(c => <Pressable key={c.id} onPress={() => setFilter(c.id)} style={[styles.chip, filter === c.id && styles.activeChip]}><Text style={[styles.chipText, filter === c.id && styles.activeChipText]}>{c.icon} {c.title}</Text></Pressable>)}
            </ScrollView>
            <TextInput value={query} onChangeText={setQuery} placeholder="Tìm chủ đề học tập..." placeholderTextColor="#8b98a5" style={styles.search} />
            <Text style={styles.count}>{visible.length} CHỦ ĐỀ</Text>
            {visible.map(item => <ArticleCard key={item.id} item={{...item, icon: categories.find(c => c.id === item.category)?.icon}} onPress={() => setSelected(item)} />)}
            {visible.length === 0 && <Text style={styles.empty}>Không tìm thấy chủ đề phù hợp.</Text>}
            <View style={styles.notice}>
              <Text style={styles.noticeTitle}>NGUYÊN TẮC AN TOÀN</Text>
              <Text style={styles.noticeText}>Không chạm hoặc di chuyển vật thể nghi là vũ khí, đạn dược. Giữ khoảng cách và báo cơ quan có trách nhiệm.</Text>
            </View>
          </View>
        )}
        <Text style={styles.footer}>PHẠM TRUNG HẬU • MSSV 26008403{"\n"}Tài liệu học tập – kiểm chứng pháp luật hiện hành trước khi sử dụng</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#f3f6f9'},
  content: {paddingBottom: 24},
  main: {paddingHorizontal: 18, paddingTop: 22},
  heading: {fontSize: 23, fontWeight: '900', color: '#142b42'},
  caption: {fontSize: 12, color: '#718195', marginTop: 5},
  chips: {marginVertical: 16},
  chip: {paddingHorizontal: 13, paddingVertical: 9, borderRadius: 20, backgroundColor: '#e6edf3', marginRight: 8},
  activeChip: {backgroundColor: '#173b5b'},
  chipText: {fontSize: 11, color: '#40566b', fontWeight: '700'},
  activeChipText: {color: '#fff'},
  search: {backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 15, paddingVertical: 12, borderWidth: 1, borderColor: '#e0e7ed', color: '#142b42'},
  count: {fontSize: 10, letterSpacing: 1.3, color: '#8795a3', fontWeight: '800', marginTop: 20, marginBottom: 10},
  empty: {padding: 22, color: '#65778a', textAlign: 'center'},
  notice: {backgroundColor: '#fff4df', borderColor: '#f0d49d', borderWidth: 1, borderRadius: 14, padding: 15, marginTop: 8},
  noticeTitle: {color: '#8b5a18', fontWeight: '900', fontSize: 11, letterSpacing: 1},
  noticeText: {color: '#634d2f', fontSize: 12, lineHeight: 18, marginTop: 6},
  detail: {padding: 20},
  back: {color: '#a16d28', fontWeight: '900', fontSize: 11, letterSpacing: 1, marginBottom: 25},
  detailCategory: {color: '#a16d28', fontWeight: '900', fontSize: 10, letterSpacing: 1.5},
  detailTitle: {fontSize: 27, lineHeight: 33, fontWeight: '900', color: '#142b42', marginTop: 8},
  detailSubtitle: {color: '#738397', marginTop: 6, fontSize: 13},
  body: {color: '#34495e', fontSize: 15, lineHeight: 24, marginTop: 20},
  section: {color: '#142b42', fontWeight: '900', fontSize: 12, letterSpacing: 1.2, marginTop: 28, marginBottom: 12},
  fact: {flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#e0e7ed'},
  number: {color: '#b17a2e', fontWeight: '900', width: 35, fontSize: 12},
  factText: {flex: 1, color: '#34495e', fontSize: 13, lineHeight: 20},
  warning: {backgroundColor: '#fff4df', borderRadius: 14, padding: 15, marginTop: 22},
  warningTitle: {color: '#8b5a18', fontWeight: '900', fontSize: 11, letterSpacing: 1},
  warningText: {color: '#634d2f', fontSize: 13, lineHeight: 20, marginTop: 7},
  footer: {textAlign: 'center', color: '#91a0ae', fontSize: 9, lineHeight: 16, marginHorizontal: 20, marginTop: 24, letterSpacing: 0.5},
});
