from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
import datetime

class Reminder(Base):
    __tablename__ = "reminders"

    id = Column(Integer, primary_key=True, index=True)
    interaction_id = Column(Integer, ForeignKey("interactions.id"), nullable=False)
    reminder_date = Column(DateTime, nullable=False)
    notes = Column(String)
    status = Column(String, default="pending")  # pending, completed, dismissed
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    interaction = relationship("Interaction")
