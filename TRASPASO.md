# TRASPASO — Essenza (sitioSanti) a otra PC

Escrito para un Claude que arranca de cero en otra máquina. Todo lo que dice "verificado" se comprobó en la PC original el 2026-12-31; lo que dice "NO verificado" no se pudo probar y hay que confirmarlo.

Dueño y desarrollador: Valentino. Se le habla en **español**.

---

## 1. Qué es el proyecto y en qué quedó

**Essenza**: tienda de perfumes de Santa Fe, Argentina. Sitio estático: https://essenzasantafe.com/ (Instagram @bbyessenza). No hay checkout online: el carrito arma un mensaje y abre WhatsApp.

- HTML estático + JS vanilla + Bootstrap 5.3.3 y Bootstrap Icons 1.11.3 por CDN + Google Fonts (Oswald 700). Sin bundler, sin framework, sin `package.json`.
- Publicación: según Valentino, el dominio está en Hostinger conectado a este repo, y **todo lo que llega a `main` se publica**. (NO verificado desde aquí: no tengo acceso a Hostinger.)
- Repo: `https://github.com/ValentinoGr/Negocio-de-Perfumes.git`, rama `main`.

### Estado de git (verificado)
- Rama única: `main`, 102 commits, último `e0ee925` del 2026-12-03 ("Diseñador y Victoria Secret: precios actualizados con la lista mayorista").
- `main` == `origin/main` (hice `git fetch`: 0 commits de diferencia). Remoto solo tiene `main`. Sin stash.
- Las ramas de prueba de antes (`prueba-impeccable`, `prueba-animaciones`, `actualizar-catalogo-arabes`, etc.) ya no existen ni local ni remotamente: su contenido está en `main`.

### Estructura
```
index.html, 404.html, manifest.json, sitemap.xml, robots.txt
PRODUCT.md, DESIGN.md        contexto de diseño ("La vitrina de mármol")
pages/   arabes, disenador, decants, cremas-y-body-splash, informacion, nosotros (.html)
assets/css/styles.css        FUENTE DE VERDAD del CSS
assets/js/                   products*.js (catálogos), search, cart, favorites, modal, newsletter, motion, intro…
assets/img/                  fotos de producto (WebP) y de marca
scss/                        DESACTUALIZADO — no tocar
.impeccable/                 config.json y design.json del plugin Impeccable
.vscode/settings.json        (tracked) config de Live Sass + formateadores
```
Cada página repite navbar, drawers, footer, popup y scripts (no hay includes): un cambio de UI común se hace en todos los HTML.

### Catálogos (contados hoy)
| Archivo | Productos | Sin `imagen` | `stockInmediato` |
| --- | --- | --- | --- |
| `assets/js/products.js` (árabes) | 481 | 87 | 111 |
| `assets/js/products-disenador.js` | 114 | 17 | 6 |
| `assets/js/products-cremas.js` (Victoria Secret) | 15 | 15 | 4 |
| `assets/js/products-decants.js` | 94 | 0 | — |

Formato: `{ nombre: "ASAD EDP 100 ML", precio: "$74,400" | null, imagen?: "x.webp", sinStock?: true, stockInmediato?: true }`.
`precio: null` → "Consultar precio". `sinStock` → "Sin stock". Sin `imagen` → ícono de bolsa. Los nombres van en mayúsculas, sin la marca; deben ser únicos dentro de cada marca (carrito/favoritos usan nombre+marca+precio).

### Lo último que se hizo (diciembre 2026)
Actualización semanal de precios con las listas del mayorista (árabes, diseñador, Victoria Secret), ya commiteada y pusheada. **Regla de cálculo del cliente**:
- precio = USD × 1600 × 1,7 (= USD × 2720), redondeado a la centena más cercana.
- Si el precio nuevo es menor que el actual del sitio, **se deja el actual** (en la práctica: el máximo).
- "En falta" → `sinStock: true`. Precio en blanco en la lista → no se toca ese producto. "Consultar" al lado de un precio → igual se aplica.
- Productos que no existen en el sitio → se agregan sin imagen. **Decants no se tocan.** Testers/probadores no se agregan.
- EDT/EDP ambiguo → se deja sin especificar en el nombre.
- Después de cambiar un catálogo hay que subir `?v=N` del `<script>` correspondiente en todos los HTML que lo cargan (hoy: products.js v=6, products-disenador.js v=5, products-cremas.js v=3, styles.css v=36).

