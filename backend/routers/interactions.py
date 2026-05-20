from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.interaction import Interaction as InteractionModel
from schemas.interaction import Interaction as InteractionSchema, InteractionCreate
from typing import List

router = APIRouter(prefix="/api/interactions", tags=["interactions"])

@router.get("/", response_model=List[InteractionSchema])
def get_interactions(db: Session = Depends(get_db)):
    return db.query(InteractionModel).all()

@router.post("/", response_model=InteractionSchema)
def create_interaction(interaction: InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = InteractionModel(**interaction.model_dump())
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction

@router.get("/{interaction_id}", response_model=InteractionSchema)
def get_interaction(interaction_id: int, db: Session = Depends(get_db)):
    interaction = db.query(InteractionModel).filter(InteractionModel.id == interaction_id).first()
    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    return interaction

@router.put("/{interaction_id}", response_model=InteractionSchema)
def update_interaction(interaction_id: int, interaction: InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = db.query(InteractionModel).filter(InteractionModel.id == interaction_id).first()
    if not db_interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    
    for key, value in interaction.model_dump().items():
        setattr(db_interaction, key, value)
    
    db.commit()
    db.refresh(db_interaction)
    return db_interaction

@router.delete("/{interaction_id}")
def delete_interaction(interaction_id: int, db: Session = Depends(get_db)):
    interaction = db.query(InteractionModel).filter(InteractionModel.id == interaction_id).first()
    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    db.delete(interaction)
    db.commit()
    return {"message": "Interaction deleted"}
