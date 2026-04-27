import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { Card, Text, Searchbar, useTheme, Surface, Avatar } from 'react-native-paper';
import { getSurahs, Surah } from '../services/quranApi';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const MOODS = [
  { id: 'peaceful', label: 'Peaceful', icon: 'leaf', color: '#81C784' },
  { id: 'motivated', label: 'Inspired', icon: 'lightning-bolt', color: '#FFB74D' },
  { id: 'sad', label: 'Sad', icon: 'weather-rainy', color: '#64B5F6' },
  { id: 'anxious', label: 'Anxious', icon: 'waves', color: '#BA68C8' },
];

export const HomeScreen = ({ navigation }: any) => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const theme = useTheme();

  useEffect(() => {
    loadSurahs();
  }, []);

  const loadSurahs = async () => {
    try {
      const data = await getSurahs();
      setSurahs(data);
    } catch (error) {
      console.error('Failed to load Surahs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSurahs = surahs.filter(
    (surah) =>
      surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      surah.number.toString().includes(searchQuery)
  );

  const handleMood = (mood: string) => {
    navigation.navigate('MoodRecommendation', { mood });
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
            Assalamu Alaikum
          </Text>
          <Text variant="bodyLarge" style={{ opacity: 0.7 }}>
            Find peace in the words of Allah
          </Text>
        </View>
        <Avatar.Icon size={48} icon="account-outline" style={{ backgroundColor: theme.colors.primaryContainer }} />
      </View>

      <FlatList
        data={filteredSurahs}
        keyExtractor={(item) => item.number.toString()}
        ListHeaderComponent={
          <>
            <View style={styles.section}>
              <Text variant="titleLarge" style={styles.sectionTitle}>How are you feeling?</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.moodScroll}>
                {MOODS.map((mood) => (
                  <TouchableOpacity 
                    key={mood.id} 
                    onPress={() => handleMood(mood.id)}
                    activeOpacity={0.7}
                  >
                    <Surface style={[styles.moodCard, { backgroundColor: theme.colors.surface }]} elevation={1}>
                      <Avatar.Icon 
                        size={40} 
                        icon={mood.icon as any} 
                        style={{ backgroundColor: mood.color + '33' }} 
                        color={mood.color}
                      />
                      <Text variant="labelLarge" style={{ marginTop: 8 }}>{mood.label}</Text>
                    </Surface>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <Searchbar
              placeholder="Search Surahs..."
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={styles.searchbar}
              elevation={0}
              mode="bar"
            />

            <Text variant="titleLarge" style={[styles.sectionTitle, { marginTop: 8 }]}>
              Explore Surahs
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            onPress={() => navigation.navigate('SurahDetail', { surahNumber: item.number })}
            activeOpacity={0.7}
          >
            <Surface style={styles.surahCard} elevation={1}>
              <View style={[styles.numberBadge, { backgroundColor: theme.colors.primaryContainer }]}>
                <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>{item.number}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{item.englishName}</Text>
                <Text variant="bodySmall" style={{ opacity: 0.6 }}>{item.englishNameTranslation} • {item.numberOfAyahs} verses</Text>
              </View>
              <Text variant="titleLarge" style={styles.arabicName}>{item.name}</Text>
            </Surface>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    paddingHorizontal: 20,
    marginBottom: 16,
    fontWeight: 'bold',
  },
  moodScroll: {
    paddingHorizontal: 16,
    gap: 12,
  },
  moodCard: {
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    width: 100,
  },
  searchbar: {
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 24,
  },
  surahCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  numberBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arabicName: {
    fontFamily: 'System',
    fontSize: 20,
    color: '#1B5E20',
  },
});
