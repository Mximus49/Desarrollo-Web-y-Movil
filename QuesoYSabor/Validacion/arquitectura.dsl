/*
  Arquitectura de Queso & Sabor (versión v3.0) en Structurizr DSL, modelo C4.
  Para verlo: pegar este archivo en https://structurizr.com/dsl o abrirlo con Structurizr Lite.
  Vistas: contexto del sistema, contenedores, secretos (Vault) y la compra paso a paso.
  Las conexiones salen de docker-compose.sistema.yml y del código de cada servicio.
*/
workspace "Queso & Sabor" "Sistema de ventas en línea de una quesería con tres locales (caso 31)" {

    model {
        cliente = person "Cliente" "Compra quesos en línea, paga y revisa sus pedidos y su perfil."
        personal = person "Personal de la tienda" "Despacho, cajero, dueño y administrador. Cada rol ve solo sus pantallas."

        pasarela = softwareSystem "Pasarela de pagos" "Doble de prueba del proveedor de pagos. Cobra de mentira y avisa el resultado con un mensaje firmado (HMAC-SHA256)." "Externo"
        correo = softwareSystem "Proveedor de correo" "Doble de prueba del proveedor de correo. Valida direcciones y guarda los correos enviados como archivos .eml." "Externo"

        qys = softwareSystem "Queso & Sabor" "Tienda en línea: catálogo, carrito, pedidos, pagos, boletas, despacho, caja y reportes." {
            frontend = container "Frontend web" "Páginas de la tienda y de cada rol. Corre en el navegador y llama al gateway." "PHP 8.3, Apache, Bootstrap, JavaScript" "Web"
            gateway = container "API Gateway" "Única entrada a la API. Revisa el token con el Auth Service, aplica la tabla de rutas por rol, limita intentos de login y agrega el X-Request-Id." "Python, FastAPI"
            auth = container "Auth Service" "Registro, login, emisión y revocación de tokens, introspección y usuarios del personal." "Python, FastAPI"
            inventory = container "inventory" "Productos, precios, ofertas y stock. Reserva y devuelve stock." "Python, FastAPI"
            clients = container "clients" "Perfil del cliente: RUT, teléfono y dirección de despacho." "Python, FastAPI"
            orders = container "orders" "Pedidos, estados, boleta con folio, caja del día e impresión de órdenes. Evita duplicados con Idempotency-Key." "Python, FastAPI"
            payments = container "payments" "Crea los pagos y verifica la firma y el monto del aviso de la pasarela." "Python, FastAPI"
            analytics = container "analytics" "Reportes de ventas por período, por día y productos más vendidos." "Python, FastAPI"
            graphql = container "GraphQL Gateway" "Junta datos de varios subsistemas en una consulta, conserva los permisos y limita profundidad y campos." "Node.js 22, Apollo Server"
            notifications = container "Notificaciones" "Consume los eventos de pedidos y envía la boleta y los avisos de estado por correo." "Python, consumidor STOMP"
            rabbitmq = container "RabbitMQ" "Cola /queue/pedidos con los eventos de pedido pagado y cambio de estado." "RabbitMQ 3.13, STOMP" "Cola"
            mongo = container "MongoDB" "Una base por servicio (quesoysabor_auth, _clients, _inventory, _orders, _payments, _notifications), cada una con su propio usuario y validadores." "MongoDB 8" "BaseDeDatos"
            vault = container "Vault" "Guarda las claves entre servicios, las credenciales de MongoDB, la clave del webhook y la del broker. Cada servicio tiene un token que solo lee sus rutas." "HashiCorp Vault" "Secretos"
        }

        # Personas y sistemas externos
        cliente -> frontend "Compra, paga y revisa sus pedidos" "HTTP :8080"
        personal -> frontend "Despacha, cobra, revisa reportes y administra" "HTTP :8080"
        cliente -> pasarela "Aprueba o rechaza el pago" "HTTPS :8400"

        # Entrada a la API
        frontend -> gateway "Llama a la API REST y GraphQL con token Bearer" "HTTPS :8000, JSON"
        gateway -> auth "Login, registro e introspección del token" "HTTPS :8100"
        gateway -> inventory "Enruta solicitudes autorizadas" "HTTPS :9001, X-Service-Key"
        gateway -> orders "Enruta solicitudes autorizadas" "HTTPS :9002, X-Service-Key"
        gateway -> clients "Enruta solicitudes autorizadas" "HTTPS :9003, X-Service-Key"
        gateway -> payments "Enruta solicitudes autorizadas y el aviso de la pasarela" "HTTPS :9004, X-Service-Key"
        gateway -> analytics "Enruta solicitudes autorizadas" "HTTPS :9005, X-Service-Key"
        gateway -> graphql "Enruta consultas GraphQL" "HTTPS :8090, X-Service-Key"

        # Llamadas entre servicios
        graphql -> orders "Lee pedidos" "HTTPS"
        graphql -> inventory "Lee productos y stock" "HTTPS"
        graphql -> analytics "Lee ventas" "HTTPS"
        orders -> inventory "Reserva y devuelve stock" "HTTPS"
        orders -> clients "Lee la dirección de despacho" "HTTPS"
        orders -> rabbitmq "Publica pedido pagado y cambio de estado" "STOMP :61613"
        payments -> orders "Marca el pedido como pagado" "HTTPS"
        analytics -> orders "Lee las ventas" "HTTPS"
        clients -> auth "Crea la cuenta de un cliente registrado en el local" "HTTPS"
        notifications -> rabbitmq "Consume los eventos de pedidos" "STOMP :61613"
        notifications -> auth "Obtiene el correo del cliente" "HTTPS"
        notifications -> correo "Envía la boleta y los avisos de estado" "HTTPS"
        auth -> correo "Verifica que el correo exista al registrarse" "HTTPS"
        pasarela -> gateway "Avisa el resultado del pago (webhook firmado)" "HTTPS, HMAC-SHA256"

        # Persistencia
        auth -> mongo "Usuarios y sesiones (TTL)" "MongoDB"
        clients -> mongo "Perfiles de clientes" "MongoDB"
        inventory -> mongo "Productos y stock" "MongoDB"
        orders -> mongo "Pedidos y boletas" "MongoDB"
        payments -> mongo "Pagos y avisos recibidos" "MongoDB"
        notifications -> mongo "Bandeja de salida" "MongoDB"

        # Secretos: cada servicio lee solo sus rutas con su propio token
        gateway -> vault "Lee sus claves de servicio" "HTTPS :8200"
        auth -> vault "Lee sus secretos" "HTTPS :8200"
        inventory -> vault "Lee sus secretos" "HTTPS :8200"
        clients -> vault "Lee sus secretos" "HTTPS :8200"
        orders -> vault "Lee sus secretos" "HTTPS :8200"
        payments -> vault "Lee sus secretos y la clave del webhook" "HTTPS :8200"
        analytics -> vault "Lee sus secretos" "HTTPS :8200"
        graphql -> vault "Lee sus secretos" "HTTPS :8200"
        notifications -> vault "Lee sus secretos y la clave del broker" "HTTPS :8200"
        pasarela -> vault "Lee la clave para firmar el webhook" "HTTPS :8200"
        correo -> vault "Lee su clave de API" "HTTPS :8200"
    }

    views {
        systemContext qys "Contexto" "Quién usa Queso & Sabor y con qué sistemas externos se conecta." {
            include *
            autoLayout lr
        }

        container qys "Contenedores" "Partes del sistema y cómo se llaman. Las lecturas de Vault están en la vista Secretos." {
            include *
            exclude "* -> vault"
            autoLayout lr
        }

        container qys "Secretos" "Cada componente lee de Vault solo sus propias rutas." {
            include "->vault"
            autoLayout lr
        }

        dynamic qys "Compra" "Recorrido crítico RC1: compra, pago y boleta (prueba P01)." {
            cliente -> frontend "Agrega productos al carrito y aprieta Pagar"
            frontend -> gateway "POST /api/orders con Idempotency-Key"
            gateway -> auth "Introspección del token"
            gateway -> orders "Crea el pedido"
            orders -> clients "Lee la dirección de despacho"
            orders -> inventory "Reserva el stock"
            frontend -> gateway "POST /api/payments"
            gateway -> payments "Crea el pago"
            cliente -> pasarela "Aprueba el pago"
            pasarela -> gateway "Aviso firmado del pago"
            gateway -> payments "Entrega el aviso"
            payments -> orders "Marca el pedido como pagado y emite la boleta"
            orders -> rabbitmq "Publica el evento de pedido pagado"
            notifications -> rabbitmq "Recibe el evento"
            notifications -> correo "Envía la boleta por correo"
            autoLayout lr
        }

        styles {
            element "Person" {
                shape Person
                background #8a5a2b
                color #ffffff
            }
            element "Software System" {
                background #c98b2e
                color #ffffff
            }
            element "Container" {
                background #e0b25a
                color #2b1d0e
            }
            element "Externo" {
                background #9e9e9e
                color #ffffff
            }
            element "Web" {
                shape WebBrowser
            }
            element "BaseDeDatos" {
                shape Cylinder
            }
            element "Cola" {
                shape Pipe
            }
            element "Secretos" {
                shape Hexagon
            }
        }
    }

}
