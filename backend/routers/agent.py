from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from database import get_db
from pydantic import BaseModel
from agents.crm_agent import invoke_agent, stream_agent
import json
import asyncio

router = APIRouter(prefix="/api/agent", tags=["agent"])

class AgentChatRequest(BaseModel):
    session_id: str
    message: str
    hcp_id: int

@router.post("/invoke")
async def invoke_agent_endpoint(request: AgentChatRequest):
    try:
        content = await invoke_agent(request.session_id, request.message, request.hcp_id)
        return {"content": content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/chat")
async def chat_agent_endpoint(request: AgentChatRequest):
    async def event_generator():
        try:
            async for token in stream_agent(request.session_id, request.message, request.hcp_id):
                # SSE format: data: <content>\n\n
                yield f"data: {json.dumps({'token': token})}\n\n"
            yield "data: [DONE]\n\n"
        except Exception as e:
            yield f"data: {json.dumps({'error': str(e)})}\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")
