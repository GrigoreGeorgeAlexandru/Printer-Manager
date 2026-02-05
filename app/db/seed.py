from datetime import date
from .session import SessionLocal
from .models import Printer, ClientCompany, Reservation

db = SessionLocal()

company = ClientCompany(name="Wizarding World Inc.")
printer = Printer(type="3D Printer", status="available")

db.add_all([company, printer])
db.commit()

reservation = Reservation(
    printer_id=printer.id,
    company_id=company.id,
    user_id="harry.potter",
    start_date=date.today(),
    end_date=date.today()
)

db.add(reservation)
db.commit()
db.close()
