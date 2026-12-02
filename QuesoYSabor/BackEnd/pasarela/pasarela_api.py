# Pasarela de pagos simulada (doble de prueba). No es un proveedor real ni mueve dinero.
# Reemplaza a la pasarela externa en el ambiente local y conserva su forma de trabajar:
#   GET  /pagar       pagina donde el comprador aprueba o rechaza el pago
#   POST /confirmar   firma el aviso con HMAC-SHA256 (webhook_secret de Vault), lo envia al webhook
#                     de payments a traves del API Gateway y devuelve al comprador al frontend
#   GET  /health
# Igual que scripts/pasarela_simulada.py, pero con pagina para el navegador.
#
# Uso: python -m uvicorn pasarela_api:app --port 8400 (con TLS y VAULT_TOKEN, ver docker-compose.sistema.yml)

from contextlib import asynccontextmanager
from contextvars import ContextVar
from html import escape
from urllib.parse import parse_qs, urlencode
import hashlib
import hmac
import json
import os
import uuid

import httpx
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.responses import HTMLResponse, RedirectResponse

VAULT_ADDR = os.getenv("VAULT_ADDR", "https://127.0.0.1:8200").rstrip("/")
VAULT_TOKEN = os.getenv("VAULT_TOKEN")
GATEWAY_URL = os.getenv("GATEWAY_URL", "https://localhost:8000").rstrip("/")
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:8080/")
ESTADOS = ("APROBADO", "RECHAZADO")

WEBHOOK_SECRET = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global WEBHOOK_SECRET
    if not VAULT_TOKEN:
        raise RuntimeError("VAULT_TOKEN no esta configurado")
    r = httpx.get(f"{VAULT_ADDR}/v1/secret/data/quesoysabor/pasarela", headers={"X-Vault-Token": VAULT_TOKEN}, timeout=5.0)
    if r.status_code != 200:
        raise RuntimeError("No fue posible leer quesoysabor/pasarela desde Vault")
    WEBHOOK_SECRET = r.json()["data"]["data"]["webhook_secret"]
    print(f"[pasarela][-] webhook_secret leido desde Vault ({VAULT_ADDR}); avisos a {GATEWAY_URL}/api/payments/webhook", flush=True)
    yield


app = FastAPI(title="Pasarela de pagos simulada (doble de prueba)", lifespan=lifespan)

RID = ContextVar("rid", default="-")


def log(texto: str):
    print(f"[pasarela][{RID.get()}] {texto}", flush=True)


@app.middleware("http")
async def registrar(request: Request, call_next):
    # La pasarela es externa al backend: usa su propio identificador por solicitud
    RID.set(uuid.uuid4().hex[:12])
    response = await call_next(request)
    log(f"{request.method} {request.url.path} -> {response.status_code}")
    return response


def pesos(monto: int) -> str:
    return f"${monto:,}".replace(",", ".")


@app.get("/health")
def health():
    return {"status": "OK", "service": "Pasarela de pagos simulada"}


@app.get("/pagar", response_class=HTMLResponse)
def pagar(
    payment_id: str = Query(min_length=1, max_length=40),
    monto: int = Query(ge=0, le=100_000_000),
    order_id: str = Query("", max_length=40),
    volver: str = Query("", max_length=500)
):
    log(f"pagina de pago: pago {payment_id}, pedido {order_id or '-'}, monto {monto}")
    ocultos = "".join(f"<input type='hidden' name='{k}' value='{escape(str(v), quote=True)}'>"
                      for k, v in (("payment_id", payment_id), ("monto", monto), ("order_id", order_id), ("volver", volver)))
    return f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><link rel="icon" href="data:,"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pasarela de pagos simulada</title>
