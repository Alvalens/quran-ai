import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { Text, useTheme, Surface, IconButton, Avatar } from 'react-native-paper';
import { getMoodRecommendation } from '../services/aiService';
import Markdown from 'react-native-markdown-display';

export const MoodRecommendationScreen = ({ route, navigation }: any) => {
  const { mood } = route.params;
  const [recommendation, setRecommendation] = useState<string>('');
  const [displayedText, setDisplayedText] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fetchRecommendation();
  }, [mood]);

  useEffect(() => {
    if (recommendation) {
      setDisplayedText('');
      let index = 0;
      // Faster typing speed: 5ms per character, or multiple characters at once
      const interval = setInterval(() => {
        // Type 3 characters at a time for better perceived speed
        const nextIndex = Math.min(index + 3, recommendation.length);
        setDisplayedText(recommendation.substring(0, nextIndex));
        index = nextIndex;
        
        if (index >= recommendation.length) {
          clearInterval(interval);
        }
      }, 10);
      return () => clearInterval(interval);
    }
  }, [recommendation]);

  const fetchRecommendation = async () => {
    setLoading(true);
    setRecommendation('');
    setDisplayedText('');
    fadeAnim.setValue(0);
    try {
      const response = await getMoodRecommendation(mood);
      setRecommendation(response || 'No recommendation found.');
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      console.error('Error getting recommendation:', error);
      setRecommendation('Failed to get recommendation from AI. Please check your connection or try again later.');
    } finally {
      setLoading(false);
    }
  };

  const markdownStyles = {
    body: {
      color: '#2C3E50',
      fontSize: 16,
      lineHeight: 24,
    },
    blockquote: {
      backgroundColor: '#F1F8E9',
      borderLeftColor: '#1B5E20',
      borderLeftWidth: 4,
      paddingHorizontal: 16,
      paddingVertical: 8,
      marginVertical: 12,
      borderRadius: 4,
    },
    heading3: {
      color: '#1B5E20',
      fontWeight: 'bold',
      marginTop: 16,
      marginBottom: 8,
    },
    strong: {
      fontWeight: 'bold',
      color: '#1B5E20',
    },
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Surface style={styles.topBar} elevation={0}>
        <IconButton icon="arrow-left" onPress={() => navigation.goBack()} />
        <Text variant="titleLarge" style={{ fontWeight: 'bold' }}>
          {mood.charAt(0).toUpperCase() + mood.slice(1)} Recommendation
        </Text>
        <View style={{ width: 48 }} /> 
      </Surface>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.aiHeader}>
          <Avatar.Icon size={64} icon="robot" style={{ backgroundColor: theme.colors.primaryContainer }} color={theme.colors.primary} />
          <Text variant="titleMedium" style={{ marginTop: 12, fontWeight: 'bold' }}>Quranic AI Guide</Text>
          <Text variant="bodySmall" style={{ opacity: 0.6 }}>Analyzing verses for your mood...</Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={{ marginTop: 16, opacity: 0.7 }}>Seeking guidance from the Quran...</Text>
          </View>
        ) : (
          recommendation ? (
            <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
              <Surface style={styles.chatBubble} elevation={1}>
                <Markdown style={markdownStyles}>
                  {displayedText}
                </Markdown>
              </Surface>
            </Animated.View>
          ) : null
        )}

        {!loading && recommendation && (
          <TouchableOpacity 
            style={[styles.retryButton, { borderColor: theme.colors.primary }]}
            onPress={fetchRecommendation}
          >
            <IconButton icon="refresh" size={20} iconColor={theme.colors.primary} />
            <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>Get another perspective</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  aiHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  loadingContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  chatBubble: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 24,
    borderBottomLeftRadius: 4,
    width: '100%',
    marginBottom: 24,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 16,
    borderWidth: 1,
    borderRadius: 100,
    marginTop: 16,
    marginBottom: 40,
  },
});
