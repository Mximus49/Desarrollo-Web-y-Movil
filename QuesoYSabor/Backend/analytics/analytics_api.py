from collections import defaultdict
from contextlib import asynccontextmanager
from contextvars import ContextVar
import os
import secrets

import httpx
from datetime import date
from typing import Optional

from fastapi import FastAPI, HTTPException, Header, Depends

# Servicio de analitica para el dueno y el administrador.
# Va separado de orders para que los reportes no compitan con la venta.
# No guarda datos propios ni datos personales: calcula sobre las ventas que entrega orders.

VAULT_ADDR = os.getenv("VAULT_ADDR", "https://127.0.0.1:8200").rstrip("/")
VAULT_TOKEN = os.getenv("VAULT_TOKEN")
ORDERS_URL = os.getenv("ORDERS_URL", "https://127.0.0.1:9002")

if not VAULT_TOKEN:
    raise RuntimeError("VAULT_TOKEN no esta configurado")

SECRETOS = {}


def leer_secreto_vault(ruta: str) -> dict:
    response = httpx.get(
        f"{VAULT_ADDR}/v1/secret/data/{ruta}",
        headers={"X-Vault-Token": VAULT_TOKEN},
        timeout=5.0
    )
    if response.status_code != 200:
        raise RuntimeError(f"No fue posible leer {ruta} desde Vault")
    return response.json()["data"]["data"]


@asynccontextmanager
async def lifespan(app: FastAPI):
    SECRETOS["propia"] = leer_secreto_vault("quesoysabor/analytics")["service_key"]
    SECRETOS["orders"] = leer_secreto_vault("quesoysabor/orders")["service_key"]
    print(f"[analytics][-] secretos leidos desde Vault ({VAULT_ADDR}): clave propia y clave de orders", flush=True)
    yield


app = FastAPI(title="Analytics Service", lifespan=lifespan)


RID = ContextVar("rid", default="-")  # identificador de la solicitud que puso el gateway


def log(texto: str):
    print(f"[analytics][{RID.get()}] {texto}", flush=True)


async def verificar_llamada(x_service_key: str = Header(default=""), x_request_id: str = Header(default="-")):
    RID.set(x_request_id)
    if not secrets.compare_digest(x_service_key, SECRETOS["propia"]):
        log("X-Service-Key invalida: no coincide con el secreto de Vault -> 403, llamada rechazada")
        raise HTTPException(status_code=403, detail="Llamada no autorizada")
    log("X-Service-Key verificada con el secreto de Vault: llamada permitida")


def requiere_rol(*roles):
    def revisar(x_authenticated_roles: str = Header(default="")):
        if not set(x_authenticated_roles.split(",")) & set(roles):
            log(f"rol {x_authenticated_roles or 'sin rol'} no permitido (se requiere {', '.join(roles)}) -> 403")
            raise HTTPException(status_code=403, detail="Rol sin permiso")
    return revisar


def resumir(ventas: list) -> dict:
    por_dia = defaultdict(int)
    por_producto = defaultdict(lambda: {"nombre": "", "unidades": 0, "monto": 0})
    for venta in ventas:
        por_dia[venta["fecha"]] += venta["total"]
        for item in venta["items"]:
            fila = por_producto[item["product_id"]]
            fila["nombre"] = item["nombre"]
            fila["unidades"] += item["cantidad"]
            fila["monto"] += item["subtotal"]
    total = sum(v["total"] for v in ventas)
    ranking = sorted(
        ({"product_id": pid, **datos} for pid, datos in por_producto.items()),
        key=lambda fila: fila["unidades"], reverse=True
    )
    return {
        "pedidos_pagados": len(ventas),
        "total_vendido": total,
        "ticket_promedio": round(total / len(ventas)) if ventas else 0,
        "ventas_por_dia": [{"fecha": f, "total": t} for f, t in sorted(por_dia.items())],
        "productos_mas_vendidos": ranking[:5]
    }


@app.get("/health", dependencies=[Depends(verificar_llamada)])
def health():
    return {"status": "OK", "service": "Analytics"}


@app.get("/analytics/ventas", dependencies=[Depends(verificar_llamada), Depends(requiere_rol("admin", "dueno"))])
async def reporte_ventas(desde: Optional[date] = None, hasta: Optional[date] = None):
    if desde and hasta and desde > hasta:
        raise HTTPException(400, "La fecha desde es mayor que hasta")
    # analytics no tiene base propia: pide las ventas a orders
    log(f"llamando a orders: GET {ORDERS_URL}/internal/ventas (con X-Service-Key de Vault y X-Request-Id)")
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(f"{ORDERS_URL}/internal/ventas",
                                    headers={"X-Service-Key": SECRETOS["orders"], "X-Request-Id": RID.get()})
    except httpx.RequestError:
        log("orders no responde -> 503")
        raise HTTPException(503, "orders no disponible")
    log(f"respuesta de orders: {resp.status_code}")
    if resp.status_code != 200:
        raise HTTPException(502, "No se pudieron obtener las ventas")
    ventas = [v for v in resp.json()
              if (not desde or v["fecha"] >= desde.isoformat()) and (not hasta or v["fecha"] <= hasta.isoformat())]
    resumen = resumir(ventas)
    log(f"reporte calculado: {resumen['pedidos_pagados']} pedidos pagados, total {resumen['total_vendido']}")
    return resumen

