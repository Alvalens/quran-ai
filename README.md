# Quran AI Prototype 🌿

A modern, AI-powered Quran companion built with React Native and Expo. This app combines traditional Quranic wisdom with cutting-edge AI to provide personalized guidance based on your emotional state.

## ✨ Features

* **AI Mood Guide:** Uses Gemini 3 Flash (via Tool Calling) to recommend specific Quranic verses based on how you feel (Peaceful, Inspired, Sad, Anxious).
* **Modern Design:** A serene "White-Greenish" aesthetic designed for focus and tranquility.
* **Smart Search:** Search through the entire Quran for topics, keywords, or specific verses.
* **Surah Explorer:** Complete list of all 114 Surahs with Arabic text and English translations.
* **Offline Favorites:** Save your beloved Surahs to a local SQLite database for quick access.
* **Interactive UI:** Smooth transitions, typewriter effects for AI responses, and native navigation.

## 🛠 Tech Stack (Mobile vs. Web Translation)

For developers coming from a Web background, here is how the tech stack maps:

| Feature              | Mobile Technology                                             | Web Equivalent         |
| :------------------- | :------------------------------------------------------------ | :--------------------- |
| **Framework**  | [Expo](https://expo.dev/) / React Native                         | Next.js / React        |
| **UI Library** | [React Native Paper](https://reactnativepaper.com/)              | Material UI (MUI)      |
| **Styling**    | StyleSheet (Flexbox)                                          | CSS-in-JS / Tailwind   |
| **Navigation** | [React Navigation](https://reactnavigation.org/)                 | React Router           |
| **Database**   | [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) | IndexedDB / PostgreSQL |
| **AI Engine**  | [@google/genai](https://www.npmjs.com/package/@google/genai)     | Gemini SDK             |
| **Icons**      | @expo/vector-icons                                            | Lucide / FontAwesome   |

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v20+)
* [pnpm](https://pnpm.io/)
* [Expo Go](https://expo.dev/client) app on your physical device (to test)

### Setup

1. **Clone the repository**
2. **Install dependencies:**
   ```bash
   pnpm install
   ```
3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. **Start the development server:**
   ```bash
   pnpm start
   ```

   Scan the QR code with your Expo Go app (Android) or Camera app (iOS).

## 📂 Project Structure

* `src/navigation/`: Navigation stacks and tab configurations.
* `src/screens/`: Individual app screens (Home, Detail, AI Mood, etc.).
* `src/services/`: API integration (Quran API) and AI logic (Gemini Tool Calling).
* `src/db/`: SQLite schema and database initialization.
* `src/theme/`: Custom Material Design 3 theme configuration.

## ⚠️ Security Note

This prototype calls the Gemini API directly from the client for development speed. For a production release, it is recommended to move the AI logic to a secure backend proxy to protect your API keys. **AI generated content can be wrong use wisely this is for prototyping uses only**

---

*Built with ❤️ for the Ummah.*
