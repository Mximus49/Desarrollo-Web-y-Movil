#!/bin/sh
# Carga los secretos del sistema en Vault (Secret Manager) y entrega a cada servicio un token propio.
# Las claves se generan al azar en cada arranque; no quedan escritas en el codigo ni en el compose.
set -e

export VAULT_ADDR=https://vault:8200
export VAULT_CACERT=/vault-tls/vault-ca.pem

until [ -s "$VAULT_CACERT" ] && vault status >/dev/null 2>&1; do sleep 1; done
echo "Vault listo en $VAULT_ADDR"

clave() { head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n'; }

# Clave de servicio: quien llama a un servicio usa la clave de ese servicio
for s in auth inventory orders clients payments analytics graphql; do
  vault kv put "secret/quesoysabor/$s" service_key="$(clave)" >/dev/null
  echo "Clave de servicio: secret/quesoysabor/$s"
done

# Usuario de MongoDB propio de cada servicio (lo crea crear_bd.py con estos datos)
for s in auth inventory orders clients payments notifications; do
  c="$(clave)"
  vault kv put "secret/quesoysabor/db/$s" usuario="qys_$s" clave="$c" base="quesoysabor_$s" \
    uri="mongodb://qys_$s:$c@mongo:27017/?authSource=admin" >/dev/null
  echo "Credencial de base de datos: secret/quesoysabor/db/$s"
done

raiz="$(clave)"
broker="$(clave)"
vault kv put secret/quesoysabor/mongo-admin usuario=admin clave="$raiz" >/dev/null
vault kv put secret/quesoysabor/mensajeria api_key="$(clave)" >/dev/null
vault kv put secret/quesoysabor/pasarela webhook_secret="$(clave)" >/dev/null
vault kv put secret/quesoysabor/broker usuario=queso clave="$broker" >/dev/null
echo "Integraciones cargadas: mongo-admin, mensajeria, pasarela y broker"

# Politicas: cada servicio solo puede leer las rutas que necesita
politica() {
  nombre="$1"; shift
  : > /tmp/politica.hcl
  for ruta in "$@"; do
    echo "path \"secret/data/quesoysabor/$ruta\" { capabilities = [\"read\"] }" >> /tmp/politica.hcl
  done
  vault policy write "quesoysabor-$nombre" /tmp/politica.hcl >/dev/null
  echo "Politica quesoysabor-$nombre: $*"
}
politica gateway auth inventory orders clients payments analytics graphql
politica auth auth db/auth mensajeria
politica inventory inventory db/inventory
politica clients clients db/clients auth
politica orders orders db/orders inventory clients broker
politica payments payments db/payments orders pasarela
politica analytics analytics orders
politica graphql graphql orders inventory analytics
politica notifications db/notifications broker mensajeria auth
politica mensajeria mensajeria
politica pasarela pasarela

# Un token por servicio, de 24 horas, con su politica. Cada contenedor monta solo su carpeta.
for s in gateway auth inventory clients orders payments analytics graphql notifications mensajeria pasarela; do
  mkdir -p "/tokens/$s"
  vault token create -policy="quesoysabor-$s" -ttl=24h -field=token > "/tokens/$s/token"
  echo "Token creado para $s"
done
mkdir -p /tokens/mongo /tokens/rabbitmq
printf %s "$raiz" > /tokens/mongo/root_password
# RabbitMQ no lee claves desde archivos (*_FILE), por eso se le deja un archivo de configuracion
# con el usuario del broker que quedo en Vault
printf 'default_user = queso\ndefault_pass = %s\n' "$broker" > /tokens/rabbitmq/20-quesoysabor.conf
chmod -R a+rX /tokens
echo "Secretos y tokens listos"
