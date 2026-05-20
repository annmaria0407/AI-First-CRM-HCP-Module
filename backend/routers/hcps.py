from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.hcp import HCP as HCPModel
from schemas.hcp import HCP as HCPSchema, HCPCreate
from typing import List

router = APIRouter(prefix="/api/hcps", tags=["hcps"])

@router.get("/", response_model=List[HCPSchema])
def get_hcps(db: Session = Depends(get_db)):
    return db.query(HCPModel).all()

@router.get("/{hcp_id}", response_model=HCPSchema)
def get_hcp(hcp_id: int, db: Session = Depends(get_db)):
    hcp = db.query(HCPModel).filter(HCPModel.id == hcp_id).first()
    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")
    return hcp
