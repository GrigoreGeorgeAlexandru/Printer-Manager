
from sqlalchemy.orm import Session
from .session import SessionLocal
from .models import Printer, ClientCompany, Reservation
from datetime import date, timedelta


def seed():
    db: Session = SessionLocal()

    try:
      
        # ---------- COMPANIES ----------
        companies = [
            ClientCompany(name="Blue Origin"),
            ClientCompany(name="Oracle"),
        ]
        db.add_all(companies)

        db.flush()  # get company IDs

        # ---------- PRINTERS ----------
        printers = [
            Printer(type="Board games", status="available"),
            Printer(type="T shirts", status="available"),
        ]
        db.add_all(printers)

        db.flush()

        # ---------- RESERVATIONS ----------
        reservations = [
            Reservation(
                user_id="u1",
                company_id=companies[0].id,
                printer_id=printers[0].id,
                start_date=date.today(),
                end_date=date.today() + timedelta(days=3),
            ),
            Reservation(
                user_id="u2",
                company_id=companies[1].id,
                printer_id=printers[1].id,
                start_date=date.today() + timedelta(days=1),
                end_date=date.today() + timedelta(days=5),
            ),
        ]

        db.add_all(reservations)
        db.commit()

        print("Database seeded successfully")

    except Exception as e:
        db.rollback()
        raise e
    finally:
        db.close()


if __name__ == "__main__":
    seed()
