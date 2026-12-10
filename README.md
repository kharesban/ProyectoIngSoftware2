# Rewind of Us

Juego personal de misterio protagonizado por Alisson y su grupo de amigos. En **La novena voz**, el grupo prepara una emisión para una sola persona. Durante el estreno desaparece una intervención. Alisson investiga, cruza pistas y rebate testimonios en un juicio de clase. El caso tiene dos rutas de investigación y tres finales. El modo **Recuerdos** conserva el cuestionario personal y sus evidencias.

## Ejecutar en otro computador

Instala Node.js 22.12 o posterior con npm. Abre una terminal en la carpeta que contiene `package.json`.

```sh
npm ci
npm run dev
```

Abre la dirección local que indique Vite. Pulsa **PRESS START**. Para la copia del repositorio, el usuario es `demo` y la clave es `rewind`. Para recuperar el acceso personalizado, copia el archivo `.env.local` del respaldo personal al mismo nivel que `package.json` antes de iniciar Vite. Si modificas el archivo, reinicia el servidor. El acceso forma parte de la experiencia del regalo y se ejecuta en el navegador.

## Compilar y probar la entrega

```sh
npm run build
npm run preview
```

La compilación se guarda en `dist/`. Para jugar localmente no hace falta una base de datos. La instalación de dependencias y los contenidos externos de redes sociales, YouTube y fuentes requieren conexión. Las fotos y el arte incluidos se sirven desde el proyecto.

## Contenido

| Ubicación | Contenido |
|---|---|
| `src/Caso/` | Caso jugable, diálogos, balas de verdad, decisiones, rutas y finales |
| `src/Caso/tripulantes/` | Nueve personajes jugables ilustrados en PNG transparente |
| `src/Caso/arte/` | Cuatro escenarios y nueve retratos anime alternativos |
| `src/assets/` | Animaciones originales del inicio y del juicio |
| `src/Data/questData.js` y `public/evidence/` | Cuestionario original, enlaces y las nueve fotos disponibles |
| `docs/` | Guion completo con spoilers e inventario de fotos pendientes |
| `diseno/` | Láminas originales de tripulantes, retratos anime y escenarios |

El login está en `/login`, el caso principal en `/dashboard` y el juego de recuerdos en `/recuerdos`. Desde el caso hay un enlace al expediente original al pie de la página. Si recuperas una imagen pendiente, guárdala en `public/evidence/` con el nombre indicado en el inventario.

## Subir el código a GitHub

Este proyecto contiene fotos personales, diálogos del regalo y enlaces. Crea un repositorio **privado y vacío** en tu cuenta. Descomprime el ZIP. En la carpeta que contiene este README y `package.json`, ejecuta lo siguiente, sustituyendo la dirección del remoto por la de tu repositorio nuevo.

```sh
git init -b main
git add .
git status --short
git commit -m "Respaldo completo de Rewind of Us"
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

Si usas GitHub Desktop, crea un repositorio local en esa misma carpeta y selecciona **Publish repository** con la opción privada activada. Para un repositorio existente con historial, clónalo primero, copia el contenido del ZIP en el clon y registra los cambios allí.

## Antes de formatear

Abre el repositorio en GitHub y comprueba que aparezcan el último commit, `package-lock.json`, `src/Caso/`, `docs/` y `public/evidence/`. Clona el repositorio en otra carpeta y prueba el login y el caso. Guarda además fuera del PC el ZIP de respaldo personal con `.env.local` y el ZIP original del proyecto con su historial Git. Revisa la lista de fotografías pendientes antes de borrar el disco.
