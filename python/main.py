from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class VideoData(BaseModel):
    video_id: str

class ChatRequest(BaseModel):
    video_id: str
    question: str

@app.post("/ingest")
def ingest(data: VideoData):
    print("Received video_id:", data.video_id)
    return {"status": "ok", "video_id": data.video_id}

@app.post("/chat")
def chat(data: ChatRequest):
    print("Video:", data.video_id, "| Question:", data.question)
    return {"answer": f"Received '{data.question}' for video {data.video_id}"}
