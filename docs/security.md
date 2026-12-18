<!-- setup-compliance sha256=8ae6e189ec7c46345713d1265b80248a7587bffa6c0554d9888c8e79c47d9c8b -->
# Threat model

Fecha: 2026-12-18.

## Activos

| Activo | Dónde está | Por qué importa |
| --- | --- | --- |
| Código de contratos del protocolo | src/ | Define la lógica de gobernanza, tesorería y productos DeFi |
| Roles y permisos privilegiados | Kernel, módulos y políticas (ROLES.md, SPEC.md) | Controlan upgrades, parámetros, pausas y retiradas |
| Cuentas multisig de gobernanza (Executor, Guardian, Policy, Emergency) | README.md (direcciones públicas de testnet) y repos olymsig | Ejecutan acciones de gobernanza y emergencia |
| Activos de tesorería | Módulo TRSRY | Fondos custodiados por el protocolo |
| Credenciales RPC/API y de despliegue | `.env` (ignorado en git); plantilla en `.env.example` | Acceso a nodos, verificación y despliegues |
| Pipeline de pruebas y CI | package.json, .github/ | Previene regresiones y cambios no validados |

Fuente: ROLES.md, SPEC.md, README.md, .env.example y .gitignore

> **Hueco:** inventario completo de activos, dependencias críticas y direcciones de producción.

## Actores

| Actor | Acceso | Motivación |
| --- | --- | --- |
| Multisigs de gobernanza (Executor, Guardian, Policy, Emergency) | Roles privilegiados del Kernel y módulos | Administrar y proteger el protocolo |
| Mantenedores y desarrolladores | Repositorio, scripts de despliegue y CI | Desarrollar, desplegar y auditar |
| Usuarios de DeFi | Funciones públicas de los contratos | Usar los servicios del protocolo |
| Integraciones externas (oráculos, puentes, tokens) | Llamadas y datos externos | Operar integraciones |
| Atacantes | Acceso público a la cadena y endpoints | Robo de fondos, manipulación o denegación de servicio |

Fuente: README.md, ROLES.md y entrevista (2026-12-18)

## Amenazas y mitigaciones

| Id | Amenaza | Activo | Mitigación |
| --- | --- | --- | --- |
| T-01 | Inyección de instrucciones | — | No aplica: sin componente de IA detectado en package.json; hueco si se incorpora IA |
| T-02 | Fuga de datos por las respuestas | — | No aplica: sin componente de IA detectado en package.json; hueco si se incorpora IA |
| T-03 | Envenenamiento de datos | — | No aplica: sin componente de IA detectado en package.json; hueco si se incorpora IA |
| T-04 | Acceso no autorizado o escalada de privilegios en contratos | Contratos y roles | Control de acceso por roles del Kernel, roles definidos y activados por gobernanza (SPEC.md, ROLES.md) |
| T-05 | Cambio malicioso o erróneo de configuración privilegiada | Roles y parámetros | Timelocks en PriceConfig v2 y en la configuración CCIP, con cancelación por rol emergency (ROLES.md) |
| T-06 | Manipulación de oráculos o feeds de precio | Oráculos y precios | Roles restringidos (oracle_manager, price_admin) y timelock de PriceConfig v2 (ROLES.md, documentation/oracle_factories.md) |
| T-07 | Compromiso o abuso del puente cross-chain | Puentes y suministro | Rate limits, timelock de configuración, y contención/desactivación por roles emergency y bridge_admin (ROLES.md) |
| T-08 | Fuga de credenciales RPC/API o de despliegue | Credenciales | `.env` excluido por `.gitignore` y plantilla sin secretos en `.env.example`; falta política de gestión y rotación de secretos |
| T-09 | Vulnerabilidad no detectada en contratos | Contratos y tesorería | Pruebas unitarias, invariantes, fork y propuestas (package.json), y auditorías en audit/ |

Fuente: package.json, ROLES.md, SPEC.md, .gitignore, .env.example, audit/ y entrevista (2026-12-18)

> **Hueco:** T-08 sin política documentada de gestión y rotación de secretos; confirmar cobertura de timelocks y auditorías para todos los cambios y despliegues.

## Riesgo residual

No consta una aceptación formal de riesgo residual ni un responsable que la valide.

Fuente: entrevista (2026-12-18)

> **Hueco:** riesgos residuales aceptados, responsable de aceptarlos y fecha de revisión.

Documento orientativo: no certifica cumplimiento ni es asesoramiento jurídico.
