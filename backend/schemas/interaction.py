from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime

class InteractionBase(BaseModel):
    hcp_id: int
    type: Optional[str] = None
    date: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    products_discussed: Optional[List[str]] = None
    objectives: Optional[str] = None
    outcomes: Optional[str] = None
    next_steps: Optional[str] = None
    sentiment_score: Optional[float] = None
    ai_summary: Optional[str] = None
    raw_notes: Optional[str] = None
    follow_up_date: Optional[datetime] = None
    status: Optional[str] = "draft"

class InteractionCreate(InteractionBase):
    pass

class Interaction(InteractionBase):
    id: int

    class Config:
        from_attributes = True

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    hcp_id: Optional[int] = None

class ChatResponse(BaseModel):
    content: str
