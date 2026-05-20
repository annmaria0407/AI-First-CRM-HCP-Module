import os
import json
import datetime
from typing import List, Optional, Dict, Any, Annotated, Sequence, TypedDict
from langchain_groq import ChatGroq
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage, SystemMessage
from langchain_core.tools import tool
from langchain_core.runnables import RunnableConfig
from langgraph.graph import StateGraph, END, START
from langgraph.prebuilt import ToolNode
from langgraph.graph.message import add_messages
from langgraph.checkpoint.memory import MemorySaver
from sqlalchemy.orm import Session
from database import SessionLocal
from models.hcp import HCP
from models.interaction import Interaction
from models.reminder import Reminder
from pydantic import BaseModel, Field

# Define the state
class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], add_messages]
    hcp_id: int
    interaction_id: Optional[int]
    context: Dict[str, Any]

# Initialize LLM
llm = ChatGroq(
    model="gemma2-9b-it",
    groq_api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.1
)

# --- Tools ---

@tool
def log_interaction(
    hcp_id: int,
    interaction_type: str,
    date: str,
    duration_minutes: int,
    products_discussed: List[str],
    objectives: str,
    outcomes: str,
    next_steps: str,
    raw_notes: str
) -> str:
    """
    Logs a new interaction with an HCP.
    Extracts entities, generates a 3-sentence summary, and scores sentiment using AI.
    """
    db = SessionLocal()
    try:
        # AI Processing
        prompt = f"""
        Analyze these pharma field rep notes:
        {raw_notes}
        
        1. Extract entities (products, competitors, clinical trials).
        2. Provide a concise 3-sentence summary.
        3. Score sentiment from -1 (very negative) to 1 (very positive).
        
        Return JSON format:
        {{
            "entities": [],
            "summary": "",
            "sentiment": 0.0
        }}
        """
        ai_response = llm.invoke([SystemMessage(content="You are a clinical data extractor."), HumanMessage(content=prompt)])
        # Clean AI response for JSON parsing
        content = ai_response.content.strip()
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].split("```")[0].strip()
        
        data = json.loads(content)
        
        new_interaction = Interaction(
            hcp_id=hcp_id,
            type=interaction_type,
            date=datetime.datetime.fromisoformat(date) if date else datetime.datetime.utcnow(),
            duration_minutes=duration_minutes,
            products_discussed=products_discussed,
            objectives=objectives,
            outcomes=outcomes,
            next_steps=next_steps,
            raw_notes=raw_notes,
            ai_summary=data.get("summary"),
            sentiment_score=data.get("sentiment"),
            status="logged"
        )
        db.add(new_interaction)
        db.commit()
        db.refresh(new_interaction)
        
        return json.dumps({
            "status": "success",
            "interaction_id": new_interaction.id,
            "ai_summary": data.get("summary"),
            "sentiment_score": data.get("sentiment"),
            "message": f"Successfully logged interaction ID {new_interaction.id}."
        })
    except Exception as e:
        return f"Error logging interaction: {str(e)}"
    finally:
        db.close()

@tool
def edit_interaction(interaction_id: int, field_updates: Dict[str, Any]) -> str:
    """
    Updates an existing interaction. Re-summarizes if notes change.
    """
    db = SessionLocal()
    try:
        interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
        if not interaction:
            return f"Interaction {interaction_id} not found."
        
        notes_changed = "raw_notes" in field_updates
        
        for key, value in field_updates.items():
            if hasattr(interaction, key):
                if key in ["date", "follow_up_date"] and isinstance(value, str):
                    value = datetime.datetime.fromisoformat(value)
                setattr(interaction, key, value)
        
        if notes_changed:
            prompt = f"Summarize these pharma rep notes in exactly 3 sentences:\n{interaction.raw_notes}"
            summary_res = llm.invoke([HumanMessage(content=prompt)])
            interaction.ai_summary = summary_res.content.strip()
        
        interaction.updated_at = datetime.datetime.utcnow()
        db.commit()
        db.refresh(interaction)
        
        return f"Successfully updated interaction {interaction_id}."
    except Exception as e:
        return f"Error editing interaction: {str(e)}"
    finally:
        db.close()

