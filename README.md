# Multi-LLM Chatbot

A full-stack AI chatbot that allows users to interact with multiple Large Language Models through a single application.

The project currently supports Google Gemini and Groq, with Redis used to maintain chat sessions and conversation history. Responses can also be streamed to the frontend using Server-Sent Events (SSE).

## Features

* Multiple LLM providers

  * Google Gemini
  * Groq
* Provider selection from the frontend
* Chat session management
* Conversation history stored in Redis
* Previous chats displayed in the sidebar
* Load previous conversations
* Continue existing conversations
* Server-Sent Events (SSE) for streaming responses
* Redis-based session storage
* React frontend
* FastAPI backend
* Dockerized Redis
* Basic provider selection using conditional logic

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Fetch API

### Backend

* Python
* FastAPI
* Pydantic
* Uvicorn

### AI Providers

* Google Gemini
* Groq

### Database / Storage

* Redis
* Docker

## Project Architecture

```text
                    React Frontend
                         |
                         |
                    HTTP / SSE
                         |
                         v
                 FastAPI Backend
                         |
                +--------+--------+
                |                 |
                v                 v
          Chat Service       Redis Storage
                |
          +-----+-----+
          |           |
          v           v
       Gemini        Groq
```

## Project Structure

```text
multichatbots/
│
├── app/
│   ├── core/
│   │   └── config.py
│   │
│   ├── models/
│   │   └── chat.py
│   │
│   ├── provider/
│   │   ├── gemini_provider.py
│   │   └── groq_provider.py
│   │
│   ├── redis/
│   │   └── redis_client.py
│   │
│   ├── route/
│   │   └── chat.py
│   │
│   ├── services/
│   │   └── chat_service.py
│   │
│   └── main.py
│
├── frontend/
│   └── src/
│       ├── api/
│       │   └── chatApi.js
│       │
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── ChatBox.jsx
│       │   └── ChatInput.jsx
│       │
│       └── pages/
│           └── Home.jsx
│
├── .env
├── requirements.txt
└── README.md
```

## How It Works

### 1. User Sends a Message

The React frontend sends a request containing:

```json
{
  "session_id": "123456",
  "message": "What is Redis?",
  "provider": "gemini"
}
```

The request is sent to:

```text
POST /chat
```

or, for streaming:

```text
POST /chat/stream
```

### 2. FastAPI Receives the Request

The request is validated using Pydantic:

```python
class ChatRequest(BaseModel):
    session_id: str
    services: str
    message: str
    provider: str
```

The `ChatService` handles the conversation logic.

### 3. Redis Retrieves Previous Messages

The application creates a Redis key using the session ID:

```text
chat:123456
```

The previous conversation is loaded before sending the request to the LLM.

```python
messages = get_messages(request.session_id)
```

The new user message is then appended to the conversation.

### 4. Provider Selection

The selected provider determines which LLM is called:

```python
if request.provider == "gemini":
    response = gemini_response(messages)

elif request.provider == "groq":
    response = groq_response(messages)
```

This currently uses simple conditional logic so that the project remains easy to understand. A strategy pattern can be introduced later as the number of providers increases.

### 5. Conversation Is Saved

After receiving the AI response:

```python
messages.append(
    {
        "role": "assistant",
        "content": response
    }
)
```

The updated conversation is saved back to Redis.

```text
chat:123456
    |
    └── [
          user message,
          assistant response,
          user message,
          assistant response
        ]
```

## Redis Data Model

Redis is used as a key-value store with different Redis data structures.

### Chat Messages

```text
Key:
chat:123456

Value:
JSON string containing the conversation
```

Example:

```json
[
  {
    "role": "user",
    "content": "What is Redis?"
  },
  {
    "role": "assistant",
    "content": "Redis is an in-memory data store..."
  }
]
```

### Chat Title

```text
Key:
chat:title:123456

Value:
"What is Redis?"
```

The first user message is currently used as the chat title.

### Session IDs

A Redis Set stores all chat session IDs:

```text
Key:
chat:sessions

Members:
123456
987654
abcdef
```

This allows the application to retrieve all previous conversations.

## Previous Chats

The backend exposes:

