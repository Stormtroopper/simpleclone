FROM python:3.12-slim
WORKDIR /code
COPY feature_service/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY feature_service/app ./app
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8005"]
