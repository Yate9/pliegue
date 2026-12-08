# Pliegue

Pliegue es una librería ficticia creada para el ejercicio de React y TypeScript de DWEC.

## Instalación y ejecución

1. Instala [Node.js](https://nodejs.org/) 22 o posterior. La instalación oficial incluye npm. Comprueba que estén disponibles con `node --version` y `npm --version`.
2. Clona el repositorio privado con una cuenta que tenga acceso o extrae una copia del proyecto. Abre una terminal en la carpeta que contiene `package.json`.
3. Ejecuta `npm ci` para instalar las dependencias del proyecto.
4. Ejecuta `npm run dev` y abre [http://127.0.0.1:3000](http://127.0.0.1:3000) en el navegador. Detén el servidor con Ctrl+C.

`npm run build` compila TypeScript y reúne los archivos de la aplicación en `dist/`. Si ya has compilado, puedes servir esa carpeta con `npm start`. Si cambias el código o los archivos del catálogo, detén el servidor y vuelve a ejecutar `npm run dev`.

El servidor escucha únicamente en el equipo local. Para cambiar el puerto, usa `$env:PORT = "3001"` en PowerShell o `export PORT=3001` en bash y luego ejecuta `npm run dev`. Abre la dirección que indica la terminal.

Se usa React para la interfaz, React DOM para montarla, TypeScript para compilar y CSS propio para el diseño. El servidor local usa módulos incorporados en Node.js. La aplicación sirve React y los recursos desde el propio proyecto.

## Descargar el proyecto desde GitHub

Accede con una cuenta autorizada al [repositorio privado](https://github.com/Yate9/pliegue). Para clonarlo, instala [Git](https://git-scm.com/downloads) y ejecuta estos comandos en la carpeta donde quieras guardar el proyecto.

```sh
git clone https://github.com/Yate9/pliegue.git
cd pliegue
npm ci
npm run dev
```

También puedes usar Code → Download ZIP en GitHub. Extrae el ZIP, abre una terminal en la carpeta extraída que contiene `package.json` y ejecuta `npm ci` y `npm run dev`.

## Funciones actuales

- Inicio con una presentación de la tienda y seis libros destacados.
- Catálogo con 12 libros, organizado en páginas de seis.
- Búsqueda por título o descripción al pulsar Buscar o Enter. La búsqueda ignora mayúsculas y tildes y muestra el número de resultados. Una búsqueda vacía vuelve a mostrar todos los libros.
- Búsqueda y página guardadas en la URL para conservarlas al recargar o usar Atrás y Adelante. Por ejemplo, `#/catalogo?q=la&pagina=2`.
- Fichas accesibles desde las tarjetas, con cubierta, título, autor, precio, descripción, género, formato, páginas e idioma.
- Carrito con cantidades, subtotales y total. El botón Añadir al carrito suma un ejemplar. Los controles del carrito permiten aumentar o disminuir la cantidad hasta un mínimo de uno.
- Eliminación de todos los ejemplares de un libro y vaciado de todo el carrito, con confirmación previa en ambos casos.

El carrito conserva su contenido al navegar dentro de la aplicación y se reinicia al recargar o cerrar la pestaña.

## Archivos del proyecto

- `src/` contiene los componentes de React, el modelo de libro y la carga del catálogo.
- `public/index.html` es el punto de entrada de la página.
- `public/styles.css` contiene los estilos y las adaptaciones para móvil y escritorio.
- `public/data/books.json` almacena los datos de los libros.
- `public/images/cubiertas.png` reúne las 12 ilustraciones de las cubiertas, generadas con ImageGen.
- `scripts/prepare.mjs` copia los recursos y React a `dist/` después de compilar.
- `scripts/serve.mjs` sirve `dist/` en el equipo local.
- `package-lock.json` fija las versiones instaladas por `npm ci`.

## Editar el catálogo y las cubiertas

Edita `public/data/books.json`, manteniendo su estructura de lista de objetos JSON. Cada libro tiene estos campos.

| Campo | Contenido |
| --- | --- |
| `id` | Identificador único usado en la URL de la ficha. Usa palabras en minúsculas separadas por guiones, como `la-costa-quieta`. |
| `title`, `author` | Título y autor. |
| `genre`, `description` | Género y descripción del libro. |
| `format`, `language` | Formato e idioma. |
| `pages` | Número entero positivo de páginas. |
| `priceCents` | Precio en céntimos de euro, como `1790` para 17,90 €. Debe ser un entero no negativo. |
| `image` | Ruta de la imagen relativa a la página, actualmente `./images/cubiertas.png`. |
| `coverIndex` | Número del recorte de la cubierta, entre `0` y `11`. |
| `featured` | `true` para mostrar el libro entre los destacados de Inicio o `false` para mostrarlo solo en el catálogo. |

Los campos de texto deben contener texto y los identificadores deben ser únicos. La aplicación valida los datos al cargar. Si el JSON está mal formado, faltan campos o hay valores incorrectos, muestra un aviso y permite reintentar la carga. Mantén entre cinco y diez libros con `featured` en `true` para cumplir el enunciado.

La imagen de cubiertas se distribuye en cuatro columnas y tres filas. `coverIndex` cuenta desde cero, de izquierda a derecha y de arriba abajo. Para cambiar las ilustraciones, sustituye `public/images/cubiertas.png` conservando esa distribución. Los títulos y autores se superponen desde React.

Después de editar datos, imágenes o código, detén el servidor con Ctrl+C y ejecuta de nuevo `npm run dev`. Abre la dirección indicada por la terminal y recarga el navegador.

## Resolver problemas de arranque

- Si la terminal indica que no reconoce `node` o `npm`, instala Node.js y abre una terminal nueva. Comprueba los dos comandos de versión del apartado de instalación.
- Si PowerShell bloquea `npm.ps1`, usa `npm.cmd ci` y `npm.cmd run dev`.
- Si aparece `EADDRINUSE`, el puerto está ocupado. Detén el servidor que lo usa o configura otro puerto con el procedimiento del apartado de instalación.
- Si el servidor pide compilar primero, ejecuta `npm run build` antes de `npm start`.
- Si la página muestra un error de catálogo, revisa `public/data/books.json`, recompila y recarga. Comprueba también que has abierto la dirección del servidor local.
