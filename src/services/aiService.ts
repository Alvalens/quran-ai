import { client, getGeminiModel } from '../config/geminiConfig';
import * as quranApi from './quranApi';

const functionDeclarations = [
  {
    name: 'getSurahList',
    description: 'Get a list of all 114 Surahs in the Quran with their numbers and names.',
    parametersJsonSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'getSurahContent',
    description: 'Get the detailed content and all verses of a specific Surah by its number.',
    parametersJsonSchema: {
      type: 'object',
      properties: {
        surahNumber: {
          type: 'number',
          description: 'The number of the Surah (1-114).',
        },
      },
      required: ['surahNumber'],
    },
  },
  {
    name: 'searchQuran',
    description: 'Search for specific keywords or topics within the English translation of the Quranic verses.',
    parametersJsonSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'The search query or topic (e.g., "patience", "charity", "fasting").',
        },
      },
      required: ['query'],
    },
  },
];

const functions = {
  getSurahList: async () => {
    const data = await quranApi.getSurahs();
    return data.map(s => ({ number: s.number, name: s.englishName, translation: s.englishNameTranslation }));
  },
  getSurahContent: async ({ surahNumber }: { surahNumber: number }) => {
    return await quranApi.getSurahDetail(surahNumber);
  },
  searchQuran: async ({ query }: { query: string }) => {
    try {
      return await quranApi.searchVerses(query);
    } catch (err) {
      console.error('AI tool searchQuran failed:', err);
      return []; // Return empty instead of throwing to let AI try other strategies
    }
  },
};

export const getMoodRecommendation = async (mood: string) => {
  const model = getGeminiModel();
  
  const prompt = `You are a compassionate Quranic AI Guide. The user is feeling "${mood}".
  
  YOUR GOAL:
  Recommend 1-2 specific verses from the Quran that provide comfort, guidance, or reflection for this specific mood.
  
  INSTRUCTIONS:
  1. Use the provided tools to find relevant verses.
  2. Structure your response clearly:
     - Start with a brief, warm empathetic message.
     - For each verse, include:
       - The Surah Name and Verse Number.
       - The Arabic text (if you can find it) and English translation.
       - A brief explanation of WHY this verse is relevant to being "${mood}".
  3. Avoid generic advice; keep it grounded in the Quranic text.
  4. Use clean Markdown formatting. Use bold for Surah names and blockquotes for verses.
  
  Keep the tone serene, respectful, and helpful.`;

  const contents: any[] = [{ role: 'user', parts: [{ text: prompt }] }];
  
  let result = await client.models.generateContent({
    model,
    contents,
    config: {
      tools: [{ functionDeclarations }],
    },
  });
  
  // Handle function calls
  let iterations = 0;
  // In the new SDK, result might have functionCalls directly or in result.candidates[0].content
  while (result.functionCalls && result.functionCalls.length > 0 && iterations < 5) {
    const functionCalls = result.functionCalls;
    
    // CRITICAL: We must pass the model's full content back to history, 
    // which includes the functionCall AND any thought_signature/thinking parts.
    // If we only pass the functionCall, the model loses its reasoning state.
    if (result.candidates && result.candidates[0]) {
      contents.push(result.candidates[0].content);
    } else {
      // Fallback if structure is different
      contents.push({ 
        role: 'model', 
        parts: functionCalls.map(call => ({ functionCall: call }))
      });
    }

    const toolResponseParts = [];

    for (const call of functionCalls) {
      const fnName = call.name as keyof typeof functions;
      const fnArgs = call.args;
      
      console.log(`AI calling function: ${fnName}`, fnArgs);
      
      if (functions[fnName]) {
        try {
          const data = await (functions[fnName] as any)(fnArgs);
          toolResponseParts.push({
            functionResponse: {
              name: fnName,
              response: { content: data },
            },
          });
        } catch (err) {
          console.error(`Error in function ${fnName}:`, err);
          toolResponseParts.push({
            functionResponse: {
              name: fnName,
              response: { content: { error: 'Function execution failed' } },
            },
          });
        }
      }
    }

    if (toolResponseParts.length > 0) {
      contents.push({ role: 'user', parts: toolResponseParts });
      result = await client.models.generateContent({
        model,
        contents,
        config: {
          tools: [{ functionDeclarations }],
        },
      });
    } else {
      break;
    }
    iterations++;
  }

  return result.text;
};
