from sqlalchemy import Column, Integer, String, Enum
from sqlalchemy.orm import relationship
from database import Base

class HCP(Base):
    __tablename__ = "hcps"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    specialty = Column(String, index=True)
    institution = Column(String)
    email = Column(String, unique=True, index=True)
    phone = Column(String)
    territory = Column(String)
    tier = Column(String)  # A, B, or C

    interactions = relationship("Interaction", back_populates="hcp")
    opportunities = relationship("SalesOpportunity", back_populates="hcp")
