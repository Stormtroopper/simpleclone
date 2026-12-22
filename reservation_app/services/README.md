# Reservation services

Run from this folder:

    cp .env.example .env
    docker compose up --build

The API is at http://localhost:8000 (the client's default).

| Path | Service | Port |
|---|---|---|
| /users | user_service | 8001 |
| /restaurants, /tables | restaurant_service | 8002 |
| /reservations | booking_service | 8003 |
| /events/{user_id} | notification_service | 8004 |
| /features | feature_service | 8005 |

Only the gateway is published to your machine.

## Differences from `server/`

- Reservations take `user_id`, `restaurant_id` and `table_ids` (was `user`, `restaurant`, `tables`). Tables take `restaurant_id`.
- A missing reservation returns 404 (was 400).
- Each service has its own database. Existing data is not migrated.

## Not done yet

- No password storage or `/auth/login`.
- The client's register form sends `name`; the API expects `firstName` and `lastName`.
- No double-booking check.