<style>
body{{font-family:sans-serif;max-width:480px;margin:40px auto;padding:0 16px;color:#222}}
.aviso{{background:#fff3cd;border:1px solid #e0c36b;padding:8px 12px;border-radius:4px}}
.monto{{font-size:2em;margin:16px 0}}
button{{font-size:1em;padding:10px 20px;margin:8px 8px 0 0;border:0;border-radius:4px;cursor:pointer;color:#fff}}
.aprobar{{background:#2e7d32}}.rechazar{{background:#c62828}}
</style></head>
<body>
<h1>Pasarela de pagos simulada (doble de prueba)</h1>
<p class="aviso">Ambiente de prueba: aqui no se cobra dinero real. Esta pagina reemplaza al proveedor de pagos.</p>
<p>Pedido: <strong>{escape(order_id or '-')}</strong><br>Pago: {escape(payment_id)}</p>
<p class="monto">Total a pagar: <strong>{escape(pesos(monto))}</strong></p>
<form method="post" action="/confirmar">
{ocultos}
<label><input type="checkbox" name="duplicar" value="1"> Enviar el aviso dos veces (prueba de idempotencia)</label><br>
<button class="aprobar" type="submit" name="estado" value="APROBADO">Aprobar</button>
<button class="rechazar" type="submit" name="estado" value="RECHAZADO">Rechazar</button>
</form>
</body></html>"""


@app.post("/confirmar")
async def confirmar(request: Request):
    # Se lee el formulario a mano para no agregar python-multipart solo por esto
    form = {k: v[0] for k, v in parse_qs((await request.body()).decode("utf-8", "replace")).items()}
    payment_id = form.get("payment_id", "")
    order_id = form.get("order_id", "")[:40]
    volver = form.get("volver", "")
    estado = form.get("estado", "")
    if not 1 <= len(payment_id) <= 40 or estado not in ESTADOS or not form.get("monto", "").isdigit():
        raise HTTPException(400, "Formulario de pago invalido")
    monto = int(form["monto"])
    envios = 2 if form.get("duplicar") == "1" else 1

    aviso = {"evento_id": str(uuid.uuid4()), "payment_id": payment_id, "estado": estado, "monto": monto}
    cuerpo = json.dumps(aviso).encode()
    firma = hmac.new(WEBHOOK_SECRET.encode(), cuerpo, hashlib.sha256).hexdigest()
    url = f"{GATEWAY_URL}/api/payments/webhook"
    log(f"aviso armado: evento {aviso['evento_id']}, pago {payment_id}, {estado}, monto {monto}; "
        f"firmado con HMAC-SHA256 (webhook_secret de Vault), {envios} envio(s)")

    respuestas = []
    async with httpx.AsyncClient(timeout=10.0) as client:
        for n in range(1, envios + 1):
            # Si hay duplicado se reenvia exactamente el mismo cuerpo, con el mismo evento_id
            try:
                r = await client.post(url, content=cuerpo, headers={"Content-Type": "application/json", "X-Firma": firma})
            except httpx.RequestError as exc:
                log(f"envio {n}/{envios} POST {url}: sin respuesta ({type(exc).__name__})")
                respuestas.append(None)
                continue
            log(f"envio {n}/{envios} POST {url}: respuesta {r.status_code} {r.text[:200]} "
                f"(X-Request-Id del gateway {r.headers.get('x-request-id', '-')})")
            respuestas.append(r)

    if all(r is not None and r.status_code == 200 for r in respuestas):
        resultado = estado
        detalle = "Pago aprobado" if estado == "APROBADO" else "Pago rechazado"
        if envios == 2:
            detalle += "; segundo aviso duplicado" if respuestas[1].json().get("duplicado") else "; segundo aviso procesado"
    else:
        resultado = "ERROR"
        malo = next(r for r in respuestas if r is None or r.status_code != 200)
        if malo is None:
            detalle = "El gateway no respondio"
        else:
            try:
                motivo = malo.json().get("detail", "")
            except ValueError:
                motivo = ""
            detalle = f"El aviso fue rechazado ({malo.status_code}) {motivo}".strip()

    # Solo se vuelve a paginas del frontend, asi la pasarela no sirve para redirigir a cualquier sitio
    destino = volver if volver.startswith(FRONTEND_URL) else FRONTEND_URL + "pedidos.php"
    query = urlencode({"pago": resultado, "order_id": order_id, "detalle": detalle[:120]})
    log(f"resultado {resultado}: se redirige al comprador a {destino}")
    return RedirectResponse(f"{destino}{'&' if '?' in destino else '?'}{query}", status_code=303)
