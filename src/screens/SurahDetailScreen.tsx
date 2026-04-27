import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Text, IconButton, useTheme, Surface, Avatar } from 'react-native-paper';
import { getSurahDetail, SurahDetail } from '../services/quranApi';
import { addBookmark, removeBookmark, addFavorite, removeFavorite, getFavorites } from '../services/database';

export const SurahDetailScreen = ({ route, navigation }: any) => {
  const { surahNumber } = route.params;
  const [surah, setSurah] = useState<SurahDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookmarkedVerses, setBookmarkedVerses] = useState<number[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    loadSurah();
    checkFavorite();
  }, [surahNumber]);

  const loadSurah = async () => {
    try {
      const data = await getSurahDetail(surahNumber);
      setSurah(data);
    } catch (error) {
      console.error('Failed to load Surah:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    try {
      const favorites: any = await getFavorites();
      const found = favorites.some((f: any) => f.surahNumber === surahNumber);
      setIsFavorite(found);
    } catch (error) {
      console.error('Error checking favorite:', error);
    }
  };

  const toggleFavorite = async () => {
    if (!surah) return;
    try {
      if (isFavorite) {
        await removeFavorite(surahNumber);
      } else {
        await addFavorite(surahNumber, surah.englishName);
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const handleBookmark = async (verseNumber: number, verseText: string) => {
    if (bookmarkedVerses.includes(verseNumber)) {
      await removeBookmark(surahNumber, verseNumber);
      setBookmarkedVerses(bookmarkedVerses.filter((v) => v !== verseNumber));
    } else {
      await addBookmark(surahNumber, verseNumber, verseText);
      setBookmarkedVerses([...bookmarkedVerses, verseNumber]);
    }
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!surah) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <Text>Failed to load Surah</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Surface style={styles.topBar} elevation={0}>
        <IconButton icon="arrow-left" onPress={() => navigation.goBack()} />
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text variant="titleLarge" style={{ fontWeight: 'bold' }}>{surah.englishName}</Text>
          <Text variant="bodySmall" style={{ opacity: 0.6 }}>{surah.numberOfAyahs} Verses</Text>
        </View>
        <IconButton
          icon={isFavorite ? 'heart' : 'heart-outline'}
          iconColor={isFavorite ? '#ff4081' : undefined}
          onPress={toggleFavorite}
        />
      </Surface>

      <FlatList
        data={surah.ayahs}
        keyExtractor={(item) => item.number.toString()}
        ListHeaderComponent={
          <Surface style={styles.surahHeader} elevation={1}>
            <Text variant="displayMedium" style={styles.arabicTitle}>{surah.name}</Text>
            <View style={styles.divider} />
            <Text variant="bodyMedium" style={styles.bismillah}>
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </Text>
          </Surface>
        }
        renderItem={({ item }) => (
          <Surface style={styles.verseCard} elevation={0}>
            <View style={styles.verseHeader}>
              <View style={styles.verseNumberContainer}>
                <Text style={styles.verseNumberText}>{item.numberInSurah}</Text>
              </View>
              <View style={styles.verseActions}>
                <IconButton 
                  icon="share-variant-outline" 
                  size={20} 
                  onPress={() => {}} 
                />
                <IconButton
                  icon={bookmarkedVerses.includes(item.numberInSurah) ? 'bookmark' : 'bookmark-outline'}
                  onPress={() => handleBookmark(item.numberInSurah, item.text)}
                  size={20}
                />
              </View>
            </View>
            <Text variant="bodyLarge" style={styles.verseText}>
              {item.text}
            </Text>
          </Surface>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    backgroundColor: 'transparent',
  },
  surahHeader: {
    margin: 20,
    padding: 30,
    borderRadius: 24,
    backgroundColor: '#1B5E20',
    alignItems: 'center',
  },
  arabicTitle: {
    color: '#FFFFFF',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    width: '60%',
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginBottom: 16,
  },
  bismillah: {
    color: '#FFFFFF',
    fontSize: 18,
    opacity: 0.9,
  },
  listContent: {
    paddingBottom: 32,
  },
  verseCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  verseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  verseNumberContainer: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  verseNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  verseActions: {
    flexDirection: 'row',
  },
  verseText: {
    lineHeight: 28,
    color: '#2C3E50',
  },
});
