<!-- SPDX-FileCopyrightText: Olympus Association -->
<!-- SPDX-License-Identifier: Unlicense -->

# Read the tool-agnostic file

@AGENTS.md

<!-- delivery-workflow:docs-precedencia -->
## Precedencia de documentación

Toda dependencia indexada en el RAG local se consulta en `docs-rag`, el MCP de este proyecto. `context7` respalda lo que el índice no cubra.

Para una pregunta sobre la documentación del propio proyecto, primero `query_docs` con el paquete `project:<nombre del repositorio>` y después se lee del fichero `source` el rango de `lines` que devuelve.

Quien consulte `context7` con `docs-rag` activo dice en su respuesta qué paquete consultó y por qué: no está indexado, la versión indexada es distinta a la del proyecto o no tiene documentación descargable. Si el motivo es que el índice está desactualizado, recomienda lanzar `/setup-docs-rag`, cuyo `apply` solo indexa lo que cambió.
<!-- /delivery-workflow:docs-precedencia -->
