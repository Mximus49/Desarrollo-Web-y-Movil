# Baja todos los contenedores del sistema y borra sus volumenes (secretos y tokens).
# Los correos de mensajeria\enviados quedan en el host.
# Uso: .\scripts\detener_sistema.ps1

$backend = Split-Path -Parent $PSScriptRoot
Push-Location $backend
# El compose exige el token raiz de Vault; al bajar el sistema no se usa, basta con cualquier valor
if (-not $env:QYS_VAULT_ROOT_TOKEN) { $env:QYS_VAULT_ROOT_TOKEN = "no-se-usa-al-detener" }
docker compose -f docker-compose.sistema.yml down -v --remove-orphans
Pop-Location
