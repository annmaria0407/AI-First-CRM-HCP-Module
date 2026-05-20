from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import create_tables
from routers import hcps, interactions, agent
import uvicorn

app = FastAPI(title="HCP CRM API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables on startup
@app.on_event("startup")
def on_startup():
    create_tables()

# Register routers
app.include_router(hcps.router)
app.include_router(interactions.router)
app.include_router(agent.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the HCP CRM API"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
