import axios from 'axios';

const QURAN_API_BASE = 'https://api.alquran.cloud/v1';

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
}

export interface Ayah {
  number: number;
  text: string;
  surah: {
    number: number;
    name: string;
  };
  numberInSurah: number;
}

export interface SurahDetail {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

export const getSurahs = async (): Promise<Surah[]> => {
  try {
    const response = await axios.get(`${QURAN_API_BASE}/surah`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching Surahs:', error);
    throw error;
  }
};

export const getSurahDetail = async (surahNumber: number): Promise<SurahDetail> => {
  try {
    const response = await axios.get(`${QURAN_API_BASE}/surah/${surahNumber}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching Surah ${surahNumber}:`, error);
    throw error;
  }
};

export const searchVerses = async (query: string): Promise<Ayah[]> => {
  try {
    // Path format: /search/{keyword}/{surah}/{edition}
    // Using en.asad which is standard and searchable
    const response = await axios.get(`${QURAN_API_BASE}/search/${encodeURIComponent(query)}/all/en.asad`);
    return response.data.data.matches || [];
  } catch (error) {
    console.error('Error searching verses:', error);
    throw error;
  }
};

export const getAyah = async (surahNumber: number, ayahNumber: number): Promise<Ayah> => {
  try {
    const response = await axios.get(`${QURAN_API_BASE}/ayah/${surahNumber}:${ayahNumber}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching Ayah ${surahNumber}:${ayahNumber}:`, error);
    throw error;
  }
};
