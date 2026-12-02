# Imagen comun de los servicios Python (gateway, auth, clients, inventory, orders, payments, analytics,
# mensajeria, notifications y pasarela). Cada contenedor usa esta misma imagen y cambia solo la carpeta
# y el comando (ver docker-compose.sistema.yml).
FROM python:3.12-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY gateway ./gateway
COPY auth-service ./auth-service
COPY clients ./clients
COPY inventory ./inventory
COPY orders ./orders
COPY payments ./payments
COPY analytics ./analytics
COPY mensajeria ./mensajeria
COPY notifications ./notifications
COPY pasarela ./pasarela
COPY scripts ./scripts
COPY docker/entrypoint.sh /entrypoint.sh
# Por si el archivo llega con fin de linea de Windows
RUN sed -i 's/\r$//' /entrypoint.sh && chmod +x /entrypoint.sh

ENV PYTHONUNBUFFERED=1
ENTRYPOINT ["/entrypoint.sh"]
