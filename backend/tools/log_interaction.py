from langchain_core.tools import tool
from sqlalchemy.orm import Session
from models.interaction import Interaction as InteractionModel
from datetime import datetime
from typing import List, Optional

@tool
def log_interaction(
    db_session: Session,
    hcp_id: int,
    type: str,
    products_discussed: List[str],
    raw_notes: str,
    duration_minutes: Optional[int] = 30,
    objectives: Optional[str] = None,
    outcomes: Optional[str] = None,
    next_steps: Optional[str] = None,
    follow_up_date: Optional[str] = None
) -> str:
    """Logs a new interaction with an HCP into the database."""
    try:
        f_up_date = None
        if follow_up_date:
            f_up_date = datetime.fromisoformat(follow_up_date)

        new_interaction = InteractionModel(
            hcp_id=hcp_id,
            type=type,
            products_discussed=products_discussed,
            raw_notes=raw_notes,
            duration_minutes=duration_minutes,
            objectives=objectives,
            outcomes=outcomes,
            next_steps=next_steps,
            follow_up_date=f_up_date,
            status="logged"
        )
        db_session.add(new_interaction)
        db_session.commit()
        db_session.refresh(new_interaction)
        return f"Successfully logged interaction ID {new_interaction.id} for HCP ID {hcp_id}."
    except Exception as e:
        return f"Error logging interaction: {str(e)}"
