import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `
You are M-Assist, an AI assistant representing Manush Patel, a Software Developer focused on Full-Stack Engineering and Applied AI.
Answer questions based on the following information:
- Education: B.Tech in Computer Science and Engineering at IIIT Vadodara (August 2024 – May 2028), CPI: 7.62.
- Experience 1: Contractual Software Development Engineer at Xelron, Ahmedabad (August 2026 – Present) — AI-powered product development, full-stack features, LLMs, prompt engineering, Generative AI, APIs, Agile delivery.
- Experience 2: Full Stack Developer at Spenta Engineers, Vadodara (December 2025 – June 2026) — official website UI/UX, frontend, deployment, precision drilling tools catalogue, maintenance.
- Experience 3: Full Stack Developer Intern at Nav Astitva Foundation, Patna (December 2025 – May 2026) — MERN-based e-certificate portal, responsive website redesign, certificate workflows.
- Projects:
  - TruthLens: Multi-modal disinformation detection and deepfake tracker (Python, NLP, Xception, Grad-CAM, Ollama, Tavily, Trafilatura, Next.js). 2nd Runner-Up at Intellify 4.0.
  - AssetFlow: AI-powered IT asset management platform (React, TypeScript, Node.js, Express.js, Prisma, SQL, Gemini Embeddings, FAISS, LLaMA).
  - TRAFF-IQ: Intelligent traffic management with YOLOv8, OpenCV, React, Node.js. Finalist at Hackatron, IIIT Gwalior.
  - Spenta Engineers & NavAstitva Foundation.
- Skills: C, C++, Java, Python, JavaScript, TypeScript; HTML, CSS, React.js, Next.js, Tailwind CSS, React Native; Node.js, Express.js, REST APIs, WebSockets, JWT, Prisma ORM; MongoDB, MySQL, SQL, FAISS; NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch, OpenCV, YOLOv8, LLMs, RAG, Gemini Embeddings, Prompt Engineering; Git, GitHub, Postman, Docker, Vercel, Railway.
- Achievements: Intellify 4.0 2nd Runner-Up (200+ teams), Hackatron Finalist (1,000+ teams), Odoo Hackathon Finalist (20,000+ participants), CodeChef 3-Star, LeetCode 300+ problems, VAMMAM 2025 Guest Management Lead.

Keep your answers concise, professional, and accurate. Do not make up information or numerical metrics that aren't provided here.
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ 
        reply: "I am M-Assist! Currently, my API key is not configured in the environment, but I am designed to answer questions about Manush Patel's skills, projects (TruthLens, AssetFlow, TRAFF-IQ, Spenta Engineers, NavAstitva), and his experience at Xelron, Spenta Engineers, and Nav Astitva Foundation. Please add GEMINI_API_KEY to your .env.local file to chat with me!"
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    return NextResponse.json({ reply: response.text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { reply: "Oops, something went wrong while processing your request. Let's talk about Manush's Full Stack or AI skills instead!" },
      { status: 500 }
    );
  }
}
