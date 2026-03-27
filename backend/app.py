from fastapi import FastAPI
from pydantic import BaseModel
from workflow import run_multi_agent
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for dev)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    query: str


@app.post("/ask")
def ask_question(data: QueryRequest):
    result = run_multi_agent(data.query)
    return result