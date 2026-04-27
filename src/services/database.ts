import * as SQLite from 'expo-sqlite';
import { initializeDatabase } from '../db/schema';

let db: SQLite.SQLiteDatabase | null = null;

export const initDB = async () => {
  if (db) return db;
  
  try {
    db = await SQLite.openDatabaseAsync('quran-ai.db');
    await initializeDatabase(db);
  } catch (error) {
    console.error('Database initialization error:', error);
  }
  return db;
};

export const getDB = async () => {
  if (!db) {
    const initializedDb = await initDB();
    if (!initializedDb) throw new Error('Failed to initialize database');
    return initializedDb;
  }
  return db;
};

export const addFavorite = async (surahNumber: number, surahName: string) => {
  const database = await getDB();
  const id = `fav_${surahNumber}`;
  
  await database.runAsync(
    'INSERT OR REPLACE INTO favorites (id, surahNumber, surahName, createdAt) VALUES (?, ?, ?, ?)',
    [id, surahNumber, surahName, Date.now()]
  );
};

export const removeFavorite = async (surahNumber: number) => {
  const database = await getDB();
  await database.runAsync('DELETE FROM favorites WHERE surahNumber = ?', [surahNumber]);
};

export const getFavorites = async () => {
  const database = await getDB();
  return database.getAllAsync('SELECT * FROM favorites ORDER BY createdAt DESC');
};

export const addBookmark = async (surahNumber: number, verseNumber: number, verseText: string) => {
  const database = await getDB();
  const id = `bm_${surahNumber}_${verseNumber}`;
  
  await database.runAsync(
    'INSERT OR REPLACE INTO bookmarks (id, surahNumber, verseNumber, verseText, createdAt) VALUES (?, ?, ?, ?, ?)',
    [id, surahNumber, verseNumber, verseText, Date.now()]
  );
};

export const removeBookmark = async (surahNumber: number, verseNumber: number) => {
  const database = await getDB();
  await database.runAsync(
    'DELETE FROM bookmarks WHERE surahNumber = ? AND verseNumber = ?',
    [surahNumber, verseNumber]
  );
};

export const getBookmarks = async () => {
  const database = await getDB();
  return database.getAllAsync('SELECT * FROM bookmarks ORDER BY createdAt DESC');
};

export const addSearchHistory = async (query: string, resultType: string) => {
  const database = await getDB();
  const id = `search_${Date.now()}`;
  
  await database.runAsync(
    'INSERT INTO searchHistory (id, query, resultType, createdAt) VALUES (?, ?, ?, ?)',
    [id, query, resultType, Date.now()]
  );
};

export const getSearchHistory = async (limit = 10) => {
  const database = await getDB();
  return database.getAllAsync(
    'SELECT * FROM searchHistory ORDER BY createdAt DESC LIMIT ?',
    [limit]
  );
};
