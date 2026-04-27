import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Text, useTheme, Surface, Avatar } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { getFavorites } from '../services/database';

export const FavoritesScreen = ({ navigation }: any) => {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  const loadFavorites = async () => {
    try {
      const data: any = await getFavorites();
      setFavorites(data);
    } catch (error) {
      console.error('Failed to load favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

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
        <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
          Favorites
        </Text>
        <Text variant="bodyLarge" style={{ opacity: 0.7 }}>
          Your collection of beloved Surahs
        </Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            onPress={() => navigation.navigate('Home', { screen: 'SurahDetail', params: { surahNumber: item.surahNumber } })}
            activeOpacity={0.7}
          >
            <Surface style={styles.card} elevation={1}>
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryContainer }]}>
                <Avatar.Icon size={40} icon="heart" style={{ backgroundColor: 'transparent' }} color={theme.colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>
                  {item.surahNumber}. {item.surahName}
                </Text>
                <Text variant="bodySmall" style={{ opacity: 0.6 }}>
                  Saved on {new Date(item.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <Avatar.Icon size={32} icon="chevron-right" style={{ backgroundColor: 'transparent' }} color="#CCCCCC" />
            </Surface>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Avatar.Icon size={80} icon="heart-outline" style={{ backgroundColor: theme.colors.surfaceVariant }} color={theme.colors.primary} />
            <Text variant="titleLarge" style={{ marginTop: 24, fontWeight: 'bold' }}>No favorites yet</Text>
            <Text variant="bodyMedium" style={{ marginTop: 8, opacity: 0.7, textAlign: 'center', paddingHorizontal: 40 }}>
              Your favorite Surahs will appear here. Start exploring and tap the heart icon!
            </Text>
          </View>
        }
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
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    flex: 1,
    marginTop: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
