# Muestra los documentos de una coleccion de MongoDB del sistema en Docker (evidencia de persistencia).
# La clave del administrador de MongoDB se lee desde Vault en el momento; no queda en archivos.
# Nunca muestra password_hash ni token_hash.
# Uso: .\scripts\consultar_bd.ps1 <base> <coleccion> [filtro JSON]
#   .\scripts\consultar_bd.ps1 quesoysabor_orders pedidos '{"estado":"PAGADO"}'
#   .\scripts\consultar_bd.ps1 quesoysabor_auth usuarios

param(
    [Parameter(Mandatory = $true)][ValidatePattern('^[A-Za-z0-9_]+$')][string]$Base,
    [Parameter(Mandatory = $true)][ValidatePattern('^[A-Za-z0-9_]+$')][string]$Coleccion,
    [string]$Filtro = '{}'
)

# El token raiz de Vault se genera al azar en cada arranque y solo existe dentro del contenedor de Vault
$clave = docker exec -e VAULT_ADDR=https://127.0.0.1:8200 -e VAULT_SKIP_VERIFY=1 qys-vault `
    sh -c 'VAULT_TOKEN=$VAULT_DEV_ROOT_TOKEN_ID vault kv get -field=clave secret/quesoysabor/mongo-admin'
if ($LASTEXITCODE -ne 0 -or -not $clave) { throw "No se pudo leer la clave de MongoDB desde Vault (esta levantado el sistema?)" }

# El filtro viaja en base64 porque PowerShell 5 le quita las comillas al pasarlo a docker
$filtro64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($Filtro))
$js = "db.getSiblingDB('admin').auth('admin', process.env.QYS_CLAVE);" +
      "const f = EJSON.parse(Buffer.from('$filtro64', 'base64').toString('utf8'));" +
      "const docs = db.getSiblingDB('$Base').getCollection('$Coleccion').find(f, {password_hash: 0, token_hash: 0}).toArray();" +
      "print(docs.length + ' documentos en $Base.$Coleccion con filtro ' + EJSON.stringify(f));" +
      "print(EJSON.stringify(docs, null, 2, {relaxed: true}));"
# La clave va por variable de entorno para que no aparezca en la linea de comandos del contenedor
docker exec -e QYS_CLAVE=$clave qys-mongo mongosh --quiet --eval $js
