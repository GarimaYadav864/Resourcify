
from fastapi import FastAPI

from app.routes.matching import router as matching_router

app = FastAPI(
    title="Resourcify AI Service",
    description="Intelligent Community Resource Matching Engine",
    version="1.0.0",
)

app.include_router(matching_router)


@app.get("/")
def home():
    return {
        "success": True,
        "message": "Resourcify AI Service is running!"
    }


@app.get("/health")
def health_check():
    return {
        "success": True,
        "service": "Resourcify AI",
        "status": "healthy"
    }
