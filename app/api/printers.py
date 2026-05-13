from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api.deps import get_db
from app.db.models import Printer
from app.schemas.printer import PrinterCreate, PrinterUpdate, PrinterOut
from typing import List
from app.db.session import get_db
from app.core.rbac import require_role
from app.core.security import get_current_user


router = APIRouter(tags=["Printers"])


#Create
@router.post("/", response_model=PrinterOut, status_code=status.HTTP_201_CREATED)
def create_printer(printer: PrinterCreate, db: Session = Depends(get_db),
    user=Depends(require_role("admin")),):
    new_printer = Printer(**printer.dict())
    db.add(new_printer)
    db.commit()
    db.refresh(new_printer)
    return new_printer
#Read All
@router.get("/", response_model=List[PrinterOut])
def list_printers(db: Session = Depends(get_db),
    user=Depends(get_current_user),):
    return db.query(Printer).all()
#Read by type
@router.get("/type/{printer_type}",  response_model=List[PrinterOut])
def get_printer_by_type(printer_type: str, db: Session = Depends(get_db),
    user=Depends(get_current_user),):
    printer = db.query(Printer).filter(Printer.type == printer_type).all()
    if not printer:
        raise HTTPException(status_code=404, detail="Printer type not found")
    return printer
#Read by ID
@router.get("/{printer_id}", response_model=PrinterOut)
def get_printer(printer_id: int, db: Session = Depends(get_db),
    user=Depends(get_current_user),):
    printer = db.query(Printer).get(printer_id)
    if not printer:
        raise HTTPException(status_code=404, detail="Printer not found")
    return printer

#Update
@router.patch("/{printer_id}", response_model=PrinterOut)
def update_printer(
    printer_id: int,
    updates: PrinterUpdate,
    db: Session = Depends(get_db),
    user=Depends(require_role("admin")),
):
    printer = db.query(Printer).get(printer_id)
    if not printer:
        raise HTTPException(status_code=404, detail="Printer not found")

    for field, value in updates.dict(exclude_unset=True).items():
        setattr(printer, field, value)

    db.commit()
    db.refresh(printer)
    return printer
#Delete
@router.delete("/{printer_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_printer(printer_id: int, db: Session = Depends(get_db),
    user=Depends(require_role("admin")),):
    printer = db.query(Printer).get(printer_id)
    if not printer:
        raise HTTPException(status_code=404, detail="Printer not found")

    db.delete(printer)
    db.commit()
