from langchain_core.tools import tool
from sqlalchemy.orm import Session
from models.interaction import Interaction as InteractionModel
from datetime import datetime
from typing import List, Optional, Any

@tool
def edit_interaction(
    db_session: Session,
    interaction_id: int,
    updates: dict
) -> str:
    """Updates an existing interaction record."""
    try:
        interaction = db_session.query(InteractionModel).filter(InteractionModel.id == interaction_id).first()
        if not interaction:
            return f"Interaction with ID {interaction_id} not found."

        for key, value in updates.items():
            if hasattr(interaction, key):
                if key in ['date', 'follow_up_date'] and isinstance(value, str):
                    value = datetime.fromisoformat(value)
                setattr(interaction, key, value)
        
        db_session.commit()
        return f"Successfully updated interaction ID {interaction_id}."
    except Exception as e:
        return f"Error updating interaction: {str(e)}"
