<!-- setup-compliance sha256=53ac75c24e91a329584d15b6731ffce0c890a982183172615325db0c9d7875a6 -->
# System card

Fecha: 2026-12-18.

## Descripción del sistema

Olympus V3 (Bophades), protocolo DeFi modular de contratos Solidity sobre el framework Default: un Kernel de gobernanza y control de acceso, módulos con estado compartido (por ejemplo TRSRY, MINTR, PRICE, RANGE) y políticas de interacción. Se despliega en mainnet y testnets mediante scripts de Foundry y gobernanza on-chain con contratos de propuesta y multisig. No se identifican componentes de IA.

Fuente: README.md, SPEC.md y AGENTS.md

> **Hueco:** inventario cerrado de políticas y módulos desplegados y de sus dependencias externas (oráculos, puentes).

## Uso previsto y fuera de uso

- **Uso previsto:** servicios financieros DeFi del protocolo (gobernanza, tesorería, estabilidad de rango, préstamos, depósitos y puentes) ejecutados on-chain.
- **Usuarios:** usuarios finales de DeFi y poseedores de gobernanza que operan o administran el protocolo.
- **Fuera de uso:** asesoramiento financiero, uso fuera de los despliegues y auditorías previstos, y cualquier decisión automatizada sobre personas.

Fuente: entrevista (2026-12-18)

> **Hueco:** confirmar si existen usos prohibidos o restricciones de uso documentadas por el responsable.

## Modelos y datos

No se identifican modelos de IA (propios ni de terceros) ni ficheros de pesos o conjuntos de datos de entrenamiento: `package.json` solo lista dependencias de desarrollo y no hay señales de IA en los manifiestos. No proceden `model-card.md` ni `data-card.md`.

Fuente: package.json y entrevista (2026-12-18)

> **Hueco:** confirmar si se prevé incorporar modelos de terceros o datos de entrenamiento propios.

## Evaluación

La verificación se apoya en la suite de Foundry: pruebas unitarias, invariantes, fork y propuestas (`pnpm run test:unit`, `pnpm run test:invariant`, `pnpm run test:fork`, `pnpm run test:proposal`), lint y comprobación de tamaño de bytecode, además de auditorías registradas en `audit/`. No consta supervisión humana de un sistema de IA porque no hay sistema de IA.

Fuente: package.json, README.md y audit/

> **Hueco:** no se declara ni activa registro local de trazas; si se incorpora Phoenix local, documentar qué trazas guarda en `.phoenix/`, la retención de 30 días y sus límites conocidos (sin autenticación y acceso solo desde `127.0.0.1`; licencia Elastic 2.0; descarga de PyPI en la primera ejecución).

## Limitaciones y riesgos

Riesgos propios de contratos y protocolos DeFi: errores o vulnerabilidades en el código, dependencias externas (oráculos, puentes, tokens), cambios de gobernanza y exposición de fondos de tesorería. Ver [ai-act.md](ai-act.md), [dpia.md](dpia.md) y [security.md](security.md).

Fuente: README.md, ROLES.md, audit/ y entrevista (2026-12-18)

> **Hueco:** no consta un registro formal de riesgos residuales aceptados ni de sus responsables.

Documento orientativo: no certifica cumplimiento ni es asesoramiento jurídico.
