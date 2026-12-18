# Mapa de capas

Estas rutas son la única referencia válida para ubicar archivos.

Este fichero recoge decisiones estables y transversales del proyecto. Los detalles de una tarea concreta (nombres de operaciones, ficheros que toca, pasos de implementación) no forman parte de él.

## Mapa de capas

El repositorio tiene dos partes: el protocolo Solidity (`src/`) y las utilidades del repositorio (`shell/`). Cada parte tiene su propia tabla y su propia verificación de fronteras.

### Protocolo Solidity (`src/`)

| Rol | Ruta o glob | Notas |
| --- | --- | --- |
| Presentación | `src/periphery/**` | Contratos periféricos de interacción con usuarios e integraciones externas. |
| Aplicación | No tiene carpeta propia | El framework Default fusiona aplicación y dominio en `src/policies/` (ver «Excepciones y decisiones»). |
| Dominio | `src/policies/**` | Políticas del framework Default: reglas de negocio del protocolo y orquestación de módulos. |
| Infraestructura | `src/modules/**` | Módulos del framework Default: estado compartido y persistencia del protocolo. |
| Shared | `src/libraries/**`, `src/interfaces/**`, `src/bases/**`, `src/external/**` | Librerías puras, interfaces, contratos base y dependencias externas. |
| Platform | `src/Kernel.sol` | Kernel del framework Default: instalación de módulos y activación de políticas. |
| Raíz de composición | `src/scripts/**`, `src/proposals/**`, `broadcast/**` | Scripts de despliegue y configuración y propuestas on-chain; sin reglas de negocio. |
| Pruebas | `src/test/**` | Tests Foundry, mocks y utilidades de prueba. |

### Utilidades del repositorio (`shell/`)

| Rol | Ruta o glob | Notas |
| --- | --- | --- |
| Presentación | `shell/*.js`, `shell/**/*.sh` | Puntos de entrada de línea de órdenes. `shell/metrics.js` genera el informe HTML de métricas. |
| Aplicación | No tiene carpeta propia | Cada script es autónomo (variante ligera); no hay capa de servicios separada. |
| Dominio | No tiene | Sin reglas de negocio propias; orquesta herramientas externas y ficheros. |
| Infraestructura | No tiene carpeta propia | Los scripts de `shell/` llaman directamente a `scc`, `forge` y al sistema de ficheros (ver «Excepciones y decisiones»). |
| Shared | `shell/lib/**` | Funciones comunes de los scripts de shell para Forge y utilidades del repositorio. |
| Platform | No aplica | |
| Raíz de composición | `package.json`, `mise.toml`, `.github/workflows/**` | Configuración de comandos, herramientas y CI. |
| Pruebas | `shell/*.test.js`, `tests/**` | Tests con `node:test` colocados junto al script o en `tests/`. |

## Módulos

- Cómo se reconoce un módulo: cada módulo del framework Default vive en `src/modules/<KEYCODE>/` y cada dominio de política en `src/policies/<dominio>/`; el código se identifica por su contrato o keycode.
- API pública: las interfaces de `src/interfaces/` y las interfaces propias de cada módulo o política; se importan por su ruta versionada.

## Framework

| Ruta impuesta | Rol | Restricción |
| --- | --- | --- |
| `src/Kernel.sol`, `src/bases/**`, `src/modules/**`, `src/policies/**` | Platform / framework Default | El Kernel, `Module` y `Policy` imponen la estructura; los módulos exponen `KEYCODE()` y `VERSION()` y las políticas piden permisos con `requestPermissions()`. |
| `src/scripts/**`, `src/proposals/**`, `broadcast/**` | Raíz de composición | Scripts Foundry de despliegue, configuración y propuestas; no contienen reglas de negocio. |
| `src/test/**` | Pruebas | Tests Foundry y utilidades de prueba; no se importan desde código de producción. |
| `documentation/**`, `docs/**` | Documentación | Markdown; no es código. |

## Intensidad y organización

