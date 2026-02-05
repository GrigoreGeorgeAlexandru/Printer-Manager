from fastapi import FastAPI
from app.db.session import SessionLocal

app = FastAPI()

@app.get("/health")
def health_check():
    db = SessionLocal()
    db.execute("SELECT 1")
    db.close()
    return {"status": "Database connected"}
