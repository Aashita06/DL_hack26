import os
import json
import requests
from dotenv import load_dotenv
import psycopg2
from psycopg2.extras import RealDictCursor
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

app = FastAPI(title="DataLens Python Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    question: str

class QueryResponse(BaseModel):
    answer: str
    data: list[dict]


def get_conn():
    conn = psycopg2.connect(
        host=os.getenv("POSTGRES_HOST"),
        port=os.getenv("POSTGRES_PORT"),
        dbname=os.getenv("POSTGRES_DB"),
        user=os.getenv("POSTGRES_USER"),
        password=os.getenv("POSTGRES_PASSWORD"),
        sslmode=os.getenv("POSTGRES_SSLMODE", "require"),
    )
    return conn

@app.get("/health")
def health():
    return {"status": "ok", "message": "Python backend is running"}

@app.get("/db-test")
def db_test():
    try:
        conn = get_conn()
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("SELECT version();")
            version = cur.fetchone()
        conn.close()
        return {"status": "ok", "version": version["version"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ask", response_model=QueryResponse)
def ask(req: QueryRequest):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return QueryResponse(answer="AI provider key is not configured.", data=[])

    try:
        conn = get_conn()
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("SELECT current_database() AS db_name;")
            db_info = cur.fetchone()
        conn.close()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {e}")

    payload = {
        "model": os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
        "messages": [
            {"role": "system", "content": "You are a helpful data assistant. Respond concisely and mention when you are using sample context."},
            {"role": "user", "content": f"User asked: {req.question}. The database name is {db_info['db_name']}."},
        ],
    }
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}

    try:
        r = requests.post("https://api.openai.com/v1/chat/completions", json=payload, headers=headers, timeout=30)
        r.raise_for_status()
        result = r.json()
        answer = result["choices"][0]["message"]["content"]
    except Exception as e:
        answer = f"AI request failed: {e}"

    return QueryResponse(answer=answer, data=[{"database": db_info["db_name"]}])

if __name__ == "__main__":
    import uvicorn
    import pathlib
    import sys
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=False)
