import json
import redis

from app.core.config import (
    REDIS_HOST,
    REDIS_PORT,
    REDIS_DB,
)

redis_client = redis.Redis(
    host=REDIS_HOST,
    port=REDIS_PORT,
    db=REDIS_DB,
    decode_responses=True,
)


def get_messages(session_id: str):
    key = f"chat:{session_id}"
    data = redis_client.get(key)
    if data is None:
        return []
    return json.loads(data)

def save_messages(session_id: str, messages):
    key = f"chat:{session_id}"
    redis_client.set(
        key,
        json.dumps(messages)
    )

def delete_messages(session_id: str):
    key = f"chat:{session_id}"
    redis_client.delete(key)


def save_chat_title(session_id: str, title: str):
    key = f"chat:title:{session_id}"
    redis_client.set(key, title)


def get_chat_title(session_id: str):
    key = f"chat:title:{session_id}"
    return redis_client.get(key)


def save_session_id(session_id: str):
    redis_client.sadd("chat:sessions", session_id)


def get_all_sessions():
    return list(redis_client.smembers("chat:sessions"))