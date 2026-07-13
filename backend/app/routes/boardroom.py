from fastapi import APIRouter, Header, Depends
from fastapi.responses import StreamingResponse
from typing import Optional
from app.models.schemas import ChatRequest
from app.services.gemini import stream_gemini_response
from app.agents.prompts import BOARDROOM_SUMMARY_PROMPT

router = APIRouter(prefix="/api/board-meeting", tags=["AI Board Meeting"])

def get_custom_key(authorization: Optional[str] = Header(None)) -> Optional[str]:
    if authorization and authorization.startswith("Bearer "):
        return authorization.split(" ")[1].strip()
    return None

@router.post("")
async def compile_board_meeting(request: ChatRequest, custom_key: Optional[str] = Depends(get_custom_key)):
    # Build a structured prompt that instructs the model to synthesize the strategic planning
    prompt = f"Review the startup concept: '{request.message}'. Compile a unified, cohesive next-steps recommendation summary incorporating CEO business strategy, Marketing campaigns, Hiring plans, and Legal compliance guides."
    
    generator = stream_gemini_response(
        prompt=prompt,
        system_instruction=BOARDROOM_SUMMARY_PROMPT,
        history=request.history,
        custom_key=custom_key
    )
    return StreamingResponse(generator, media_type="text/event-stream")