```text
GET /chat/all
```

The endpoint returns:

```json
[
  {
    "session_id": "123456",
    "title": "What is Redis?"
  },
  {
    "session_id": "987654",
    "title": "Explain Docker"
  }
]
```

The React sidebar uses this data to display previous conversations.

## Loading an Existing Chat

A specific conversation can be retrieved using its session ID:

```text
GET /chat/{session_id}
```

The backend retrieves the messages from:

```text
chat:{session_id}
```

The frontend then updates its message state and displays the conversation.

## Server-Sent Events

The project supports streaming responses using SSE.

The frontend sends:

```text
POST /chat/stream
```

The backend returns:

```python
StreamingResponse(
    chat_service.chat_stream(request),
    media_type="text/event-stream"
)
```

The provider generates the response incrementally.

For example:

```text
Hello
Hello, how
Hello, how are
Hello, how are you?
```

Instead of waiting for the complete response, the frontend receives chunks and continuously updates the assistant message.

The frontend uses the Fetch API and `ReadableStream`:

```javascript
const reader = response.body.getReader();

while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    const chunk = decoder.decode(value);

    // Update assistant message
}
```

## Running Redis

Redis is currently running inside Docker.

Example container:

```text
multillm-redis
```

The Docker port mapping is:

```text
6380 -> 6379
```

The application therefore connects using:

```env
REDIS_HOST=localhost
REDIS_PORT=6380
REDIS_DB=0
```

Start the Redis container:

```bash
docker start multillm-redis
```

Check running containers:

```bash
docker ps
```

## Inspecting Redis

Open a shell inside the container:

```bash
docker exec -it multillm-redis sh
```

Open Redis CLI:

```bash
redis-cli
```

View keys:

```bash
KEYS *
```

View sessions:

```bash
SMEMBERS chat:sessions
```

View a chat title:

```bash
GET chat:title:123456
```

View a conversation:

```bash
GET chat:123456
```

## Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile

REDIS_HOST=localhost
REDIS_PORT=6380
REDIS_DB=0
```

Never commit your `.env` file to GitHub.

Add:

```text
.env
```

to `.gitignore`.

## Backend Setup

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start FastAPI:

```bash
uvicorn app.main:app --reload
```

The backend will run on:

```text
http://127.0.0.1:8000
```

FastAPI documentation:

```text
http://127.0.0.1:8000/docs
```

## Frontend Setup

Move into the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint             | Description                   |
| ------ | -------------------- | ----------------------------- |
| POST   | `/chat`              | Send a normal chat request    |
| POST   | `/chat/stream`       | Send a streaming chat request |
| GET    | `/chat/all`          | Get previous chat sessions    |
| GET    | `/chat/{session_id}` | Get a specific conversation   |

## Current Chat Flow

```text
User
 |
 v
React Frontend
 |
 | session_id
 | message
 | provider
 |
 v
FastAPI
 |
 v
ChatService
 |
 +-----> Redis
 |         |
 |         +---- Previous messages
 |
 v
Provider Selection
 |
 +------ Gemini
 |
 +------ Groq
 |
 v
AI Response
 |
 v
SSE Stream
 |
 v
React ChatBox
 |
 v
Redis
 |
 +------ Save conversation
```

## Future Improvements

The current implementation provides the core multi-LLM chatbot functionality. Possible future improvements include:

* Authentication with Clerk
* Generate unique session IDs
* Proper New Chat functionality
* Delete conversations
* Rename conversations
* Provider fallback
* Provider routing
* Strategy Pattern for LLM providers
* Rate limiting
* Token usage tracking
* Cost tracking
* Prompt logging
* Response caching
* Async LLM calls
* More LLM providers
* PostgreSQL for analytics and logs
* Better error handling
* Production deployment
* Dockerize the complete application

## Learning Goals

This project was built to understand and implement:

* FastAPI architecture
* REST APIs
* React frontend integration
* Multiple LLM providers
* Redis key-value storage
* Redis Sets
* Session-based conversation history
* Server-Sent Events
* Streaming AI responses
* Provider abstraction
* Docker
* Frontend-backend communication
* Real-time response handling

## License

This project is for learning and development purposes.
