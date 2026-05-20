from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class SalesOpportunity(Base):
    __tablename__ = "opportunities"

    id = Column(Integer, primary_key=True, index=True)
    hcp_id = Column(Integer, ForeignKey("hcps.id"), nullable=False)
    product = Column(String)
    stage = Column(String)  # Prospecting, Qualification, Proposal, Negotiation, Closed Won, Closed Lost
    probability = Column(Float)
    value = Column(Float)
    notes = Column(String)

    hcp = relationship("HCP", back_populates="opportunities")
