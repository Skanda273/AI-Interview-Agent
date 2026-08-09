from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, JSONResponse
import json
import os
from interview_engine import process_interview_turn, candidates_data

app = FastAPI(title="AI Interview Agent", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/interview")
async def interview_endpoint(request: Request):
    try:
        payload = await request.json()
        response_data = process_interview_turn(payload)
        return response_data
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@app.get("/api/candidates")
async def get_candidates():
    if candidates_data:
        return candidates_data
    return {"candidates": []}

public_dir = os.path.join(os.path.dirname(__file__), "public")
if os.path.exists(public_dir):
    app.mount("/static", StaticFiles(directory=public_dir), name="static")

    @app.get("/", response_class=HTMLResponse)
    async def read_root():
        index_path = os.path.join(public_dir, "index.html")
        if os.path.exists(index_path):
            with open(index_path, "r", encoding="utf-8") as f:
                return f.read()
        return "<h1>AI Interview Agent API</h1><p>POST /api/interview is active.</p>"

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting FastAPI AI Interview Agent on port 8000...")
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
