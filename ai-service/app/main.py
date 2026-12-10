from fastapi import FastAPI

app = FastAPI(
    title="Smart Inventory AI Service",
    description="AI and Machine Learning service for Smart Inventory Analytics",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "Smart Inventory AI Service is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "inventory-ai"
    }