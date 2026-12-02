# Prueba de humo del sistema completo en Docker (iniciar_sistema.ps1).
# Recorre la compra de punta a punta: login, pedido con Idempotency-Key, pago en la pasarela simulada,
# boleta, correo, GraphQL, analitica, despacho, caja e impresion de ordenes.
# Imprime OK o FALLA por paso y termina con codigo 1 si algo falla.
#
# Uso: python scripts/prueba_humo.py
# Ojo: el gateway permite 5 logins por minuto por correo e IP; cada corrida hace un login por usuario.

from email import message_from_bytes, policy
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
import sys
import time
import uuid

import httpx

BACKEND = Path(__file__).resolve().parent.parent
GATEWAY = "https://localhost:8000"
PASARELA = "https://localhost:8400"
ENVIADOS = BACKEND / "mensajeria" / "enviados"
VOLVER = "http://localhost:8080/pedidos.php"

http = httpx.Client(verify=str(BACKEND / "certs" / "ca.crt"), timeout=20.0)
fallas = []


def paso(nombre: str, ok: bool, detalle: str = ""):
    print(f"{'OK   ' if ok else 'FALLA'} {nombre}" + (f": {detalle}" if detalle else ""))
    if not ok:
        fallas.append(nombre)
    return ok


def login(email: str, password: str) -> dict:
    r = http.post(f"{GATEWAY}/api/auth/login", json={"email": email, "password": password})
    if r.status_code != 200:
        raise SystemExit(f"FALLA login {email}: {r.status_code} {r.text}")
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


def stock(admin: dict, product_id: str) -> int:
    r = http.get(f"{GATEWAY}/api/admin/products", headers=admin)
    return next(p["stock"] for p in r.json() if p["id"] == product_id)


def crear_pedido(cliente: dict, items: list, modalidad: str, clave: str | None = None, **extra) -> httpx.Response:
    headers = {**cliente, **({"Idempotency-Key": clave} if clave else {})}
    return http.post(f"{GATEWAY}/api/orders", json={"items": items, "modalidad": modalidad, **extra}, headers=headers)


def pagar_en_pasarela(pago: dict, order_id: str, estado: str, monto: int | None = None, duplicar: bool = False) -> dict:
    # Simula al navegador: abre la pagina de pago y aprieta un boton, sin seguir el redirect
    monto = pago["monto"] if monto is None else monto
    pagina = http.get(f"{PASARELA}/pagar", params={"payment_id": pago["payment_id"], "monto": monto,
                                                     "order_id": order_id, "volver": VOLVER})
    assert pagina.status_code == 200 and "doble de prueba" in pagina.text, pagina.text[:200]
    form = {"payment_id": pago["payment_id"], "monto": str(monto), "order_id": order_id, "volver": VOLVER, "estado": estado}
    if duplicar:
        form["duplicar"] = "1"
    r = http.post(f"{PASARELA}/confirmar", data=form, follow_redirects=False)
    location = r.headers.get("location", "")
    query = {k: v[0] for k, v in parse_qs(urlsplit(location).query).items()}
    return {"status": r.status_code, "location": location, **query}


def graphql(headers: dict, query: str) -> dict:
    return http.post(f"{GATEWAY}/api/graphql", json={"query": query}, headers=headers).json()


def buscar_correo(order_id: str, desde: float) -> str | None:
    # notifications trabaja en segundo plano: se espera a que aparezca el .eml de la boleta
    for _ in range(30):
        for archivo in ENVIADOS.glob("*.eml"):
            if archivo.stat().st_mtime < desde - 5:
                continue
            correo = message_from_bytes(archivo.read_bytes(), policy=policy.default)
            if order_id in correo.get_content() and "Boleta" in correo["Subject"]:
                return f"{archivo.name}, asunto '{correo['Subject']}', para {correo['To']}"
        time.sleep(1)
    return None


