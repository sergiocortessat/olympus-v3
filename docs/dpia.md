<!-- setup-compliance sha256=05938b5d8eeca7dae019793fb2c9e333ccfb03e28cd2735af92a9e2c0e0779a5 -->
# Evaluación de impacto en la protección de datos (DPIA)

Reglamento (UE) 2016/679, art. 35. Fecha: 2026-12-18.

## Datos del proyecto

- **Rol en el tratamiento:** No declarado
- **Interesados:** No declarados
- **Categorías especiales:** No declaradas
- **Estado de la DPIA:** No declarado

Fuente: docs/CONSTITUTION.md (sin sección «Datos personales») y entrevista (2026-12-18)

> **Hueco:** `docs/CONSTITUTION.md` existe pero no incluye la sección «Datos personales» porque se confirmó que el proyecto no trata datos personales; si eso cambia, añadir rol, interesados, categorías especiales y estado de la DPIA.

## 1. Descripción del tratamiento y sus fines

No consta tratamiento de datos personales: el proyecto es un protocolo DeFi de contratos on-chain. No se identifican datos, interesados, finalidades ni plazos de conservación declarados.

Fuente: entrevista (2026-12-18), README.md y SPEC.md

> **Hueco:** qué datos personales se tratan (si alguno), de quién, para qué, con qué sistemas y durante cuánto tiempo.

## 2. Necesidad y proporcionalidad

No hay base jurídica, minimización, limitación de finalidad ni plazos de conservación declarados porque no consta tratamiento de datos personales.

Fuente: entrevista (2026-12-18)

> **Hueco:** base jurídica, minimización, limitación de la finalidad y plazos de conservación si existe tratamiento.

## 3. Riesgos para los derechos de los interesados

Los riesgos se listan como hipótesis condicionadas a que exista tratamiento; no hay evaluación de probabilidad ni gravedad.

| Riesgo | Probabilidad | Gravedad | Ítem y artículo |
| --- | --- | --- | --- |
| Tratamiento sin finalidad, minimización o conservación definidas | No evaluada | No evaluada | DP-01 · RGPD 5 |
| Tratamiento sin base jurídica identificada | No evaluada | No evaluada | DP-02 · RGPD 6 |
| Falta de información al interesado | No evaluada | No evaluada | DP-06 · RGPD 12, 13, 14; LOPDGDD 11 |
| Derechos del interesado no atendidos | No evaluada | No evaluada | DP-07 · RGPD 15, 16, 17, 18, 19, 20, 21 |
| Decisiones automatizadas o perfilado sin garantías | No evaluada | No evaluada | DP-08 · RGPD 22, 35 |
| Acceso o exposición indebida de datos | No evaluada | No evaluada | DP-11 · RGPD 32; LOPDGDD 5 |
| Ausencia de detección y notificación de brechas | No evaluada | No evaluada | DP-12 · RGPD 33, 34 |
| Necesidad de evaluación de impacto no valorada | No evaluada | No evaluada | DP-14 · RGPD 35 |

Fuente: data-protection-guideline/assets/checklist.md y entrevista (2026-12-18)

> **Hueco:** confirmar si existe tratamiento de datos personales y evaluar probabilidad y gravedad de cada riesgo.

## 4. Medidas previstas

| Riesgo | Medida | Estado |
| --- | --- | --- |
| Tratamiento sin finalidad, minimización o conservación definidas | Sin medida definida: no consta tratamiento | Sin definir |
| Tratamiento sin base jurídica identificada | Sin medida definida: no consta tratamiento | Sin definir |
| Falta de información al interesado | Sin medida definida: no consta tratamiento | Sin definir |
| Derechos del interesado no atendidos | Sin medida definida: no consta tratamiento | Sin definir |
| Decisiones automatizadas o perfilado sin garantías | Sin medida definida: no consta tratamiento | Sin definir |
| Acceso o exposición indebida de datos | Sin medida definida: no consta tratamiento | Sin definir |
| Ausencia de detección y notificación de brechas | Sin medida definida: no consta tratamiento | Sin definir |
| Necesidad de evaluación de impacto no valorada | Sin medida definida: no consta tratamiento | Sin definir |

Fuente: data-protection-guideline/assets/checklist.md y entrevista (2026-12-18)

> **Hueco:** medidas previstas para cada riesgo o confirmación de que no hay tratamiento de datos personales.

## Registro local de trazas

- **Monitoreo local de trazas:** No declarado ni activo
- **Dónde se guardan:** No aplica sin monitoreo declarado
- **Retención documentada:** No aplica sin monitoreo declarado
- **Ámbito y acceso:** No aplica sin monitoreo declarado

Fuente: entrevista (2026-12-18)

> **Hueco:** no hay señales de monitoreo local de trazas (Phoenix con `setup-phoenix`); si se activa, documentar qué trazas se guardan en `.phoenix/`, la retención de 30 días, el acceso solo desde `127.0.0.1` sin autenticación, la licencia Elastic 2.0 y la descarga de PyPI en la primera ejecución.

## Revisión

No hay responsable ni periodicidad de revisión definidos.

Fuente: entrevista (2026-12-18)

> **Hueco:** quién revisa la evaluación, cuándo, y qué cambio obliga a repetirla (por ejemplo, un tratamiento nuevo o un servicio externo con datos personales).

Documento orientativo: no certifica cumplimiento ni es asesoramiento jurídico.
