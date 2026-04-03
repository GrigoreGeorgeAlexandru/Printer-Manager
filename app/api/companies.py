from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.api.deps import get_db
from app.core.rbac import require_role
from app.db.models import ClientCompany
from app.schemas.company import CompanyCreate, CompanyUpdate, CompanyOut
from app.db.session import get_db
from app.core.rbac import require_role


router = APIRouter(tags=["Companies"])

#Create
@router.post("/", response_model=CompanyOut, status_code=status.HTTP_201_CREATED)
def create_company(data: CompanyCreate, db: Session = Depends(get_db),
    user=Depends(require_role("admin")),):
    company = ClientCompany(**data.model_dump())
    db.add(company)
    db.commit()
    db.refresh(company)
    return company

#Read All
@router.get("/", response_model=List[CompanyOut])
def list_companies(db: Session = Depends(get_db),
    user=Depends(require_role("admin")),):
    return db.query(ClientCompany).all()

#Read by ID
@router.get("/{company_id}", response_model=CompanyOut)
def get_company(company_id: int, db: Session = Depends(get_db),
    user=Depends(require_role("admin")),):
    company = db.query(ClientCompany).filter(ClientCompany.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    return company


#Update
@router.patch("/{company_id}", response_model=CompanyOut)
def update_company(company_id: int, data: CompanyUpdate, db: Session = Depends(get_db),
    user=Depends(require_role("admin")),):
    company = db.query(ClientCompany).filter(ClientCompany.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(company, key, value)

    db.commit()
    db.refresh(company)
    return company

#Delete
@router.delete("/{company_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_company(company_id: int, db: Session = Depends(get_db),
    user=Depends(require_role("admin")),):
    company = db.query(ClientCompany).filter(ClientCompany.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    db.delete(company)
    db.commit()
