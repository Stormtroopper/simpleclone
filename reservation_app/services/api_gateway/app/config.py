import os

USERS = os.getenv("USER_SERVICE_URL", "http://localhost:8001")
RESTAURANTS = os.getenv("RESTAURANT_SERVICE_URL", "http://localhost:8002")
BOOKINGS = os.getenv("BOOKING_SERVICE_URL", "http://localhost:8003")
NOTIFICATIONS = os.getenv("NOTIFICATION_SERVICE_URL", "http://localhost:8004")
FEATURES = os.getenv("FEATURE_SERVICE_URL", "http://localhost:8005")

# first path segment -> service that owns it
ROUTES = {
    "users": USERS,
    "auth":USERS,
    "restaurants": RESTAURANTS,
    "tables": RESTAURANTS,
    "reservations": BOOKINGS,
    "events": NOTIFICATIONS,
    "features": FEATURES,
}
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if o.strip()]
