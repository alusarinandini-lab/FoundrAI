import os
import asyncio
import google.generativeai as genai
from typing import List, Optional
from app.models.schemas import ChatMessage

def get_generative_model(system_instruction: str, api_key: Optional[str] = None):
    # Fetch key from parameters or environment
    key = api_key or os.getenv("GEMINI_API_KEY")
    if not key:
        raise ValueError("Gemini API key is missing. Add GEMINI_API_KEY in .env or Settings page.")
    
    # Configure API key
    genai.configure(api_key=key)
    return genai.GenerativeModel(
        model_name="gemini-1.5-flash",
        system_instruction=system_instruction
    )

async def stream_gemini_response(
    prompt: str,
    system_instruction: str,
    history: Optional[List[ChatMessage]] = None,
    custom_key: Optional[str] = None
):
    try:
        model = get_generative_model(system_instruction, custom_key)
        
        # Build prompt list with history context
        contents = []
        if history:
            for msg in history:
                role = "model" if msg.role in ["assistant", "model"] else "user"
                contents.append({"role": role, "parts": [msg.content]})
        
        # Append the new prompt query
        contents.append({"role": "user", "parts": [prompt]})

        # Run generating stream task in thread pool to prevent loop blocking
        loop = asyncio.get_running_loop()
        
        def run_generation():
            return model.generate_content(contents, stream=True)
        
        response = await loop.run_in_executor(None, run_generation)

        # Loop through chunks as they arrive
        for chunk in response:
            if chunk.text:
                yield f"data: {chunk.text}\n\n"
            await asyncio.sleep(0.01) # Yield loop control
            
    except Exception as e:
        # Format error SSE packet
        yield f"data: [ERROR] {str(e)}\n\n"
