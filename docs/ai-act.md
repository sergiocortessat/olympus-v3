<!-- setup-compliance sha256=9b966bd620ee71c9f9813910f91d8fba77116dc122710f6f980d8d58837019aa -->
# Clasificación según el AI Act

Reglamento (UE) 2024/1689, CELEX 32024R1689. Fecha: 2026-12-18.

## Sistema evaluado

- **Descripción:** Olympus V3 (Bophades), protocolo DeFi modular de contratos Solidity sobre el framework Default (Kernel, módulos y políticas) con gobernanza on-chain. No se detectan dependencias de IA en el manifiesto ni ficheros de pesos de modelo.
- **Rol de la persona responsable:** No determinado. No hay sistema de IA identificado; el repositorio se atribuye a OlympusDAO (package.json) y a Olympus Association (README.md). Confirmar rol de proveedor o responsable del despliegue si se incorpora IA.

Fuente: package.json, README.md, SPEC.md, AGENTS.md y entrevista (2026-12-18)

> **Hueco:** confirmar formalmente el rol de proveedor o responsable del despliegue antes de incorporar cualquier componente de IA.

## Categoría propuesta

- **Categoría:** riesgo mínimo
- **Motivo:** no se identifica un sistema de IA (sin dependencias de IA ni modelos o pesos propios) y el proyecto no encaja en ninguna práctica prohibida ni en los supuestos de alto riesgo o transparencia; la persona lo confirmó en entrevista.
- **Artículos y anexos:** ausencia de coincidencia con los arts. 5, 6.1 y anexo I, 6.2 y anexo III, y 50.

Fuente: entrevista (2026-12-18)

## Recorrido de la clasificación

| Paso | Pregunta | Respuesta | Artículo |
| --- | --- | --- | --- |
| 1 | Prácticas prohibidas | No aplica: el proyecto no realiza las prácticas del art. 5.1 | art. 5 |
| 2 | Producto del anexo I | No aplica: no es producto ni componente de seguridad sujeto a evaluación de conformidad de tercero | art. 6.1, anexo I |
| 3 | Ámbito del anexo III | No aplica: no opera en los ámbitos del anexo III | art. 6.2, anexo III |
| 4 | Excepciones | No aplica: el paso 3 no dio alto riesgo | art. 6.3 y 6.4 |
| 5 | Transparencia | No aplica: no interactúa con personas, no genera contenido sintético ni reconoce emociones o datos biométricos | art. 50 |

Fuente: entrevista (2026-12-18) y package.json

## Obligaciones asociadas

Para la categoría de riesgo mínimo no constan obligaciones específicas del Reglamento aparte de la alfabetización en IA y los códigos de conducta voluntarios, para que la persona responsable los revise si finalmente se incorpora IA.

Fuente: Reglamento (UE) 2024/1689, arts. 4 y 95

## Siguiente revisión

Volver a clasificar si se incorpora cualquier modelo de IA (propio o de terceros), dependencias de IA en los manifiestos, ficheros de pesos, o si cambia la finalidad o el uso frente a personas.

Fuente: entrevista (2026-12-18)

Documento orientativo: no certifica cumplimiento ni es asesoramiento jurídico.
