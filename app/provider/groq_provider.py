from groq import Groq
from fastapi import HTTPException
from app.core.config import GROQ_API_KEY, GROQ_MODEL

client = Groq(api_key=GROQ_API_KEY)

def generate_response(messages):
    try:
        system_prompt = {
            "role": "system",
            "content": """
            You are a helpful AI assistant.
            Answer the user's questions clearly.
            If the user asks for code, provide clean code with explanation.
            """
        }

        all_messages = [system_prompt] + messages
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=all_messages
        )
        return response.choices[0].message.content

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

def stream_response(messages):
    try:
        system_prompt = {
            "role": "system",
            "content": """
            You are a helpful AI assistant.
            Answer the user's questions clearly.
            If the user asks for code, provide clean code with explanation.
            """
        }
        all_messages = [system_prompt] + messages
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=all_messages,
            stream=True
        )
        for chunk in response:
            content = chunk.choices[0].delta.content
            if content:
                yield content

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )