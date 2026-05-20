
# Pharma Field Assistant (HCP CRM)

An AI-powered CRM designed for pharma field representatives to efficiently log, analyze, and manage interactions with Healthcare Professionals (HCPs). The system features a ReAct-style LangGraph agent that automates clinical entity extraction, sentiment analysis, and interaction summarization using the Groq gemma2-9b-it model.

The platform provides two workflows: a high-precision structured form for traditional data entry and a conversational AI assistant for hands-free logging and complex queries. By leveraging LangChain and LangGraph, the agent maintains session context, allows for follow-up scheduling, and provides deep insights into HCP sentiment trends over time.

## Architecture

```ascii
+-----------------------+      +-----------------------+      +-----------------------+
|                       |      |                       |      |                       |
|   React + Redux       | <--> |   FastAPI + SSE       | <--> |   LangGraph Agent     |
|   (Vite Frontend)     |      |   (Python Backend)    |      |   (ReAct Loop)        |
|                       |      |                       |      |                       |
+-----------|-----------+      +-----------|-----------+      +-----------|-----------+
            |                              |                              |
            |                              |                              v
            |                      +-------v-------+          +-----------------------+
            |                      |               |          |                       |
            +--------------------> |   PostgreSQL  | <------> |     Groq LLM API      |
                                   |   (SQLAlchemy)|          |    (Gemma2-9b-it)     |
                                   |               |          |                       |
                                   +---------------+          +-----------------------+
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL
- Groq API Key

## Setup Instructions

### Backend Setup

1. **Navigate to backend:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment Configuration:**
   Copy `.env.example` to `.env` and fill in your `GROQ_API_KEY` and database credentials.

5. **Initialize Database:**
   The tables are created automatically on startup, but you can seed initial data:
   ```bash
   python seed.py
   ```

6. **Run the API:**
   ```bash
   uvicorn main:app --reload
   ```

### Frontend Setup

1. **Navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install packages:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

## LangGraph Tools

| Tool | Description | Logic |
| :--- | :--- | :--- |
| `log_interaction` | Records new F2F/Virtual meetings. | AI extracts products/entities, generates 3-sentence summary, and scores sentiment. |
| `edit_interaction`| Updates existing records. | Automatically re-summarizes AI content if raw notes are updated. |
| `get_hcp_profile` | Deep-dive into HCP history. | Returns structured profile, sentiment trends, and most discussed products. |
| `schedule_followup`| Sets reminders and tasks. | Updates interaction follow-up dates and creates reminder entries. |
| `analyze_sentiment`| Ad-hoc clinical analysis. | Extracts topics and suggests field rep actions based on sentiment labels. |

## Example AI Prompts

- **Log Interaction:** "I just met with Dr. Sarah Smith at Mayo Clinic. We discussed Jardiance and Farxiga for about 45 minutes. She was very impressed with the new clinical trial data on heart failure but expressed concerns about patient co-pays. Log this as a F2F meeting."
- **HCP Profile:** "Give me a summary of my relationship with Dr. Michael Chen. What products have we discussed most recently?"
- **Schedule:** "Based on my last meeting with Dr. Sarah, schedule a follow-up for next Tuesday to bring her the co-pay cards."
- **Analysis:** "Analyze this feedback from my email exchange with Dr. James: 'The data is compelling, but I need to see more real-world evidence before switching my first-line therapy.'"

## Environment Variables (.env)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | SQLAlchemy connection string | `postgresql://user:pass@localhost:5432/db` |
| `GROQ_API_KEY` | API Key for Groq Cloud | `gsk_...` |
| `PRIMARY_MODEL`| Model used by the agent | `gemma2-9b-it` |
| `SECRET_KEY` | JWT/Session security key | `your-secret-key` |
