FROM python:3.12-slim
WORKDIR /code
COPY user_service/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY user_service/app ./app
COPY shared ./shared
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8001"]
