from app.models.chat import ChatRequest

from app.provider.gemini_provider import (
    generate_response as gemini_response,
    stream_response as gemini_stream_response,
)

from app.provider.groq_provider import (
    generate_response as groq_response,
    stream_response as groq_stream_response,
)

from app.redis.redis_client import (
    get_messages,
    save_messages,
)


class ChatService:

    def __init__(self):
        pass
    # Normal Chat Endpoint
    def chat(self, request: ChatRequest):
        # Get previous conversation
        messages = get_messages(request.session_id)
        # Append user's message
        messages.append(
            {
                "role": "user",
                "content": request.message,
            }
        )
        # Select provider
        if request.provider == "gemini":
            response = gemini_response(messages)
        elif request.provider == "groq":
            response = groq_response(messages)

        else:
            return {
                "error": "Provider not supported"
            }
        # Append AI response
        messages.append(
            {
                "role": "assistant",
                "content": response,
            }
        )
        # Save updated conversation
        save_messages(
            request.session_id,
            messages,
        )

        # Return response
        return {
            "response": response
        }
    # Streaming Chat Endpoint (SSE)
    def chat_stream(self, request: ChatRequest):
        # Get previous conversation
        messages = get_messages(request.session_id)
        # Append user's message
        messages.append(
            {
                "role": "user",
                "content": request.message,
            }
        )
        # Select provider
        if request.provider == "gemini":
            stream = gemini_stream_response(messages)
        elif request.provider == "groq":
            stream = groq_stream_response(messages)
        else:
            yield "data: Provider not supported\n\n"
            return
        # Store the complete response
        full_response = ""
        # Stream tokens to the frontend
        for token in stream:
            full_response += token
            yield f"data: {token}\n\n"
        # Append AI response after streaming finishes
        messages.append(
            {
                "role": "assistant",
                "content": full_response,
            }
        )
        # Save updated conversation
        save_messages(
            request.session_id,
            messages,
        )