@tool
def get_hcp_profile(hcp_id: int) -> str:
    """
    Fetches HCP profile, last 5 interactions, most discussed products, and sentiment trend.
    """
    db = SessionLocal()
    try:
        hcp = db.query(HCP).filter(HCP.id == hcp_id).first()
        if not hcp:
            return f"HCP with ID {hcp_id} not found."
        
        interactions = db.query(Interaction).filter(Interaction.hcp_id == hcp_id).order_by(Interaction.date.desc()).limit(5).all()
        
        # Calculate product stats
        products = {}
        total_sentiment = 0
        count = 0
        for inter in interactions:
            if inter.products_discussed:
                for p in inter.products_discussed:
                    products[p] = products.get(p, 0) + 1
            if inter.sentiment_score is not None:
                total_sentiment += inter.sentiment_score
                count += 1
        
        top_products = sorted(products.items(), key=lambda x: x[1], reverse=True)[:3]
        avg_sentiment = total_sentiment / count if count > 0 else 0
        
        profile = {
            "hcp": {
                "name": hcp.name,
                "specialty": hcp.specialty,
                "institution": hcp.institution,
                "tier": hcp.tier
            },
            "history": [
                {"date": i.date.isoformat(), "type": i.type, "summary": i.ai_summary}
                for i in interactions
            ],
            "top_products": [p[0] for p in top_products],
            "sentiment_trend": avg_sentiment
        }
        return json.dumps(profile)
    except Exception as e:
        return f"Error fetching HCP profile: {str(e)}"
    finally:
        db.close()

@tool
def schedule_followup(interaction_id: int, follow_up_date: str, follow_up_notes: str) -> str:
    """
    Schedules a follow-up date and creates a reminder.
    """
    db = SessionLocal()
    try:
        interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
        if not interaction:
            return f"Interaction {interaction_id} not found."
        
        f_date = datetime.datetime.fromisoformat(follow_up_date)
        interaction.follow_up_date = f_date
        
        reminder = Reminder(
            interaction_id=interaction_id,
            reminder_date=f_date,
            notes=follow_up_notes
        )
        db.add(reminder)
        db.commit()
        
        return f"Follow-up scheduled for {follow_up_date}."
    except Exception as e:
        return f"Error scheduling follow-up: {str(e)}"
    finally:
        db.close()

@tool
def analyze_sentiment(text: str) -> str:
    """
    Analyzes sentiment, extracts topics, and suggests actions.
    """
    try:
        prompt = f"""
        Analyze the sentiment of this text:
        "{text}"
        
        Return JSON:
        {{
            "sentiment_score": -1 to 1,
            "sentiment_label": "positive" | "neutral" | "negative",
            "key_topics": [],
            "suggested_action": ""
        }}
        """
        ai_response = llm.invoke([HumanMessage(content=prompt)])
        content = ai_response.content.strip()
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        
        return content
    except Exception as e:
        return f"Error analyzing sentiment: {str(e)}"

# --- Agent Node ---

tools = [log_interaction, edit_interaction, get_hcp_profile, schedule_followup, analyze_sentiment]
llm_with_tools = llm.bind_tools(tools)

def agent_node(state: AgentState):
    system_prompt = SystemMessage(content=(
        "You are an AI assistant for pharma field reps. Help them log, edit, and analyze HCP interactions. "
        "Be concise and clinical. Always confirm actions before executing."
    ))
    messages = [system_prompt] + state["messages"]
    response = llm_with_tools.invoke(messages)
    return {"messages": [response]}

# --- Graph ---

workflow = StateGraph(AgentState)

workflow.add_node("agent", agent_node)
workflow.add_node("tools", ToolNode(tools))

workflow.set_entry_point("agent")

def should_continue(state: AgentState):
    messages = state["messages"]
    last_message = messages[-1]
    if last_message.tool_calls:
        return "tools"
    return END

workflow.add_conditional_edges("agent", should_continue)
workflow.add_edge("tools", "agent")

# Use memory saver for session persistence
memory = MemorySaver()
app = workflow.compile(checkpointer=memory)

# --- Public API ---

async def invoke_agent(session_id: str, user_message: str, hcp_id: int):
    config = {"configurable": {"thread_id": session_id}}
    inputs = {
        "messages": [HumanMessage(content=user_message)],
        "hcp_id": hcp_id,
        "context": {}
    }
    final_state = await app.ainvoke(inputs, config=config)
    return final_state["messages"][-1].content

async def stream_agent(session_id: str, user_message: str, hcp_id: int):
    config = {"configurable": {"thread_id": session_id}}
    inputs = {
        "messages": [HumanMessage(content=user_message)],
        "hcp_id": hcp_id,
        "context": {}
    }
    
    async for event in app.astream_events(inputs, config=config, version="v1"):
        kind = event["event"]
        if kind == "on_chat_model_stream":
            content = event["data"]["chunk"].content
            if content:
                yield content
