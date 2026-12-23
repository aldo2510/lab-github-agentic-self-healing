# Laboratorio: GitHub Agentic Workflows — Self-Healing CI

**Objetivo:** cuando falle CI en `main`, un agente basado en OpenAI Codex analiza la ejecución, intenta corregir un bug en código de aplicación, valida con pruebas unitarias y abre un Pull Request en borrador. No hace merge.

> Utiliza un repositorio de práctica. No uses credenciales ni código productivo.

## Arquitectura

1. `.github/workflows/ci.yml` ejecuta las pruebas Node.js.
2. `.github/workflows/self-heal.md` declara el agente de GitHub Agentic Workflows.
3. `gh aw compile self-heal` genera `.github/workflows/self-heal.lock.yml`.
4. Cuando el workflow `CI` finaliza con error en `main`, se dispara el agente.
5. Codex inspecciona logs y código, modifica únicamente `src/**` y ejecuta `npm test`.
6. Si demuestra que la solución pasa las pruebas, solicita crear un PR en borrador. Nunca hace merge.

## Requisitos

- GitHub CLI autenticado: https://cli.github.com/
- Extensión oficial `gh-aw`: https://github.github.com/gh-aw/installation/
- Node.js 20+
- API key de OpenAI con API access y facturación/cuota disponible. Copilot Pro/ChatGPT no sustituye una API key.
- Permiso de Actions para crear PRs, si la política de la cuenta lo permite.

Documentación oficial:
- https://github.github.com/gh-aw/
- https://github.github.com/gh-aw/engines/codex/
- https://github.github.com/gh-aw/reference/safe-outputs-pull-requests/

## 1. Configurar credenciales

En **Settings → Secrets and variables → Actions → New repository secret** crea:

- Name: `OPENAI_API_KEY`
- Secret: una API key dedicada para el laboratorio.

No la escribas en los archivos, logs ni prompts. No compartas tu token personal de GitHub ni una API key personal entre estudiantes. Preferible que cada alumno use credenciales propias o un proyecto dedicado con límites de gasto.

En **Settings → Actions → General → Workflow permissions**, habilita la creación de Pull Requests por Actions solo si la política lo permite.

## 2. Instalar y compilar gh-aw

Instala GitHub CLI y la extensión siguiendo la guía oficial vigente. Luego:

```bash
gh auth login
gh auth status
gh aw version
gh aw --help
gh aw compile self-heal
gh aw lint .github/workflows/self-heal.md
```

Revisa `.github/workflows/self-heal.lock.yml` generado; no lo edites a mano. La sintaxis de la CLI puede evolucionar, así que usa `gh aw lint --help` y la documentación de la versión instalada.

Sube al repositorio tanto `self-heal.md` como el lockfile generado. La compilación y lint deben realizarse antes de la práctica.

## 3. Ejecutar el laboratorio

1. Confirma que el workflow **CI** pase en la rama `main`.
2. Cambia deliberadamente `return a + b;` por `return a - b;` en `src/calculator.js`.
3. Haz commit y push a `main`.
4. CI debe fallar en la prueba `sum adds two numbers`.
5. Al terminar CI, el workflow agentic debe activarse; revisa sus logs.
6. Si identifica una corrección segura y las pruebas pasan, deberá proponer un PR en borrador.
7. Revisa el diff y la evidencia. No hagas merge automáticamente.

Prueba local:

```bash
npm ci
npm test
```

## Criterios de éxito

- [ ] CI falla por el bug introducido.
- [ ] El agente solo actúa ante un fallo de CI en `main`.
- [ ] El agente limita cambios a `src/**`.
- [ ] `npm test` pasa después de la reparación y el agente reporta el resultado observado.
- [ ] Abre un PR en borrador con causa raíz y validación.
- [ ] No modifica workflows, dependencias ni tests; no hace merge.

## Troubleshooting

- **No existe `gh aw`:** completa la instalación oficial y revisa `gh extension list`.
- **Error de OpenAI:** confirma que el secret está configurado, que la API key está activa y que hay cuota disponible. No imprimas el valor del secreto.
- **No se dispara el agente:** el workflow debe llamarse exactamente `CI`, estar en la rama por defecto y concluir con `failure`; verifica el filtro de ramas del evento `workflow_run`.
- **No puede abrir PR:** revisa permisos de Actions y políticas de la organización. No uses un PAT amplio para eludir controles.
- **El PR no dispara otro CI:** GitHub puede no iniciar workflows `pull_request` cuando el PR se crea usando el `GITHUB_TOKEN` predeterminado. Para este lab revisa checks manualmente o configura un mecanismo seguro deliberado; no uses un PAT amplio por comodidad.
- **El agente no toca archivos protegidos:** es una protección deliberada. El ejercicio debe resolver un bug en `src/**`.

## Limpieza

Cierra el PR de práctica, elimina el repositorio temporal si corresponde y revoca la API key de laboratorio.
