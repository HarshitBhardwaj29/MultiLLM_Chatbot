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