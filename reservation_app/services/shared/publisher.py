import asyncio
import logging
import os
from datetime import datetime, timezone

from aiokafka import AIOKafkaProducer

from shared.events import BaseEvent, EventType

logger = logging.getLogger("uvicorn.error")


async def publish(event_type: EventType, user_id: str, data: dict):
    """Send an event to Kafka. A broker outage is logged and never fails the request."""
    servers = os.getenv("KAFKA_BOOTSTRAP_SERVERS")
    if not servers:
        return
    event = BaseEvent(event_type=event_type, timestamp=datetime.now(timezone.utc), user_id=user_id, data=data)
    producer = None
    try:
        producer = AIOKafkaProducer(bootstrap_servers=servers, request_timeout_ms=3000)
        await asyncio.wait_for(producer.start(), 5)
        await asyncio.wait_for(producer.send_and_wait(event_type.value, event.model_dump_json().encode()), 5)
    except Exception as e:
        logger.warning("Could not publish %s: %r", event_type.value, e)
    finally:
        if producer:
            await producer.stop()
