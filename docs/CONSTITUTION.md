# Constitución

## Objetivo

Mantener un protocolo DeFi modular on-chain sobre el framework Default para los usuarios y la gobernanza de Olympus, con contratos verificables, auditables y fáciles de razonar.

## Alcance

- **Entra:** el código de contratos en `src/` (Kernel, módulos, políticas, librerías e interfaces), las pruebas, los scripts de despliegue y las propuestas on-chain.
- **Queda fuera:** el frontend, los servicios off-chain y la operación de las multisig.

## Principios

- Usar errores personalizados definidos en la interfaz padre o en el contrato en vez de `require`.
- Definir cada contrato con su interfaz en un fichero separado, licenciada en MIT y documentada con NatSpec; usar `@inheritdoc` en las implementaciones.
- Prefijar con `_` las variables de estado internas.
- Importar dependencias con ruta versionada, agrupadas y ordenadas y sin imports globales.
- Documentar en código y tests las escalas decimales y el redondeo de cada cálculo.
- Escribir tests con aserciones descriptivas y revert data específico.
