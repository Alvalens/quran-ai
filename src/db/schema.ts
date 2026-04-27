// SQLite schema for user data

export const schema = {
  favorites: `
    CREATE TABLE IF NOT EXISTS favorites (
      id TEXT PRIMARY KEY,
      surahNumber INTEGER NOT NULL UNIQUE,
      surahName TEXT NOT NULL,
      createdAt INTEGER NOT NULL
    );
  `,
  
  bookmarks: `
    CREATE TABLE IF NOT EXISTS bookmarks (
      id TEXT PRIMARY KEY,
      surahNumber INTEGER NOT NULL,
      verseNumber INTEGER NOT NULL,
      verseText TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      UNIQUE(surahNumber, verseNumber)
    );
  `,

  searchHistory: `
    CREATE TABLE IF NOT EXISTS searchHistory (
      id TEXT PRIMARY KEY,
      query TEXT NOT NULL,
      resultType TEXT NOT NULL,
      createdAt INTEGER NOT NULL
    );
  `,
};

export const initializeDatabase = async (db: any) => {
  try {
    await db.execAsync(schema.favorites);
    await db.execAsync(schema.bookmarks);
    await db.execAsync(schema.searchHistory);
    console.log('Database tables created successfully');
  } catch (error) {
    console.error('Error initializing database tables:', error);
  }
};
