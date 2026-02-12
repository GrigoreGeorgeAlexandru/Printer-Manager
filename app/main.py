from fastapi import FastAPI
from app.db.session import SessionLocal
from app.api import printers, companies, reservations
from app.api.deps import get_db
from app.db.session import SessionLocal
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session


app = FastAPI(debug=True, title="Printer Manager API")


@app.get("/db-test")
def db_test(db: Session = Depends(get_db)):
    return {"ok": True}


from fastapi import FastAPI




app.include_router(printers.router)
app.include_router(companies.router)
app.include_router(reservations.router)
