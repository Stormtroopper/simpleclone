import asyncio
import json
import logging
import os

from aiokafka import AIOKafkaConsumer

logger = logging.getLogger("uvicorn.error")
KAFKA_BOOTSTRAP_SERVERS = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "localhost:9092")
TOPICS = [
    "reservation.cancelled",
    "reservation.made",
    "user.registered",
    "user.logged_in",
    "user.logged_out",
    "password.changed",
]


async def handle_event(topic: str, event: dict):
    user_id = event.get("user_id")
    if topic == "reservation.made":
        logger.info("Sending booking confirmation to user %s", user_id)
    elif topic == "reservation.cancelled":
        logger.info("Sending cancellation notice to user %s", user_id)
    elif topic == "user.registered":
        logger.info("Sending welcome email to %s", (event.get("data") or {}).get("email"))
    else:
        logger.info("Received %s for user %s", topic, user_id)


async def consume():
    consumer = AIOKafkaConsumer(
        *TOPICS,
        bootstrap_servers=KAFKA_BOOTSTRAP_SERVERS,
        group_id="notification-service-group",
        auto_offset_reset="earliest",
    )
    try:
        await consumer.start()
        async for message in consumer:
            try:
                await handle_event(message.topic, json.loads(message.value))
            except Exception:
                logger.exception("Skipping bad message on %s", message.topic)
    finally:
        await consumer.stop()


async def run_consumer():
    while True:
        try:
            await consume()
        except Exception as e:
            logger.warning("Kafka consumer error, retrying in 5s: %r", e)
        await asyncio.sleep(5)
