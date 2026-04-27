import React, { useState } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Searchbar, Text, useTheme, Surface, Avatar } from 'react-native-paper';
import { searchVerses, Ayah } from '../services/quranApi';
import { addSearchHistory } from '../services/database';

export const SearchScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const data = await searchVerses(searchQuery);
      setResults(data);
      await addSearchHistory(searchQuery, 'verse');
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
          Search
        </Text>
        <Text variant="bodyLarge" style={{ opacity: 0.7 }}>
          Discover wisdom across the Quran
        </Text>
      </View>

      <Searchbar
        placeholder="Keywords, topics, or verses..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        onSubmitEditing={handleSearch}
        style={styles.searchbar}
        elevation={0}
        mode="bar"
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item, index) => `${item.number}-${index}`}
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => navigation.navigate('SurahDetail', { surahNumber: item.surah.number })}
              activeOpacity={0.7}
            >
              <Surface style={styles.resultCard} elevation={1}>
                <View style={styles.resultHeader}>
                  <View style={[styles.surahBadge, { backgroundColor: theme.colors.primaryContainer }]}>
                    <Text style={{ color: theme.colors.primary, fontSize: 10, fontWeight: 'bold' }}>S{item.surah.number}</Text>
                  </View>
                  <Text variant="titleSmall" style={{ fontWeight: 'bold', marginLeft: 8 }}>
                    {item.surah.name} • Verse {item.numberInSurah}
                  </Text>
                </View>
                <Text variant="bodyMedium" style={styles.verseText}>
                  {item.text}
                </Text>
              </Surface>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            searchQuery && !loading ? (
              <View style={styles.emptyContainer}>
                <Avatar.Icon size={80} icon="magnify-close" style={{ backgroundColor: theme.colors.surfaceVariant }} color={theme.colors.primary} />
                <Text variant="titleLarge" style={{ marginTop: 24, fontWeight: 'bold' }}>No results found</Text>
                <Text variant="bodyMedium" style={{ marginTop: 8, opacity: 0.7 }}>Try searching for "patience", "heart", or "mercy".</Text>
              </View>
            ) : null
          }
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  searchbar: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  listContent: {
    paddingBottom: 24,
  },
  resultCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  surahBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  verseText: {
    lineHeight: 24,
    color: '#2C3E50',
    opacity: 0.9,
  },
  emptyContainer: {
    marginTop: 60,
    alignItems: 'center',
  },
});