Los scripts que usé para esto (`precios_gen.py`, `aplicar_precios.py`, etc.) estaban en una carpeta temporal de la sesión y **no están en el repo**: si hace falta repetir la actualización, hay que reescribirlos (match por tokens del nombre dentro de la marca, override manual para casos ambiguos, imprimir un informe antes de aplicar).

### Qué falta (pendientes conocidos, nada urgente)
- **Fotos**: 119 productos sin imagen (87 + 17 + 15). Las pasa Valentino; hay que convertirlas a WebP (lado mayor ≤ 1000 px, calidad ~82, con Pillow) y referenciarlas con `.webp`.
- **Khamrah Waha** aparece dos veces con el mismo nombre ($158,700 y $124,000): falta saber los tamaños para diferenciarlos.
- Saltos de precio raros que Valentino no confirmó: Riifs Freeze (+43 %), Badee al Oud Sublime (+38 %), His Confession (+25 %), Qaed al Fursan (+20 %), One Million Men (+17 %).
- Sabah Ward: la lista traía dos precios (30 y 25 USD); quedó el de 30. Valentino no sabe cuál es el correcto.
- Fakhar Silver quedó `sinStock` por criterio mío: confirmar.
- Productos agregados "por criterio" que podrían duplicar otros: Qimah Fem, Maahir Honor, Kit x4 CDN Woman, Odyssey Mandarin Sky Vintage, Vulcan Black, Rome Extradose Men, Jorge di Profumo 30, Opulence Leather 30, Fátima Rosa.
- **Riesgo conocido**: hay una API key de Brevo en claro en `assets/js/newsletter.js` (1 ocurrencia de `xkeysib-`, verificado). Valentino decidió dejarla así. No la cambies sin avisarle.
- `robots.txt` no declara el sitemap. Quedan PNG originales pesados en `assets/img/` sin referenciar.

---

## 2. Reglas de trabajo de Valentino (no están en el repo; salen de la memoria de Claude de la otra PC)

- **Commitear solo cuando él lo pide** ("commitea"). **Nunca push ni merge a `main` sin su OK explícito**: `main` publica el sitio.
- **Nunca incluir en commits**: `.claude/settings.local.json`, `dev/`, `plans/`.
- No cambiar de rama ni crear ramas sin avisarle.
- Mensajes de commit descriptivos: título en palabras simples de lo que cambia para quien usa el sitio + cuerpo con lista corta de qué se tocó y por qué. Terminar con la línea de coautoría que indique tu entorno.
- **CRLF**: `core.autocrlf=true` (verificado; viene de `C:/Program Files/Git/etc/gitconfig`, o sea de la instalación de Git for Windows). El repo guarda LF y el árbol de trabajo queda en CRLF: al editar con scripts, conservá CRLF. Para ediciones masivas funcionó: leer bytes, normalizar CRLF→LF, reemplazar con `assert count == 1`, volver a CRLF.
- **No editar `scss/` ni recompilar.** `styles.css` tiene mucho CSS que el SCSS no tiene; si Live Sass recompila, se pisa y se pierden favoritos, modal, buscador, newsletter, etc. Los cambios de CSS van directo a `assets/css/styles.css`, usando las variables `:root` (`--oro`, `--grafito`…) en vez de hex a mano, y subiendo `?v=` en todas las páginas.
- Todo `:hover` nuevo va dentro de `@media (hover: hover) and (pointer: fine)`. Nada de animaciones infinitas por tarjeta en el catálogo. Respetar `prefers-reduced-motion`.
- Imágenes de producto: WebP, nombres con espacios son normales, se referencian por nombre exacto.
- Diseño: ver `DESIGN.md` y `PRODUCT.md` (oro viejo `#c9a06a` como único acento, Oswald 700 en mayúsculas, "plano en reposo, se eleva al interactuar").

---

## 3. Programas y versiones (verificado en la PC original, Windows 11 Pro)

| Programa | Versión | Para qué |
| --- | --- | --- |
| Git | 2.53.0.windows.2 | clonar, commitear |
| Python | 3.14.5 | servidor local + scripts (cualquier Python 3 reciente debería servir; NO probé otras versiones) |
| Pillow (pip) | 12.2.0 | convertir fotos a WebP |
| VS Code | 1.151.1 | editor |
| Claude Code (CLI) | 2.1.220 | |
| Node | v24.14.1 (npm 11.11.1) | **no es necesario para el sitio**; solo se usó `npx playwright` para pruebas en sesiones anteriores |

No están instalados aquí: `gh` (GitHub CLI), `cwebp`, ImageMagick. La conversión a WebP se hace con Pillow.

