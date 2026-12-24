FROM python:3.12-slim
WORKDIR /code
COPY notification_service/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY notification_service/app ./app
COPY shared ./shared
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8004"]
