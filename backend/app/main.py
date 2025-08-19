from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes import router as api_router

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Leave Management System")
app.include_router(api_router, prefix="/api")
# ✅ Allow frontend (React) to call FastAPI
origins = [
    "http://localhost:3000",  # React dev server
    "http://127.0.0.1:3000"
]

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ All routes now prefixed with /api
app.include_router(api_router, prefix="/api")
