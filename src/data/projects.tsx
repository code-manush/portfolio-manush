import React from "react";
import { Layers, GitBranch, Zap, Shield } from "lucide-react";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  duration: string;
  description: string;
  problemStatement: string;
  status: "Live" | "In Progress" | "Archived";
  teamSize: string;
  hurdles: { title: string; description: string }[];
  designDecisions: { label: string; value: string }[];
  outcomes: string[];
  retrospective: string;
  gallery: string[];
  features: string[];
  tech: string[];
  image: string;
  github: string;
  demo: string;
  accent: string;
  architecture: {
    layers: { name: string; icon: React.ReactNode; items: string[]; color: string }[];
  };
  highlights: { icon: React.ReactNode; label: string; value: string }[];
  visualStyle: {
    theme: "cyberpunk" | "minimal" | "glassmorphic" | "industrial" | "organic";
    background: "particles" | "code-stream" | "gradient" | "grid" | "noise" | "none";
    typography: "sans" | "serif" | "mono";
    imageFrame: "browser" | "mobile" | "glow" | "none";
    borderRadius: "none" | "sm" | "lg" | "full";
  };
  codeSnippet?: string;
};

export const projectsData: Project[] = [
  {
    slug: "truthlens",
    title: "TruthLens",
    tagline: "Multi-Modal Disinformation & Deepfake Tracker",
    role: "Full Stack AI Engineer",
    duration: "2nd Runner-Up · Intellify 4.0",
    status: "Live",
    teamSize: "Team",
    description: "A multi-modal disinformation detection and propagation tracking system designed to analyze the credibility of online information and identify potentially manipulated media.",
    problemStatement: "Online misinformation spans text claims, manipulated web articles, and synthetic media. TruthLens combines local LLM reasoning, live web corroboration, and CNN-based deepfake forensics into a single explainable Credibility Scorecard.",
    hurdles: [
      {
        title: "Multi-Modal Signal Fusion",
        description: "Coordinating content extraction, local LLM credibility analysis, live web search corroboration, and visual deepfake inference required structuring a 4-stage pipeline that feeds into a unified weighted scoring engine."
      }
    ],
    designDecisions: [
      { label: "4-Stage Credibility Pipeline", value: "Combined Trafilatura content extraction, Ollama local LLM analysis, Tavily web corroboration, and Xception + Grad-CAM forensics into an explainable 0–100 Credibility Scorecard and REAL/FAKE verdict." },
      { label: "Multi-Surface Delivery", value: "Shipped the detector across a Next.js web dashboard, a Manifest V3 Chrome extension, and a CLI tool with PDF reporting." }
    ],
    outcomes: [
      "Secured 2nd Runner-Up at Intellify 4.0 among 200+ participating teams.",
      "Delivered explainable deepfake forensics using Xception with Grad-CAM visual heatmaps.",
      "Unified NLP credibility analysis, Tavily web corroboration, and PDF scorecard reporting across Next.js, Chrome Extension, and CLI."
    ],
    retrospective: "Combining local LLM inference with live web corroboration and visual explainability helped make credibility verdicts transparent rather than opaque black-box scores.",
    gallery: [],
    features: [
      "NLP-based misinformation and credibility analysis",
      "Web-based information corroboration using Tavily",
      "Content extraction using Trafilatura",
      "Deepfake detection using an Xception-based model",
      "Grad-CAM-based visual explanations",
      "Credibility scorecard and PDF reporting",
      "Chrome extension and CLI support"
    ],
    tech: ["Python", "NLP", "Xception", "Grad-CAM", "Ollama", "Tavily", "Trafilatura", "Next.js"],
    image: "",
    github: "https://github.com/code-manush/TruthLenss",
    demo: "#",
    accent: "#E8293A",
    highlights: [
      { icon: <Zap className="w-4 h-4" />, label: "Recognition", value: "Intellify 4.0" },
      { icon: <Shield className="w-4 h-4" />, label: "Forensics", value: "Xception + Grad-CAM" },
      { icon: <Layers className="w-4 h-4" />, label: "Corroboration", value: "Ollama + Tavily" },
    ],
    architecture: {
      layers: [
        { name: "Interfaces", icon: <GitBranch className="w-4 h-4" />, items: ["Next.js Dashboard", "Chrome Extension (MV3)", "CLI"], color: "#E8293A" },
        { name: "NLP & Web Pipeline", icon: <Zap className="w-4 h-4" />, items: ["Trafilatura", "Ollama LLM", "Tavily API"], color: "#FF6B35" },
        { name: "Media Forensics", icon: <Layers className="w-4 h-4" />, items: ["Python", "Xception", "Grad-CAM"], color: "#3B82F6" },
      ],
    },
    visualStyle: { theme: "cyberpunk", background: "code-stream", typography: "sans", imageFrame: "browser", borderRadius: "lg" },
  },
  {
    slug: "assetflow",
    title: "AssetFlow",
    tagline: "AI-Powered IT Asset Management Platform",
    role: "Full Stack AI Engineer",
    duration: "Completed",
    status: "Live",
    teamSize: "Team",
    description: "An AI-powered IT asset management platform designed to manage organizational assets, streamline allocation, and provide intelligent asset-related assistance.",
    problemStatement: "Organizations tracking hardware and IT inventory across teams often struggle with fragmented allocation records, reactive maintenance schedules, and static dashboards without contextual decision support.",
    hurdles: [
      {
        title: "Grounding AI Recommendations in Live Inventory",
        description: "Generic LLM responses cannot reason accurately over organizational inventory without up-to-date context. Indexing asset records with Gemini Embeddings and FAISS enabled grounded RAG recommendations via LLaMA."
      }
    ],
    designDecisions: [
      { label: "RAG Architecture", value: "Engineered a retrieval-augmented pipeline using Gemini Embeddings and FAISS for semantic retrieval, paired with LLaMA for grounded asset allocation and maintenance recommendations." },
      { label: "Access Control & Schema", value: "Built relational asset workflows with Prisma and SQL alongside JWT authentication and role-based access control (RBAC)." }
    ],
    outcomes: [
      "Unified asset tracking, allocation, maintenance workflows, and utilization analytics in a TypeScript full-stack platform.",
      "Implemented semantic asset search and contextual recommendations using Gemini Embeddings, FAISS, and LLaMA.",
      "Enforced JWT authentication and role-based access control across organizational workflows."
    ],
    retrospective: "Pairing structured SQL inventory tracking with vector retrieval via FAISS ensured the AI Asset Assistant remained grounded in actual organizational records.",
    gallery: [],
    features: [
      "Asset tracking and allocation",
      "Maintenance management workflows",
      "Asset utilization analytics",
      "Retrieval-augmented AI assistant",
      "Semantic search using Gemini Embeddings and FAISS",
      "LLaMA-based intelligent assistance",
      "Authentication and role-based access control"
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "Prisma", "SQL", "Gemini Embeddings", "FAISS", "LLaMA"],
    image: "",
    github: "https://github.com/code-manush/AssetFlow",
    demo: "#",
    accent: "#3B82F6",
    highlights: [
      { icon: <Zap className="w-4 h-4" />, label: "Retrieval", value: "Gemini + FAISS" },
      { icon: <Shield className="w-4 h-4" />, label: "Security", value: "JWT + RBAC" },
      { icon: <Layers className="w-4 h-4" />, label: "Generation", value: "LLaMA RAG" },
    ],
    architecture: {
      layers: [
        { name: "Frontend", icon: <GitBranch className="w-4 h-4" />, items: ["React", "TypeScript"], color: "#3B82F6" },
        { name: "Backend & Data", icon: <Shield className="w-4 h-4" />, items: ["Node.js", "Express.js", "Prisma", "SQL", "JWT + RBAC"], color: "#E8293A" },
        { name: "RAG Pipeline", icon: <Layers className="w-4 h-4" />, items: ["Gemini Embeddings", "FAISS", "LLaMA"], color: "#10B981" },
      ],
    },
    visualStyle: { theme: "glassmorphic", background: "particles", typography: "sans", imageFrame: "browser", borderRadius: "lg" },
  },
  {
    slug: "traff-iq",
    title: "TRAFF-IQ",
    tagline: "Intelligent Traffic Management · Hackatron Finalist",
    role: "Full Stack AI Engineer",
    duration: "Hackatron · IIIT Gwalior",
    status: "Live",
    teamSize: "Team",
    description: "An intelligent traffic management system that uses YOLOv8 vehicle detection and OpenCV computer vision for real-time traffic analysis, emergency vehicle prioritization, and React/Node.js monitoring.",
    problemStatement: "Static traffic signal cycles cannot adapt to changing lane density or emergency vehicles such as ambulances and fire brigades. TRAFF-IQ analyzes live video feeds to optimize signal timings, prioritize emergency routes, and flag traffic violations.",
    hurdles: [
      {
        title: "Decoupling Computer Vision Inference from Live Relay",
        description: "Running YOLOv8 and OpenCV detection synchronously alongside WebSocket updates creates frame processing bottlenecks. Decoupling the Python vision pipeline from the Node.js and Socket.IO relay kept real-time traffic updates responsive."
      }
    ],
    designDecisions: [
      { label: "Computer Vision Pipeline", value: "Implemented vehicle, emergency service, and rule-based violation detection (red-light jumping, overspeeding, zebra-crossing breaches) using YOLOv8 and OpenCV." },
      { label: "Real-Time Dashboard", value: "Built React and Node.js components connected via Socket.IO with Leaflet spatial views to monitor vehicle density and signal states." }
    ],
    outcomes: [
      "Selected as a Finalist at Hackatron, ABV-IIITM Gwalior among 1,000+ participating teams.",
      "Implemented YOLOv8 and OpenCV pipelines for vehicle detection, emergency prioritization, and traffic violation monitoring.",
      "Delivered a live React and Node.js monitoring dashboard powered by Socket.IO."
    ],
    retrospective: "Designing clean separation between Python computer vision inference and the Node.js Socket.IO relay made live intersection monitoring reliable under hackathon constraints.",
    gallery: [
      "/projects/traff_iq_1.png",
      "/projects/traff_iq_map_1780657901919.png",
      "/projects/traff_iq_signal_1780657916298.png",
      "/projects/traff_iq_dashboard_1780657887410.png"
    ],
    features: [
      "Intelligent traffic management and adaptive signal timing",
      "Vehicle detection using YOLOv8",
      "Computer vision pipelines using OpenCV",
      "Real-time traffic analysis and emergency vehicle prioritization",
      "Rule-based traffic violation detection",
      "React and Node.js dashboard with Socket.IO"
    ],
    tech: ["Python", "YOLOv8", "OpenCV", "React", "Node.js", "Express.js", "Socket.IO"],
    image: "/projects/traff_iq_dashboard_1780657887410.png",
    github: "https://github.com/code-manush/TRAFF-IQ",
    demo: "#",
    accent: "#10B981",
    highlights: [
      { icon: <Zap className="w-4 h-4" />, label: "Achievement", value: "Hackatron Finalist" },
      { icon: <Shield className="w-4 h-4" />, label: "Vision AI", value: "YOLOv8 + OpenCV" },
      { icon: <Layers className="w-4 h-4" />, label: "Real-Time", value: "React + Node.js" },
    ],
    architecture: {
      layers: [
        { name: "Frontend", icon: <GitBranch className="w-4 h-4" />, items: ["React", "React-Leaflet", "Socket.IO Client"], color: "#3B82F6" },
        { name: "Real-Time Relay", icon: <Zap className="w-4 h-4" />, items: ["Node.js", "Express.js", "Socket.IO"], color: "#E8293A" },
        { name: "Vision AI", icon: <Layers className="w-4 h-4" />, items: ["Python", "YOLOv8", "OpenCV"], color: "#FF6B35" },
      ],
    },
    visualStyle: { theme: "cyberpunk", background: "code-stream", typography: "mono", imageFrame: "browser", borderRadius: "none" },
    codeSnippet: `import cv2
import socketio

sio = socketio.Client()
sio.connect('ws://traffic-relay.local')

def process_intersection_feed():
    model = YOLO("yolov8n.pt")
    cap = cv2.VideoCapture("rtsp://camera-01")
    
    while cap.isOpened():
        success, frame = cap.read()
        results = model(frame)
        
        for r in results:
            if "ambulance" in r.names:
                sio.emit("override_signal", {"node": "A14", "state": "GREEN"})
                
process_intersection_feed()`,
  },
  {
    slug: "spenta-engineers",
    title: "Spenta Engineers",
    tagline: "Corporate Manufacturing Web Platform",
    role: "Full Stack Developer",
    duration: "Dec 2025 – June 2026",
    status: "Live",
    teamSize: "Solo",
    description: "Official production website for a precision drilling tools manufacturer, covering UI/UX, frontend implementation, responsive product catalogue, and ongoing maintenance.",
    problemStatement: "Spenta Engineers needed a modern, responsive digital presence representing their precision drilling tools catalogue to a global audience, paired with reliable inquiry workflows.",
    hurdles: [
      {
        title: "Reliable Server-Side Inquiry Handling",
        description: "B2B inquiries needed dependable server-side validation and email delivery without relying on third-party form widgets, handled cleanly through Next.js server actions and Nodemailer."
      }
    ],
    designDecisions: [
      { label: "Rendering Architecture", value: "Adopted Next.js App Router with TypeScript and Tailwind CSS to deliver responsive product pages and structured metadata." },
      { label: "Email Pipeline", value: "Implemented server-side contact processing with Nodemailer for direct B2B inquiry handling." },
    ],
    outcomes: [
      "Led end-to-end development and production deployment of the company's official website.",
      "Built a responsive product catalogue showcasing precision drilling tools.",
      "Handled ongoing website maintenance, performance improvements, and technical support."
    ],
    retrospective: "Structuring the product catalogue around reusable data schemas made ongoing maintenance and catalogue updates straightforward.",
    gallery: [
      "/projects/spenta1.png",
      "/projects/spenta2.png",
      "/projects/spenta3.png",
      "/projects/spenta4.png",
      "/projects/spenta5.png",
      "/projects/spenta6.png",
      "/projects/spenta7.png",
      "/projects/spenta8.png",
      "/projects/spenta9.png",
      "/projects/spenta10.png"
    ],
    features: [
      "Responsive Product Catalogue for precision drilling tools",
      "Server-side Contact Form with Nodemailer",
      "SEO metadata, Sitemap, and Robots configuration",
      "Mobile-first responsive design with Tailwind CSS"
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Nodemailer", "Framer Motion"],
    image: "/projects/spenta1.png",
    github: "https://github.com/code-manush/spenta-engineers",
    demo: "#",
    accent: "#F59E0B",
    highlights: [
      { icon: <Zap className="w-4 h-4" />, label: "Framework", value: "Next.js" },
      { icon: <Shield className="w-4 h-4" />, label: "Catalogue", value: "Precision Tools" },
      { icon: <Layers className="w-4 h-4" />, label: "Routing", value: "App Router" },
    ],
    architecture: {
      layers: [
        { name: "Presentation", icon: <GitBranch className="w-4 h-4" />, items: ["Next.js", "TypeScript", "Tailwind CSS"], color: "#F59E0B" },
        { name: "Server Actions", icon: <Zap className="w-4 h-4" />, items: ["Nodemailer", "Form Validation"], color: "#3B82F6" },
        { name: "SEO Pipeline", icon: <Layers className="w-4 h-4" />, items: ["Metadata", "Sitemap & Robots"], color: "#10B981" },
      ],
    },
    visualStyle: { theme: "industrial", background: "none", typography: "sans", imageFrame: "none", borderRadius: "none" },
    codeSnippet: `// Server Action - B2B Contact Form
export async function submitContact(formData: FormData) {
  'use server';
  
  const email = formData.get('email');
  const inquiry = formData.get('inquiry');
  
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  
  await transporter.sendMail({
    from: '"Spenta Platform" <noreply@spenta.com>',
    to: 'sales@spentaengineers.com',
    subject: \`New Inquiry from \${email}\`,
    text: inquiry.toString()
  });
  
  revalidatePath('/contact');
  return { success: true };
}`,
  },
  {
    slug: "navastitva",
    title: "NavAstitva",
    tagline: "NGO Website & E-Certificate Portal",
    role: "Full Stack Developer Intern",
    duration: "Dec 2025 – May 2026",
    status: "Live",
    teamSize: "Team",
    description: "A MERN-based e-certificate portal and responsive NGO website built for Nav Astitva Foundation to handle certificate generation, issuance, distribution, and public initiatives.",
    problemStatement: "Nav Astitva Foundation needed a responsive web presence alongside an automated e-certificate generation and distribution workflow for beneficiaries across their programs.",
    hurdles: [
      {
        title: "Automated Certificate Issuance & Routing",
        description: "Handling multi-page foundation content alongside automated certificate generation workflows required modular React Router lazy loading and clean MERN REST API endpoints."
      }
    ],
    designDecisions: [
      { label: "MERN E-Certificate Portal", value: "Implemented backend workflows using Node.js, Express.js, and MongoDB to generate, issue, and distribute e-certificates." },
      { label: "Responsive Website Redesign", value: "Refactored key sections with React and Tailwind CSS to improve responsiveness across desktop and mobile devices." }
    ],
    outcomes: [
      "Developed a MERN-based e-certificate portal for certificate generation, issuance, and distribution.",
      "Improved the organization's website with a responsive redesign across devices.",
      "Implemented and maintained scalable certificate-related workflows."
    ],
    retrospective: "Building both the public-facing responsive redesign and the internal certificate issuance workflows gave valuable end-to-end experience on production NGO software.",
    gallery: [
      "/projects/nav1.png",
      "/projects/nav2.png",
      "/projects/nav3.png",
      "/projects/nav4.png",
      "/projects/nav5.png",
      "/projects/nav6.png",
    ],
    features: [
      "MERN-based e-certificate generation, issuance, and distribution",
      "Responsive NGO website redesign",
      "Dynamic reporting, initiatives, and donation pages",
      "Lazy-loaded routing for multi-section views"
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    image: "/projects/nav1.png",
    github: "https://github.com/hck-anmol/NavAstitva",
    demo: "#",
    accent: "#E8293A",
    highlights: [
      { icon: <Shield className="w-4 h-4" />, label: "Portal", value: "E-Certificates" },
      { icon: <Zap className="w-4 h-4" />, label: "Stack", value: "MERN" },
      { icon: <Layers className="w-4 h-4" />, label: "Design", value: "Responsive" },
    ],
    architecture: {
      layers: [
        { name: "Frontend Core", icon: <GitBranch className="w-4 h-4" />, items: ["React.js", "Tailwind CSS", "React Router"], color: "#3B82F6" },
        { name: "Backend & Workflows", icon: <Layers className="w-4 h-4" />, items: ["Node.js", "Express.js", "MongoDB", "REST APIs"], color: "#FF6B35" },
      ],
    },
    visualStyle: { theme: "organic", background: "none", typography: "serif", imageFrame: "browser", borderRadius: "lg" },
    codeSnippet: `// Audit Report Lazy Loading & Chunking
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { PageLoader } from './components/Loaders';

const FinancialAudit = lazy(() => import('./pages/reports/FinancialAudit'));
const ImpactSurvey = lazy(() => import('./pages/reports/ImpactSurvey'));

export const ReportRouter = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route path="audit/2023" element={<FinancialAudit />} />
      <Route path="survey/q4" element={<ImpactSurvey />} />
    </Routes>
  </Suspense>
);`,
  }
];
