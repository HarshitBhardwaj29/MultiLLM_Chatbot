from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.models.chat import ChatRequest
from app.services.chat_service import ChatService

router = APIRouter()
chat_service = ChatService()
@router.post("/chat")
def chat(request: ChatRequest):
    return chat_service.chat(request)


@router.post("/chat/stream")
def chat_stream(request: ChatRequest):
    return StreamingResponse(
        chat_service.chat_stream(request),
        media_type="text/event-stream"
    )

@router.get("/chat/all")
def all_chat():
    return chat_service.all_chat()