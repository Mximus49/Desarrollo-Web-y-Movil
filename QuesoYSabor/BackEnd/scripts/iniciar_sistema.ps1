# Levanta el sistema completo de Queso & Sabor en Docker, partiendo de cero:
# Vault con secretos nuevos, MongoDB vacio con los datos de prueba, RabbitMQ, todos los servicios,
# el gateway, la pasarela simulada y el frontend.
# Requiere Docker Desktop abierto y los certificados creados (python scripts\generar_certificados.py).
# Uso: .\scripts\iniciar_sistema.ps1

$backend = Split-Path -Parent $PSScriptRoot
# La ruta se rearma con las mayusculas reales de cada carpeta: si se entro con otras (cd ...\backend),
# el docker compose actual rechaza el build con "additional privileges requested: --allow=fs.read=..."
$real = $backend.Substring(0, 3).ToUpper()
foreach ($parte in $backend.Substring(3).Split('\', [StringSplitOptions]::RemoveEmptyEntries)) {
    $real = (Get-ChildItem -LiteralPath $real -Directory -Force | Where-Object Name -eq $parte).FullName
}
$backend = $real
if (-not (Test-Path "$backend\certs\servidor.crt")) { throw "Faltan certificados. Corra: python scripts\generar_certificados.py" }
$servicios = @("auth", "inventory", "orders", "clients", "payments", "analytics", "graphql")

Push-Location $backend
try {
    # Token raiz de Vault nuevo en cada arranque. Solo vive en esta variable y en el contenedor de Vault;
    # para verlo: docker exec qys-vault printenv VAULT_DEV_ROOT_TOKEN_ID.
    # Va antes del down: el compose exige la variable y sin ella el down no baja nada.
    $env:QYS_VAULT_ROOT_TOKEN = "qys-" + [guid]::NewGuid().ToString("N")
    # Se baja lo anterior con sus volumenes: Vault y MongoDB guardan todo en memoria y parten de nuevo
    docker compose -f docker-compose.sistema.yml down -v --remove-orphans
    if ($LASTEXITCODE -ne 0) { throw "docker compose no pudo bajar el sistema anterior" }
    docker compose -f docker-compose.sistema.yml up -d --build
    if ($LASTEXITCODE -ne 0) { throw "docker compose no pudo levantar el sistema" }

    Write-Host "Esperando que el gateway vea los $($servicios.Count) servicios en OK..."
    $estado = $null
    $listo = $false
    for ($i = 0; $i -lt 90 -and -not $listo; $i++) {
        # --ssl-no-revoke: la CA local no publica lista de revocacion y el curl de Windows la exige
        $estado = curl.exe -s --ssl-no-revoke --cacert "$backend\certs\ca.crt" https://localhost:8000/health
        try {
            $s = ($estado | ConvertFrom-Json).servicios
            $listo = @($servicios | Where-Object { $s.$_ -ne "OK" }).Count -eq 0
        } catch { }
        if (-not $listo) { Start-Sleep -Seconds 2 }
    }
    Write-Host "Health del gateway: $estado"
    if (-not $listo) { Write-Warning "Algun servicio no quedo OK. Revise: docker compose -f docker-compose.sistema.yml ps" }
    Write-Host ""
    Write-Host "Frontend:  http://localhost:8080"
    Write-Host "Gateway:   https://localhost:8000   (health: https://localhost:8000/health)"
    Write-Host "Pasarela:  https://localhost:8400   (pasarela de pagos simulada, doble de prueba)"
    Write-Host "Vault UI:  https://localhost:8200   (token: docker exec qys-vault printenv VAULT_DEV_ROOT_TOKEN_ID)"
    Write-Host "Correos:   $backend\mensajeria\enviados"
    Write-Host "Logs:      docker logs -f qys-gateway   (tambien qys-auth, qys-clients, qys-inventory, qys-orders, qys-payments,"
    Write-Host "           qys-analytics, qys-graphql, qys-notifications, qys-pasarela, qys-mensajeria, qys-mongo, qys-rabbitmq)"
    Write-Host "Base:      .\scripts\consultar_bd.ps1 quesoysabor_orders pedidos '{""estado"":""PAGADO""}'"
} finally {
    Pop-Location
}
