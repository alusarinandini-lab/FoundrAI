from fastapi import APIRouter, Header, Depends
from fastapi.responses import StreamingResponse
from typing import Optional
from app.models.schemas import ChatRequest
from app.services.gemini import stream_gemini_response
from app.agents.prompts import MARKETING_SYSTEM_PROMPT

router = APIRouter(prefix="/api/marketing", tags=["Marketing Expert"])

def get_custom_key(authorization: Optional[str] = Header(None)) -> Optional[str]:
    if authorization and authorization.startswith("Bearer "):
        return authorization.split(" ")[1].strip()
    return None

@router.post("")
async def query_marketing(request: ChatRequest, custom_key: Optional[str] = Depends(get_custom_key)):
    generator = stream_gemini_response(
        prompt=request.message,
        system_instruction=MARKETING_SYSTEM_PROMPT,
        history=request.history,
        custom_key=custom_key
    )
    return StreamingResponse(generator, media_type="text/event-stream")
