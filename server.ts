import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-load Gemini AI to prevent server crashes if the key isn't provided/injected yet.
let aiInstance: GoogleGenAI | null = null;
function getAIInstance(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

// ----------------- API ROUTES -----------------

// API Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', keyAvailable: !!process.env.GEMINI_API_KEY });
});

// AI Gift Recommendation Quiz Endpoint
app.post('/api/recommend', async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const { ageGroup, occasion, budget, relationship, aesthetic, colors, giftType } = payload;

    // Build user-friendly context description
    const userPrompt = `Generate exactly 3 creative, cute, and highly specific crochet amigurumi or wear gift ideas.
Details of recipient:
- Age Group: ${ageGroup}
- Occasion: ${occasion}
- Relational Bond: ${relationship}
- Style/Aesthetic: ${aesthetic}
- Gift Silhouette Requested: ${giftType}
- Target Budget: ₹${budget} (Indian Rupees)
- Color Palette Preference: ${Array.isArray(colors) ? colors.join(', ') : colors}

Make sure the suggestions sound cozy, artisanal, Korean-boutique, and Pinterest-cozy. Detail specific amigurumi shapes, stitch types, or accessories in the craft (e.g. "Chubby Sage Green Turtle with a removable flower crown backpack" rather than "Green turtle plushie").`;

    // Rule-based local fallbacks if GEMINI_API_KEY is not configured
    if (!process.env.GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY missing. Generating cute rule-based recommendations.');
      const localRecommendations = [
        {
          title: `Cozy Hand-knit Pastel Blossom ${giftType !== 'any' ? giftType : 'Bouquet'}`,
          description: `A beautifully textured item in ${Array.isArray(colors) ? colors[0] : 'blush pink'} designed specifically for your ${relationship} on this ${occasion}.`,
          estimatedCost: Math.min(budget, 1200),
          difficulty: 'Medium',
          whyItFits: `Perfectly captures the ${aesthetic} spirit with customized fibers suitable for ${ageGroup}.`,
          diyTips: 'Use split-free Turkish cotton, construct in circles starting with a magic ring of 6 single crochets.',
          aestheticTag: aesthetic
        },
        {
          title: `Chubby Amigurumi Companion with customizable ${colors[1] || 'Cream'} scarf`,
          description: `A lovely desktop pocket friend carrying a small heart or lucky clover to bring warmth to your ${relationship}.`,
          estimatedCost: Math.min(budget, 650),
          difficulty: 'Easy',
          whyItFits: `Fills the occasion of ${occasion} with emotional weight and handcrafted authenticity.`,
          diyTips: 'Keep stitches tight to ensure the cloud fiber stuffing remains secure.',
          aestheticTag: aesthetic
        },
        {
          title: `Customized Multi-texture Granny Square ${giftType !== 'any' ? giftType : 'Cozy'}`,
          description: `Interlocked vintage details with customized borders in ${Array.isArray(colors) ? colors.join('/') : 'pastel tones'}.`,
          estimatedCost: Math.min(budget, 1600),
          difficulty: 'Challenging',
          whyItFits: 'A unique premium heritage piece that ages wonderfully.',
          diyTips: 'Slip stitch borders carefully to create standard lay-flat panels.',
          aestheticTag: aesthetic
        }
      ];
      return res.json({ recommendations: localRecommendations });
    }

    const ai = getAIInstance();
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert master of handmade crochet gifts, specializing in amigurumi, Pinterest craft collections, and Korean floral styling.
You provide cute, highly specific recommendations that can be crafted or gifted. Specify actual stitches (e.g. puff stitch, bobble stitch, waffle knit, magic ring start) and fine details (removable accessories, safety eyes, embroidered details) to make it real and warm.
You must return your response in high-fidelity JSON strictly adhering to the specified schema. Output estimatedCost as an integer representing Rupees (INR).`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['recommendations'],
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['title', 'description', 'estimatedCost', 'difficulty', 'whyItFits', 'diyTips', 'aestheticTag'],
                properties: {
                  title: {
                    type: Type.STRING,
                    description: 'Descriptive title of the custom amigurumi or crochet item. Make it sound cute & Korean-boutique premium.'
                  },
                  description: {
                    type: Type.STRING,
                    description: 'Creative description highlighting details, yarn choices (chenille, loop, cotton), and visual appeal.'
                  },
                  estimatedCost: {
                    type: Type.INTEGER,
                    description: 'Fair estimatable cost in Rupees (INR) that fits the requested budget or fair market price.'
                  },
                  difficulty: {
                    type: Type.STRING,
                    enum: ['Easy', 'Medium', 'Challenging'],
                    description: 'Stitching craftsmanship challenge rating.'
                  },
                  whyItFits: {
                    type: Type.STRING,
                    description: 'Warm reason detailing why this fits the occasion, age group, and relationship.'
                  },
                  diyTips: {
                    type: Type.STRING,
                    description: 'Brief craft stitching advice (e.g. start with a magic circle of 6 sc, use worsted yarn, do a double crochet cluster, etc.).'
                  },
                  aestheticTag: {
                    type: Type.STRING,
                    description: 'An elegance tag (e.g., Cottagecore Cozy, Kawaii Pastel, Seoul Minimalist).'
                  }
                }
              }
            }
          }
        }
      }
    });

    const textResponse = response.text || '{}';
    const parsed = JSON.parse(textResponse);
    res.json(parsed);
  } catch (error: any) {
    console.error('Gemini Recommendation Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate recommendations' });
  }
});

// AI Chatbot Assistant Endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { history, message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      // Local delightful fallback response
      const fallbackReplies = [
        "Aww, that sounds so lovely! I’d recommend matching that with some cozy blush pink yarn and a magic loop connection. What do you think?",
        "Oh! For that occasion, bouquets always create an immediate emotional warmth. Have you considered lavender and tulip combinations?",
        "If they love a cozy Cottagecore style, an earthy-toned daisy coaster set or a moss-green bucket hat would be perfect! Let me know if you would like me to detail a pattern.",
        "Crafting is all about patience! If you need any amigurumi sewing tricks (like keeping safety eyes locked), just say the word! 🧶"
      ];
      const randomReply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      return res.json({ reply: randomReply });
    }

    const ai = getAIInstance();
    
    // Format history for chat
    const formattedHistory = (history || []).map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Add current user prompt
    formattedHistory.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: formattedHistory.map((h: any) => h.parts[0].text).join('\n'), // Use content sequence
      config: {
        systemInstruction: `You are "Soothe Yarn", a cozy amigurumi wizard and friendly AI crocheting coach.
Your voice is warm, comforting, encouraging, and uses cute expressions (like "Stitch by stitch", "Magic circle", "Yarn hugs!").
Help the user discover crochet gifting ideas, explain amigurumi terminology beautifully, and encourage their creative heart.
Keep answers relatively short (2-3 paragraphs max) and focus on premium, cute Korean & Korean boutique design aesthetics. Maintain friendly, direct dialogue. Do not recommend buying tools or materials, focus purely on ideas, stories, and craft instructions.`,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error('Gemini Chat Error:', error);
    res.status(500).json({ error: error.message || 'Chatbot failed to respond' });
  }
});

// ----------------- VITE MIDDLEWARE SETUP -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express custom server running on http://localhost:${PORT}`);
  });
}

startServer();
