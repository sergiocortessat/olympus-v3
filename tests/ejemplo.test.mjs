// setup-sonarqube sha256=e9aeb2a28b070b3aa5310c0ac92db907a4617a58957b572c1a14618a93c27c38
import { test } from "node:test";
import assert from "node:assert/strict";

test("la configuración de ejemplo trae el nombre esperado", () => {
  const configuracionEjemplo = Object.freeze({
    nombre: "ejemplo",
    activo: true,
    reintentos: 0,
  });
  assert.equal(configuracionEjemplo.nombre, "ejemplo");
});
