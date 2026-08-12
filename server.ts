import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// API: AI Travel Assistant
app.post('/api/ai/assistant', async (req, res) => {
  try {
    const { userQuery, contextPackage } = req.body;
    if (!userQuery) {
      return res.status(400).json({ error: 'userQuery is required' });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback intelligent response if API key is not configured in environment
      return res.json({
        reply: `Welcome to Travelora! Based on your query "${userQuery}", I recommend exploring our top luxury destinations like Dubai, Maldives, Istanbul, or Switzerland. Our packages start from $699 with all-inclusive 5-star accommodations, VIP transfers, and curated excursions!`,
        suggestedDestinations: ['Dubai', 'Maldives', 'Istanbul', 'Switzerland'],
        isFallback: true,
      });
    }

    const systemPrompt = `You are "Travelora AI", an elite luxury travel advisor and concierge for Travelora Travel & Tours Platform.
Your tone is warm, sophisticated, expert, and helpful.
Answer user travel questions concise and engagingly (max 2-3 short paragraphs).
Highlight Travelora's offerings: Dubai (7 Days, $899), Maldives (10 Days, $1899), Istanbul & Cappadocia (8 Days, $749), Swiss Alps (6 Days, $1299), Bali (7 Days, $699), Paris (5 Days, $1099).
If the user mentions budget, duration, or preferences, recommend matching packages.`;

    const contents = contextPackage
      ? `User is viewing package "${contextPackage.title}" in ${contextPackage.destinationName}. User asks: ${userQuery}`
      : `User travel question: ${userQuery}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    return res.json({
      reply: response.text || 'I would be delighted to assist you with planning your dream journey.',
    });
  } catch (error: any) {
    console.error('Gemini Assistant Error:', error);
    return res.json({
      reply:
        'I am currently experiencing a high volume of inquiries. Please explore our featured travel packages or request a custom trip itinerary directly from our travel experts!',
      error: error.message,
    });
  }
});

// API: AI Trip Planner
app.post('/api/ai/planner', async (req, res) => {
  try {
    const { destination, startDate, durationDays, travelGroup, budgetLevel, interests } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      // Return structured fallback itinerary
      const fallbackDays = Array.from({ length: Math.min(durationDays || 5, 7) }, (_, i) => ({
        day: i + 1,
        theme: i === 0 ? 'Arrival & Welcome Dinner' : i === 1 ? 'Iconic Sightseeing' : i === 2 ? 'Cultural Exploration' : 'Leisure & Departure',
        morning: `Morning tour of top landmarks and scenic viewpoints in ${destination || 'your destination'}.`,
        afternoon: `Gourmet lunch and curated outdoor experience suited for ${interests?.join(', ') || 'relaxation'}.`,
        evening: `Sunset cocktails followed by fine dining at a highly rated local establishment.`,
        diningRecommendation: `Michelin-star or traditional heritage restaurant in ${destination || 'city center'}.`,
      }));

      return res.json({
        tripTitle: `${durationDays || 5}-Day Bespoke Journey to ${destination || 'Your Chosen Destination'}`,
        destination: destination || 'Global Luxury Spot',
        durationDays: durationDays || 5,
        estimatedBudget: `${budgetLevel || 'Balanced ($$)'} (~$${(durationDays || 5) * 250} - $${(durationDays || 5) * 450} total)`,
        recommendedHotels: ['5-Star Luxury Palace Hotel', 'Boutique Heritage Resort'],
        dailyPlan: fallbackDays,
        insiderTips: [
          'Book VIP skip-the-line access for popular museums 2 weeks in advance.',
          'Arrange private airport transfers through Travelora for seamless transport.',
          'Keep local currency handy for artisanal traditional markets.',
        ],
        packingSuggestions: ['Comfortable luxury footwear', 'Smart casual dinner attire', 'Universal power adapter', 'Sun protection & sunglasses'],
        isFallback: true,
      });
    }

    const prompt = `Generate a detailed, luxury travel itinerary for:
Destination: ${destination}
Duration: ${durationDays} Days
Start Date: ${startDate || 'Upcoming'}
Travel Group: ${travelGroup}
Budget Level: ${budgetLevel}
Interests/Activities: ${interests ? interests.join(', ') : 'Sightseeing, Culture, Dining'}

Respond strictly with a valid JSON object matching this structure:
{
  "tripTitle": "string",
  "destination": "string",
  "durationDays": number,
  "estimatedBudget": "string",
  "recommendedHotels": ["string"],
  "dailyPlan": [
    {
      "day": number,
      "theme": "string",
      "morning": "string",
      "afternoon": "string",
      "evening": "string",
      "diningRecommendation": "string"
    }
  ],
  "insiderTips": ["string"],
  "packingSuggestions": ["string"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        systemInstruction: 'You are Travelora’s master AI itinerary generator creating high-end, realistic travel schedules.',
        temperature: 0.7,
      },
    });

    const jsonText = response.text || '{}';
    const parsedData = JSON.parse(jsonText);

    return res.json(parsedData);
  } catch (error: any) {
    console.error('Gemini Planner Error:', error);
    return res.status(500).json({ error: 'Failed to generate itinerary. Please try again.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Travelora server running on http://localhost:${PORT}`);
  });
}

startServer();