def main():
    inicio = time.time()
    salud = http.get(f"{GATEWAY}/health").json()
    paso("health del gateway con los 7 servicios", all(v == "OK" for v in salud["servicios"].values())
         and len(salud["servicios"]) == 7, str(salud["servicios"]))
    paso("health de la pasarela", http.get(f"{PASARELA}/health").status_code == 200)

    ana = login("ana@quesoysabor.cl", "Ana12345")
    admin = login("admin@quesoysabor.cl", "Admin12345")
    dueno = login("dueno@quesoysabor.cl", "Dueno12345")
    despacho = login("despacho@quesoysabor.cl", "Despacho12345")
    cajero = login("cajero@quesoysabor.cl", "Cajero12345")
    paso("login de ana, admin, dueno, despacho y cajero", True)

    # Pedido con Idempotency-Key y reintento con la misma clave
    antes = stock(admin, "chanco-ahumado")
    clave = f"humo-{uuid.uuid4()}"
    items = [{"product_id": "chanco-ahumado", "cantidad": 2}]
    r1 = crear_pedido(ana, items, "DESPACHO", clave)
    paso("crear pedido DESPACHO con Idempotency-Key -> 201", r1.status_code == 201, f"{r1.status_code} {r1.text[:150]}")
    pedido = r1.json()
    r2 = crear_pedido(ana, items, "DESPACHO", clave)
    paso("reintento con la misma clave -> 200 y mismo pedido", r2.status_code == 200 and r2.json().get("id") == pedido["id"],
         f"{r2.status_code}, id {r2.json().get('id')} vs {pedido['id']}")
    despues = stock(admin, "chanco-ahumado")
    paso("stock descontado una sola vez", antes - despues == 2, f"chanco-ahumado {antes} -> {despues}")
    r = crear_pedido(ana, items, "DESPACHO", "clave con espacios")
    paso("Idempotency-Key con formato invalido -> 400", r.status_code == 400, str(r.status_code))
    paso("pedido con direccion de Providencia", "Providencia" in (pedido.get("direccion_entrega") or ""),
         pedido.get("direccion_entrega"))

    # Pago aprobado en la pasarela
    r = http.post(f"{GATEWAY}/api/payments", json={"order_id": pedido["id"]}, headers=ana)
    paso("POST /api/payments -> 201", r.status_code == 201, f"{r.status_code} {r.text[:150]}")
    pago = r.json()
    paso("monto del pago = total del pedido", pago["monto"] == pedido["total"], f"{pago['monto']} / {pedido['total']}")
    res = pagar_en_pasarela(pago, pedido["id"], "APROBADO")
    paso("pasarela: 303 a la pagina del frontend con pago=APROBADO",
         res["status"] == 303 and res["location"].startswith(VOLVER + "?") and res.get("pago") == "APROBADO"
         and res.get("order_id") == pedido["id"], res["location"])
    p = http.get(f"{GATEWAY}/api/orders/{pedido['id']}", headers=ana).json()
    paso("pedido PAGADO con boleta", p["estado"] == "PAGADO" and bool(p.get("boleta")),
         f"{p['estado']}, boleta folio {(p.get('boleta') or {}).get('folio')}")

    # Segundo pedido: primero monto alterado en la URL (ERROR) y despues aviso duplicado (casilla)
    r = crear_pedido(ana, [{"product_id": "quesillo-fresco", "cantidad": 1}], "RETIRO", local_retiro="Local Providencia")
    pedido2 = r.json()
    pago2 = http.post(f"{GATEWAY}/api/payments", json={"order_id": pedido2["id"]}, headers=ana).json()
    res = pagar_en_pasarela(pago2, pedido2["id"], "APROBADO", monto=pago2["monto"] - 1000)
    paso("monto alterado en la URL -> pago=ERROR", res.get("pago") == "ERROR", f"{res.get('pago')}: {res.get('detalle')}")
    p2 = http.get(f"{GATEWAY}/api/orders/{pedido2['id']}", headers=ana).json()
    paso("con monto alterado el pedido sigue PENDIENTE_PAGO", p2["estado"] == "PENDIENTE_PAGO", p2["estado"])
    res = pagar_en_pasarela(pago2, pedido2["id"], "APROBADO", duplicar=True)
    paso("aviso enviado dos veces -> pago=APROBADO y segundo aviso duplicado",
         res.get("pago") == "APROBADO" and "duplicado" in res.get("detalle", ""), res.get("detalle"))
    estado_pago = http.get(f"{GATEWAY}/api/payments/{pago2['payment_id']}", headers=ana).json()["estado"]
    paso("pago del segundo pedido APROBADO", estado_pago == "APROBADO", estado_pago)

    # Correo de la boleta
    correo = buscar_correo(pedido["id"], inicio)
    paso("correo .eml de la boleta en mensajeria/enviados", correo is not None, correo or "no aparecio")

    # GraphQL
    g = graphql(ana, "{ misPedidos(limite: 5) { id estado total boleta { folio } lineas { nombre cantidad producto { nombre } } } }")
    ids = [x["id"] for x in (g.get("data") or {}).get("misPedidos") or []]
    paso("GraphQL misPedidos de ana", pedido["id"] in ids and not g.get("errors"), f"{len(ids)} pedidos, errores {g.get('errors')}")
    g = graphql(dueno, "{ panelAdmin { ventas { pedidosPagados totalVendido productosMasVendidos { nombre unidades } } "
                       "productosBajoStock(limite: 5) { id nombre stock } } }")
    panel = (g.get("data") or {}).get("panelAdmin") or {}
    paso("GraphQL panelAdmin del dueno", (panel.get("ventas") or {}).get("pedidosPagados", 0) >= 2 and not g.get("errors"),
         f"ventas {panel.get('ventas', {}).get('pedidosPagados')}, bajo stock {len(panel.get('productosBajoStock') or [])}")

    # Analitica
    r = http.get(f"{GATEWAY}/api/analytics/ventas", headers=dueno)
    paso("/api/analytics/ventas", r.status_code == 200 and r.json()["pedidos_pagados"] >= 2, r.text[:150])

    # Impresion de ordenes y despacho
    r = http.get(f"{GATEWAY}/api/admin/orders/imprimir", headers=despacho)
    paso("/api/admin/orders/imprimir devuelve HTML", r.status_code == 200 and r.headers["content-type"].startswith("text/html")
         and pedido["id"] in r.text, r.headers.get("content-type"))
    for estado in ("EN_PREPARACION", "EN_REPARTO", "ENTREGADO"):
        r = http.patch(f"{GATEWAY}/api/admin/orders/{pedido['id']}/estado", json={"estado": estado}, headers=despacho)
        paso(f"despacho avanza a {estado}", r.status_code == 200 and r.json()["estado"] == estado, f"{r.status_code} {r.text[:100]}")

    # Caja del dia
    r = http.get(f"{GATEWAY}/api/admin/caja", headers=cajero)
    caja = r.json()
    veces = [v["order_id"] for v in caja.get("ventas", [])]
    paso("/api/admin/caja del cajero con cada pedido una sola vez",
         r.status_code == 200 and veces.count(pedido["id"]) == 1 and veces.count(pedido2["id"]) == 1,
         f"{caja.get('cantidad')} ventas, total {caja.get('total_recaudado')}")

    print()
    if fallas:
        print(f"{len(fallas)} pasos fallaron: {', '.join(fallas)}")
        sys.exit(1)
    print("Todos los pasos OK")


if __name__ == "__main__":
    main()