### Instalar y correr
```powershell
git clone https://github.com/ValentinoGr/Negocio-de-Perfumes.git sitioSanti
cd sitioSanti
git config core.autocrlf true        # ya viene así con Git for Windows; verificalo con: git config core.autocrlf
python -m pip install pillow          # solo si vas a procesar imágenes
python -m http.server 8765            # abrir http://localhost:8765/index.html
```
- No hay build. El sitio se sirve tal cual. `http://localhost:8765/index.html?intro` fuerza la animación de entrada (normalmente es una vez por sesión).
- Para probar desde un celular en la misma red: `python -m http.server 8765 --bind 0.0.0.0` y abrir la IP de la PC. **Apagarlo al terminar** y no cerrar servidores que no iniciaste.
- Conversión de una foto: `Image.open(p).convert("RGB")`, `thumbnail((1000, 1000))`, `save("x.webp", "WEBP", quality=82)`.
- Para empujar a GitHub la otra PC necesita autenticarse (Git Credential Manager con HTTPS; el remoto es HTTPS). NO verificado cómo está configurado aquí.

---

## 4. VS Code

### Extensiones instaladas en la PC original (`code --list-extensions --show-versions`)
Relevantes para este proyecto:
```powershell
code --install-extension anthropic.claude-code            # 2.1.358
code --install-extension ritwickdey.liveserver            # 5.7.10  (Live Server)
code --install-extension negokaz.live-server-preview      # 0.1.4
code --install-extension usernamehw.errorlens             # 3.30.0
code --install-extension oderwat.indent-rainbow           # 8.4.0
code --install-extension vscode-icons-team.vscode-icons   # 13.0.0
code --install-extension esbenp.prettier-vscode           # 12.4.0
code --install-extension ms-python.python                 # 2026.14.0
code --install-extension ms-python.black-formatter        # 2026.8.0
code --install-extension ms-python.vscode-pylance         # 2026.4.1
code --install-extension max-ss.cyberpunk                 # 1.2.14  (tema, es preferencia visual)
```
**⚠ `glenn2223.live-sass` (6.1.5) — NO la instales o no la actives.** Es la que recompila `scss/` → `assets/css/styles.css` y borra CSS que solo existe en `styles.css`. Ya pasó una vez (2026-10-07: se recompiló sola y hubo que `git restore`). Si la instalás, antes de tocar CSS corré `git status` y verificá que `styles.css` no aparezca modificado. La config de Live Sass viaja en `.vscode/settings.json` del repo (no excluye `scss/`).

Instaladas pero sin relación verificada con este sitio (Java, Gradle, Maven, depurador, visor de PDF, visor SQLite): `redhat.java`, `vscjava.vscode-java-pack` (+ debug, dependency, test, maven, gradle), `ms-python.debugpy`, `ms-python.vscode-python-envs`, `tomoki1207.pdf`, `qwtel.sqlite-viewer`. No las necesitás para Essenza.

### Ajustes
- **Del repo** (`.vscode/settings.json`, viaja con git): formateo al guardar activo; HTML/CSS/JS con los formateadores integrados de VS Code; Live Sass con salida `expanded` a `/assets/css`.
- **De usuario** (`%APPDATA%\Code\User\settings.json`, NO viaja): tema Cyberpunk, iconos vscode-icons, `editor.formatOnSave: true` y **`editor.defaultFormatter: ms-python.black-formatter`** (Black como formateador por defecto global; el repo lo pisa para HTML/CSS/JS), `claudeCode.preferredLocation: "panel"`, Copilot desactivado. No hay `keybindings.json`.
- Los HTML tienen indentación mixta (2 y 4 espacios): formatear al guardar puede generar diffs grandes; revisar `git diff` antes de commitear.

---

## 5. Claude Code: plugins, skills y ajustes

### Plugin (verificado con `claude plugin list`)
- `impeccable@impeccable` **4.5.0**, scope user, habilitado. Marketplace: GitHub `pbakaus/impeccable`.
```powershell
claude plugin marketplace add pbakaus/impeccable
claude plugin install impeccable@impeccable
```
(Sintaxis comprobada contra `claude plugin --help`, pero NO la ejecuté en una máquina limpia.) El repo trae `.impeccable/config.json` y `.impeccable/design.json`; `hook.cache.json` se regenera solo.

