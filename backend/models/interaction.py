from sqlalchemy import Column, Integer, String, DateTime, JSON, ForeignKey, Float
from sqlalchemy.orm import relationship
from database import Base
import datetime

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    hcp_id = Column(Integer, ForeignKey("hcps.id"), nullable=False)
    type = Column(String)  # F2F, Virtual, Email, Phone
    date = Column(DateTime, default=datetime.datetime.utcnow)
    duration_minutes = Column(Integer)
    products_discussed = Column(JSON)  # List of product names
    objectives = Column(String)
    outcomes = Column(String)
    next_steps = Column(String)
    sentiment_score = Column(Float)
    ai_summary = Column(String)
    raw_notes = Column(String)
    follow_up_date = Column(DateTime)
    status = Column(String, default="draft")  # draft, logged, reviewed
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    hcp = relationship("HCP", back_populates="interactions")
