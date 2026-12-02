# Evidencia de que un backend rechaza llamadas que no vienen del gateway.
# Desde dentro de la red privada de Docker se llama a inventory sin la X-Service-Key que esta en Vault,
# fingiendo ser admin con la cabecera de rol. inventory responde 403 y lo deja en su log.
# Uso: .\scripts\probar_acceso_directo.ps1   (con el modulo levantado)

$codigo = "import httpx; r = httpx.get('https://inventory:9001/admin/products', headers={'X-Authenticated-Roles': 'admin'}, verify='/tmp/confianza.pem'); print('Respuesta de inventory:', r.status_code, r.text)"
docker exec qys-gateway python -c $codigo
Write-Host ""
Write-Host "Log de inventory:"
docker logs qys-inventory 2>&1 | Select-String "invalida" | Select-Object -Last 1
