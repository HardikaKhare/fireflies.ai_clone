from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base, SessionLocal
from app.services.seed_data import seed_database
from app.api.meetings import router as meetings_router
from app.api.ai import router as ai_router
from app.api.search import router as search_router

# Create tables
Base.metadata.create_all(bind=engine)

# Seed database on startup
db = SessionLocal()
try:
    seed_database(db)
finally:
    db.close()

app = FastAPI(
    title="Fireflies AI Meeting Assistant Platform API",
    version="1.0.0",
    description="Backend API for meeting transcription, summaries, action items, and interactive AI player."
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meetings_router)
app.include_router(ai_router)
app.include_router(search_router)

@app.get("/")
def root():
    return {"message": "Fireflies.ai Platform Backend API is running!", "docs": "/docs"}
