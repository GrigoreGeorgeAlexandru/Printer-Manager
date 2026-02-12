from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import and_
from typing import List

from app.api.deps import get_db
from app.db.models import Reservation, Printer
from app.schemas.reservation import ReservationCreate, ReservationUpdate, ReservationOut

router = APIRouter(prefix="/reservations", tags=["Reservations"])

#Create
@router.post("/", response_model=ReservationOut, status_code=status.HTTP_201_CREATED)
def create_reservation(
    data: ReservationCreate,
    db: Session = Depends(get_db)
):
    # Check printer exists
    printer = db.query(Printer).filter(Printer.id == data.printer_id).first()
    if not printer:
        raise HTTPException(status_code=404, detail="Printer not found")

    # Check for overlapping reservations
    conflict = db.query(Reservation).filter(
        Reservation.printer_id == data.printer_id,
        and_(
            Reservation.start_date <= data.end_date,
            Reservation.end_date >= data.start_date
        )
    ).first()

    if conflict:
        raise HTTPException(
            status_code=409,
            detail="Printer already reserved for that period"
        )

    reservation = Reservation(
        **data.model_dump(),
        user_id="placeholder-user"
    )

    db.add(reservation)
    db.commit()
    db.refresh(reservation)
    return reservation

#Read All
@router.get("/", response_model=List[ReservationOut])
def list_reservations(db: Session = Depends(get_db)):
    return db.query(Reservation).all()

#Read by ID
@router.get("/{reservation_id}", response_model=ReservationOut)
def get_reservation(reservation_id: int, db: Session = Depends(get_db)):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    return reservation
#Update
@router.patch("/{reservation_id}", response_model=ReservationOut)
def update_reservation(
    reservation_id: int,
    data: ReservationUpdate,
    db: Session = Depends(get_db)
):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(reservation, key, value)

    db.commit()
    db.refresh(reservation)
    return reservation
#Delete
@router.delete("/{reservation_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_reservation(reservation_id: int, db: Session = Depends(get_db)):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")

    db.delete(reservation)
    db.commit()

