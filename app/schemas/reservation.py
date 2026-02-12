from pydantic import BaseModel
from datetime import date
from typing import Optional


class ReservationBase(BaseModel):
    printer_id: int
    user_id: str
    company_id: int
    start_date: date
    end_date: date


class ReservationCreate(ReservationBase):
    pass


class ReservationUpdate(BaseModel):
    start_date: Optional[date] = None
    end_date: Optional[date] = None


class ReservationOut(ReservationBase):
    id: int
    user_id: str
    company_id: int
    printer_id: int
    start_date: date
    end_date: date
    
    class Config:
        from_attributes = True
