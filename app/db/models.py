from sqlalchemy import Column, Integer, String, Date, ForeignKey
from sqlalchemy.orm import relationship
from .base import Base



class ClientCompany(Base):
    __tablename__ = "client_companies"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    
    reservations = relationship("Reservation", back_populates="company")


class Printer(Base):
    __tablename__ = "printers"

    id = Column(Integer, primary_key=True)
    type = Column(String, nullable=False)
    status = Column(String, default="available")
    reservations = relationship("Reservation", back_populates="printer")

class Reservation(Base):
    __tablename__ = "reservations"

    id = Column(Integer, primary_key=True)
    printer_id = Column(Integer, ForeignKey("printers.id"))
    user_id = Column(String, nullable=False)
    company_id = Column(Integer, ForeignKey("client_companies.id"))
    start_date = Column(Date)
    end_date = Column(Date)

   
    company = relationship("ClientCompany",back_populates="reservations")
    printer = relationship("Printer",back_populates="reservations")