- Intensidad:
  - `protocolo` (`src/`): completa
  - `utilidades` (`shell/`): ligera
- Organización: por capa y, en el protocolo, por módulo del framework Default (`src/modules/<KEYCODE>/`, `src/policies/<dominio>/`); las utilidades van en ficheros sueltos en `shell/`.
- Nombres de archivo: contratos e interfaces en `UpperCamelCase` con extensión `.sol` (sufijo `.vN.sol` cuando existe versionado); librerías en `UpperCamelCase.sol`; tests Foundry `<Nombre>.t.sol` en `src/test/`; scripts JavaScript en minúsculas con `.js` y su test `<nombre>.test.js`; scripts shell en `camelCase.sh` o `snake_case.sh` según lo existente.
- Unidades por archivo: un contrato por archivo con su interfaz en archivo separado (excepción: `src/Kernel.sol` agrupa el Kernel y sus contratos base, con supresión de `forge-lint`); un punto de entrada por archivo en `shell/`.

## Estilo de los casos de uso

Funciones dentro del contrato o del script según la variante. El protocolo no usa clases de caso de uso: el framework Default separa módulos y políticas. No hay fábricas de casos de uso.

## Vocabulario de operaciones

Casos de uso, métodos, rutas y clientes de API se nombran con verbos del negocio, sin nombres genéricos de CRUD ni verbos del protocolo cuando el negocio tiene un término propio (R-EST-09). El término de cada operación se toma de las que ya existen en el código; uno nuevo se fija en el plan de su tarea, no aquí (R-EST-10).

- Verbo de lectura: `find`

## Errores de dominio

- Cómo se entregan (excepciones o valores de error): en Solidity, errores personalizados declarados en la interfaz padre o en el contrato, sin `require`; en `shell/`, `Error` lanzado y capturado en el punto de entrada, que imprime el mensaje por `stderr` y sale con código 1.
- Dónde vive el catálogo: en Solidity, en la interfaz o el contrato que define cada módulo o política y en `src/libraries/Errors.sol` para los errores compartidos; en `shell/`, los mensajes de error viven en el propio script.
- `kind` además de VALIDATION, NOT_FOUND y CONFLICT: no aplica; el lenguaje no usa esos tipos.
- Qué se hace fuera del dominio (protocolo, logs, trazabilidad): en Solidity se revierte con el error personalizado; en `shell/`, el punto de entrada imprime el mensaje y fija el código de salida 1.

## Verificación de fronteras

### Protocolo Solidity (`src/`)

- Herramienta: Por decidir (no hay herramienta de análisis de dependencias de importaciones en el stack Foundry/Solidity del proyecto)
- Comando: Por decidir

### Utilidades del repositorio (`shell/`)

- Herramienta: Por decidir (los scripts de `shell/` no importan entre capas; se revisan con la checklist)
- Comando: Por decidir

Sin herramienta automática: las fronteras se revisan a mano con la checklist (R-AGT-06); no se comprueban automáticamente.

## Excepciones y decisiones

| Fecha | Regla | Decisión | Motivo |
| --- | --- | --- | --- |
| 2026-12-18 | R-GEN-01, R-PRE-02, R-APL-01 | Las políticas de `src/policies/` cumplen aplicación y dominio; no hay carpetas separadas para cada capa. | El framework Default impone contratos Policy que contienen reglas de negocio y orquestan módulos. |
| 2026-12-18 | R-PRE-04, R-FLU-01 | `src/periphery/` puede llamar a políticas y módulos del protocolo. | Contratos periféricos de interacción del framework. |
| 2026-12-18 | R-EST-08 | `src/Kernel.sol` contiene el Kernel y sus contratos base en un mismo archivo. | Requisito de despliegue del framework, marcado con supresión de `forge-lint`. |
| 2026-12-18 | Variante ligera | `shell/` usa variante ligera y sus scripts acceden directamente a ficheros y herramientas externas. | Son scripts CLI autónomos sin capas internas. |
