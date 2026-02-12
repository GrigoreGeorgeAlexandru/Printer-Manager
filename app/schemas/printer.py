from pydantic import BaseModel
from typing import Optional

class PrinterBase(BaseModel):
    type: str
    status: str
class PrinterCreate(PrinterBase):
    pass

class PrinterUpdate(BaseModel):
    type: Optional[str]
    status: Optional[str]

class PrinterOut(PrinterBase):
    id: int
    type: str
    status: str
    
    class Config:
        from_attributes = True

