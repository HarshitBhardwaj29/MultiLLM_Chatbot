from google import genai
from fastapi import HTTPException
from app.core.config import GEMINI_API_KEY, GEMINI_MODEL

client = genai.Client(api_key=GEMINI_API_KEY)


def generate_response(messages):
    try:
        system_prompt = """
        You are a helpful AI assistant.
        Answer the user's questions clearly.
        If the user asks for code, provide clean code with explanation.
        """

        prompt = system_prompt + "\n\n"

        for message in messages:
            if message["role"] == "user":
                prompt += f"User: {message['content']}\n"

            elif message["role"] == "assistant":
                prompt += f"Assistant: {message['content']}\n"

        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
        )

        return response.text

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


def stream_response(messages):
    try:
        system_prompt = """
        You are a helpful AI assistant.
        Answer the user's questions clearly.
        If the user asks for code, provide clean code with explanation.
        """

        prompt = system_prompt + "\n\n"

        for message in messages:
            if message["role"] == "user":
                prompt += f"User: {message['content']}\n"

            elif message["role"] == "assistant":
                prompt += f"Assistant: {message['content']}\n"

        response = client.models.generate_content_stream(
            model=GEMINI_MODEL,
            contents=prompt,
        )

        for chunk in response:
            if chunk.text:
                yield chunk.text

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )