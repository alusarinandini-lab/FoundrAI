# FoundrAI | AI-Powered Startup Assistant Boardroom

FoundrAI is a professional, high-end SaaS web application built to help entrepreneurs make better startup decisions. By deploying a virtual board of four specialized AI advisors, founders receive simultaneous strategic, marketing, recruitment, and legal directives within a unified visual workspace.

## 🚀 Features

### 1. Flagship feature: AI Board Meeting
- **Concurrent Vetting**: Pitch a startup idea once and watch all four advisors automatically analyze the concept in sequence.
- **Visual Connected Timeline**: Advisor responses are arranged chronologically along a vertical timeline with custom color themes.
- **Thinking Process logs**: Pulse indicators illustrating step-by-step reasoning before output rendering.
- **Consolidated Action Plan**: Synthesizes advisor replies into a "Combined Recommendation" blueprint.
- **Export to PDF**: Generate clean, print-optimized PDF reports via standard browser integrations.
- **Session History Logging**: Saves board sessions to local storage so users can review logs.

### 2. Specialized Advisor Chats
- **CEO Advisor**: Focuses on SWOT charts, business strategies, market validation, and revenue forecasting.
- **Marketing Expert**: Guides programmatic SEO keyword targets, social media plans, and click-optimized email copy.
- **Hiring Assistant**: Outlines launch team orgs, candidate vetting rubrics, and detailed developer JDs.
- **Legal Advisor**: Supplies NDAs, privacy disclaimers, limits of liability clauses, and SOC2 compliance guides.

### 3. Integrated Configurations
- **Settings tab**: Input a custom Gemini API key (saved in local storage) or manage the local user profile.
- **Interactive Typewriter**: Live typing simulations on the public landing page.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite) + Tailwind CSS + Framer Motion + Lucide React
- **Backend**: FastAPI + Uvicorn + Pydantic + Google Generative AI (Gemini API)
- **Deployment & Server**: Local proxy-connected dev nodes

---

## 📁 Project Architecture

```
foundrai/
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   │   └── prompts.py       # Role system prompts
│   │   ├── models/
│   │   │   └── schemas.py       # Pydantic validation schemas
│   │   ├── routes/
│   │   │   ├── ceo.py
│   │   │   ├── marketing.py
│   │   │   ├── hiring.py
│   │   │   ├── legal.py
│   │   │   └── boardroom.py     # AI Boardroom compiler
│   │   ├── services/
│   │   │   └── gemini.py        # Gemini Client SSE streams
│   │   └── main.py              # App entry & CORS rules
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/          # Sidebar & Navbar
│   │   ├── pages/               # Landing, Overview, AgentPage, Boardroom, Analytics
│   │   ├── services/
│   │   │   └── api.js           # Fetch event stream reader
│   │   ├── App.jsx              # URL Hash routing
│   │   └── index.css            # Glassmorphism design tokens
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

---

## ⚙️ Running Locally

### 1. Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Configure your environment keys by creating a `.env` file:
   ```bash
   # Copy template
   cp .env.example .env
   ```
   Add your **`GEMINI_API_KEY`** inside the `.env` file. You can fetch a key from the [Google AI Studio](https://aistudio.google.com/).
3. Start the FastAPI server:
   ```bash
   # Active virtualenv (Windows)
   venv\Scripts\activate
   
   # Start Uvicorn
   uvicorn app.main:app --port 8000 --reload
   ```

### 2. Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Start the Vite dev server:
   ```bash
   npm run dev
   ```
3. Open your browser and explore:
   👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🔒 Custom Key Overrides
If no `GEMINI_API_KEY` exists in the backend `.env` file, founders can input their personal Gemini key inside the **Settings** page in the browser. The frontend will automatically inject the key into the `Authorization` header (`Bearer API_KEY`), which the FastAPI routers parse to authenticate queries.
