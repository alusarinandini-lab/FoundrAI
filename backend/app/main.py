import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load local environment settings
load_dotenv()

# Import sub-routers
from app.routes.ceo import router as ceo_router
from app.routes.marketing import router as marketing_router
from app.routes.hiring import router as hiring_router
from app.routes.legal import router as legal_router
from app.routes.boardroom import router as boardroom_router

app = FastAPI(
    title="FoundrAI API Backend",
    description="FastAPI service powered by Gemini API to run specialized startup agents.",
    version="0.1.0"
)

# Set up CORS rules to communicate with React frontend
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(ceo_router)
app.include_router(marketing_router)
app.include_router(hiring_router)
app.include_router(legal_router)
app.include_router(boardroom_router)

@app.get("/api/health", tags=["System Health"])
async def health_check():
    # Verify environment keys are loaded
    api_key_status = "Configured" if os.getenv("GEMINI_API_KEY") else "Missing"
    return {
        "status": "healthy",
        "api_key_configured": api_key_status
    }
