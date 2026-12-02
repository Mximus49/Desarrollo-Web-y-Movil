#!/bin/sh
# Prepara un contenedor de servicio antes de arrancarlo:
# lee su token de Vault (cada servicio tiene el suyo) y arma el archivo de certificados de confianza
# con la CA local de los servicios y la CA que genero Vault al partir.
set -e

if [ -z "$VAULT_TOKEN" ]; then
  until [ -s /run/qys/token ]; do sleep 1; done
  VAULT_TOKEN="$(cat /run/qys/token)"
  export VAULT_TOKEN
fi

until [ -s /vault-tls/vault-ca.pem ]; do sleep 1; done
cat /certs/ca.crt /vault-tls/vault-ca.pem > /tmp/confianza.pem
export SSL_CERT_FILE=/tmp/confianza.pem

exec "$@"
