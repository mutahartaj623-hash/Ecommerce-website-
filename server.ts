import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely, handling missing keys gracefully
let aiClient: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  try {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API Client initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize Gemini API Client:", err);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined in environment variables. AI operations will run in simulation mode.");
}

// ---------------- API ENDPOINTS ----------------

// 1. Health Status & API configuration check
app.get("/api/config", (req, res) => {
  res.json({
    geminiActive: !!aiClient,
    supabaseActive: !!(process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY),
    isProduction: process.env.NODE_ENV === "production"
  });
});

// 2. AI Recommendation Endpoint
app.post("/api/gemini/recommend", async (req, res) => {
  const { mood, budget, category, products } = req.body;

  if (!aiClient) {
    // Elegant fallback simulation if no key is entered
    console.log("Running simulated AI recommendations...");
    const filtered = (products || [])
      .filter((p: any) => {
        if (category && category !== "All" && p.category !== category) return false;
        if (budget && p.price > budget) return false;
        return true;
      })
      .slice(0, 3);
    
    // Add custom simulated reasons
    const recommendations = filtered.map((p: any) => ({
      id: p.id,
      reason: `Selected for your "${mood || "classic"}" style profile, offering elite craftsman detail within budget constraints.`
    }));

    return res.json({
      success: true,
      simulation: true,
      message: "Showing high-matching matches curated by local matching logic (provide your GEMINI_API_KEY to unlock actual Gemini deep reasoning insights!).",
      recommendations
    });
  }

  try {
    const productSubset = (products || []).map((p: any) => ({
      id: p.id,
      name: p.name,
      tagline: p.tagline,
      brand: p.brand,
      price: p.price,
      category: p.category
    }));

    const prompt = `You are the chief concierge stylist at AURA Luxe, an elite and premium e-commerce house.
Your client profile:
- Aesthetics / Mood: ${mood || 'unspecified luxury'}
- Limit Price / Budget: $${budget || 'unspecified'}
- Category preference: ${category || 'all'}

Available Luxury Catalog subset:
${JSON.stringify(productSubset, null, 2)}

Select at most 3 items from the catalog that best match this profile. For each selected item, formulate a highly tailored, luxurious, brief 1-sentence explanation of why it fits their refined taste perfectly.
Your response MUST be a valid JSON list matching this custom schema structure:
[
  { "id": "product_id_here", "reason": "luxurious bespoke reason..." }
]`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "The product's ID" },
              reason: { type: Type.STRING, description: "tailored 1-sentence luxury stylist justification" }
            },
            required: ["id", "reason"]
          }
        },
        temperature: 0.7
      }
    });

    const text = response.text || "[]";
    const parsedRecommendations = JSON.parse(text.trim());

    res.json({
      success: true,
      simulation: false,
      recommendations: parsedRecommendations
    });
  } catch (error: any) {
    console.error("Gemini recommendation error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. AI Personal Stylist Chat Assistant (Streaming/Chat)
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, currentMessage, products } = req.body;

  if (!aiClient) {
    // Simulated elegant chatbot response
    const greetings = [
      "In order to provide true bespoke styling, my cognitive matrix needs a GEMINI_API_KEY. However, as your local assistant, I can note that our Chronographs and Acoustics are currently highly popular.",
      "How delightful to chat with you! Let me share that AURA Switzerland's mechanical craftsmanship makes our watches the absolute jewel of this collection.",
      "I am currently operating in boutique standby mode. Once my Gemini systems are fueled, I can model an entire seasonal look for you."
    ];
    const phrase = greetings[Math.floor(Math.random() * greetings.length)];
    return res.json({
      success: true,
      simulation: true,
      text: `${phrase}\n\n*(Setup instructions: To enable deep learning styling and active conversations, please populate your GEMINI_API_KEY in the Secrets panel!)*`
    });
  }

  try {
    const catalogString = (products || []).map((p: any) => 
      `- ${p.name} ($${p.price} in ${p.category}): "${p.tagline}". Code: \`${p.id}\``
    ).join("\n");

    const systemInstruction = `You are a high-end, extremely polished personal shopper and luxury stylist named "Aura Concierge".
You speak with elegance, sophistication, and professional posture. Never use raw tech jargon or sound robotic. 
Use a warm, elite-class tone.
You have access to the active curated store catalog:
${catalogString}

Goals:
1. Always assist the client in matching their desires to products in this catalog.
2. Recommend specific items from our catalog by their exact name and specify their custom look.
3. Keep answers compact but full of sensory, evocative styling imagery (e.g. "warm walnut wood resonance", "fine Swiss beveling").
4. If they ask for things we don't have, politely steer them back with alternative combinations from the catalog (e.g., if they ask for shoes, suggest our Atelier Overcoat or Giza cotton shirt to complete the look).`;

    const chatMessages = (messages || []).map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Add current message
    chatMessages.push({
      role: 'user',
      parts: [{ text: currentMessage }]
    });

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatMessages,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.75,
      }
    });

    res.json({
      success: true,
      simulation: false,
      text: response.text
    });
  } catch (error: any) {
    console.error("Gemini chat error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ---------------- VITE MIDDLEWARE SETUP ----------------

async function initializeVite() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Loading Vite Dev Middlewares...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production files from /dist...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

initializeVite().catch(err => {
  console.error("Vite initialization failed:", err);
});
