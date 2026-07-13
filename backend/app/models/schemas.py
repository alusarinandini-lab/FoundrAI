from pydantic import BaseModel, Field
from typing import List, Optional

class ChatMessage(BaseModel):
    role: str = Field(..., description="Role of the message author: 'user' or 'model'/'assistant'")
    content: str = Field(..., description="Text content of the message")

class ChatRequest(BaseModel):
    message: str = Field(..., description="Active user prompt query")
    history: Optional[List[ChatMessage]] = Field(None, description="Previous chat logs for conversation history context")
