from fastapi import FastAPI
from app.db.session import SessionLocal
from app.api import printers, companies, reservations
from app.api.deps import get_db
from app.db.session import SessionLocal
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(debug=True, title="Printer Manager API",version="1.0.0", docs_url="/docs",
    openapi_url="/openapi.json")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173","http://localhost:5173","http://localhost:3000",
        "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
def root():
    return {"status": "ok"}


@app.get("/db-test")
def db_test(db: Session = Depends(get_db)):
    return {"ok": True}


app.include_router(printers.router, prefix="/printers", tags=["Printers"])
app.include_router(companies.router, prefix="/companies", tags=["Companies"])
app.include_router(reservations.router, prefix="/reservations", tags=["Reservations"])


