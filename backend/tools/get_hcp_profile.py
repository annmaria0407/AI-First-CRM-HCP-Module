from langchain_core.tools import tool
from sqlalchemy.orm import Session
from models.hcp import HCP as HCPModel
from typing import Optional

@tool
def get_hcp_profile(
    db_session: Session,
    hcp_id: int
) -> str:
    """Retrieves the full profile of an HCP by their ID."""
    try:
        hcp = db_session.query(HCPModel).filter(HCPModel.id == hcp_id).first()
        if not hcp:
            return f"HCP with ID {hcp_id} not found."
        
        profile = (
            f"Name: {hcp.name}\n"
            f"Specialty: {hcp.specialty}\n"
            f"Institution: {hcp.institution}\n"
            f"Email: {hcp.email}\n"
            f"Phone: {hcp.phone}\n"
            f"Territory: {hcp.territory}\n"
            f"Tier: {hcp.tier}"
        )
        return profile
    except Exception as e:
        return f"Error retrieving HCP profile: {str(e)}"