### Skills personales (`~/.claude/skills/`, 14 con `SKILL.md`)
`animate`, `animate-expo`, `animation-vocabulary`, `apple-design`, `ask-sonner`, `break-ui`, `emil-design-eng`, `find-animation-opportunities`, `improve-animations`, `mobile-native`, `pick-ui-library`, `prototype`, `review-animations`, `write-swift`.
Van empaquetadas en `Desktop\claude-skills-personales.zip` (sin `synced` ni `.trash`; 22 archivos; integridad del zip verificada, **la restauración en otra PC NO la probé**). Para restaurar: descomprimir de modo que cada carpeta quede en `%USERPROFILE%\.claude\skills\<nombre>\SKILL.md`.
Se usaron en este proyecto sobre todo `animate`, `improve-animations`, `find-animation-opportunities`, `mobile-native`, `break-ui` y el plugin Impeccable.

### Ajustes (`~/.claude/settings.json`, NO viaja)
```json
{ "model": "sonnet",
  "enabledPlugins": { "impeccable@impeccable": true },
  "extraKnownMarketplaces": { "impeccable": { "source": { "source": "github", "repo": "pbakaus/impeccable" } } },
  "effortLevel": "medium",
  "modelSettings": { "claude-sonnet-5-5": { "effortLevel": "high" } },
  "theme": "dark" }
```
(más dos flags de notificaciones). No hay `CLAUDE.md` global ni del proyecto (verificado): **las reglas de la sección 2 solo están en este documento y en la memoria local**.

### Cosas de cuenta
Los conectores de claude.ai (por ejemplo Gmail) dependen de iniciar sesión con la misma cuenta; no viajan con archivos.

---

## 6. Qué NO está en el repo (y no viaja con `git clone`)

| Cosa | Dónde está (PC original) | Nota |
| --- | --- | --- |
| `dev/break-ui/` (2 archivos) | repo, **sin trackear** | fixture de pruebas con datos extremos. No va a `main` (se publicaría). |
| `plans/` (5 archivos: planes 001–002 y sus scripts de verificación) | repo, **sin trackear** | no va a `main`. Los scripts `verify-*.js` están desactualizados (asumen 3 tarjetas en una fila; ahora la grilla es 2×2). |
| `.claude/settings.local.json` | repo, **tracked** y con cambios locales (+22 líneas de permisos) | los cambios no viajan. La versión de `HEAD` sí viaja pero tiene permisos con rutas viejas (`c:\Users\User\sitioSanti`). Nunca commitearlo. |
| `.impeccable/hook.cache.json` y similares | ignorados vía `.git/info/exclude` | se regeneran. No hay `.gitignore`. |
| Memoria de Claude (8 archivos, ~36 KB) | `~\.claude\projects\c--Users-User-Proyectos-web-sitioSanti\memory\` | el nombre de la carpeta depende de la ruta del proyecto; en otra PC o ruta será otro. Este documento resume lo importante. |
| Historial de chats | `~\.claude\projects\...\*.jsonl` | no necesario. |
| Scripts de precios y pruebas Playwright | carpeta temporal de sesiones anteriores | probablemente ya no existen. |
| `C:\Users\User\Proyectos\python\` (`procesar_imagenes.py`, `fondo.png`, `input/`, `output*/`) | fuera del repo | pone fotos de producto sobre un fondo de estudio usando la API de Gemini. **Necesita un archivo `.env` con `GEMINI_API_KEY`** (la clave no se copia aquí; se genera en https://aistudio.google.com/apikey) y los paquetes `python-dotenv`, `google-genai`, `Pillow` (y `rembg` solo con `--rembg`). No verifiqué si este script es de Essenza: el prompt habla de un logo "Wo!" en el fondo, que no es el de Essenza. |
| Hostinger / GitHub | cuentas web | acceso y deploy conectados a la cuenta de Valentino. |
| Brevo (newsletter) | clave dentro de `newsletter.js` (sí está en el repo) | ver riesgo en sección 1. |
| Dos zips viejos en el Escritorio | `claude-skills.zip` (mismas 14 carpetas, de hoy 05:16), `essenza-sitio.zip` (55 MB, 2026-06-13) | no los toqué. |

El `.git` local pesa 1,29 GiB en objetos sueltos (sin empaquetar). **No medí cuánto pesará un `git clone`**; el historial incluye PNG viejos de hasta 12 MB, así que puede tardar.

---

## 7. Qué NO pude probar

- Que el zip de skills funcione al restaurarlo en otra PC (solo comprobé su integridad).
- Los comandos de instalación de extensiones y plugin en una máquina limpia.
- El deploy de Hostinger y las credenciales de GitHub de la otra PC.
- Que Python distinto de 3.14.5 o Node distinto de 24 funcionen igual (no hacen falta para el sitio, pero no los probé).
- La relación entre `procesar_imagenes.py` y Essenza.
- Que `.claude/settings.local.json` de `HEAD` no choque con tus permisos en la otra PC.
