from langchain_core.tools import tool
from sqlalchemy.orm import Session
from models.interaction import Interaction as InteractionModel
from datetime import datetime
from typing import Optional

@tool
def schedule_followup(
    db_session: Session,
    interaction_id: int,
    follow_up_date: str,
    notes: Optional[str] = None
) -> str:
    """Schedules a follow-up for a specific interaction."""
    try:
        interaction = db_session.query(InteractionModel).filter(InteractionModel.id == interaction_id).first()
        if not interaction:
            return f"Interaction with ID {interaction_id} not found."
        
        f_up_date = datetime.fromisoformat(follow_up_date)
        interaction.follow_up_date = f_up_date
        if notes:
            interaction.next_steps = f"{interaction.next_steps}\nFollow-up Note: {notes}" if interaction.next_steps else notes
            
        db_session.commit()
        return f"Follow-up scheduled for interaction {interaction_id} on {follow_up_date}."
    except Exception as e:
        return f"Error scheduling follow-up: {str(e)}"
