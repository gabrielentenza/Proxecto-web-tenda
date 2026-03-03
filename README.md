# Tienda online (base inicial)

Web de tienda online para moda masculina creada desde cero con HTML, CSS y JavaScript.

## Páginas incluidas
- `index.html` (inicio con destacados)
- `productos.html` (catálogo con filtro por categoría)
- `contacto.html` (formulario de contacto)

## Dónde personalizar

### 1) Nombre de la tienda
Cambia el valor de `STORE_NAME` en `app.js`:

```js
const STORE_NAME = "CAMBIA_AQUI_NOMBRE_TIENDA";
```

### 2) Imágenes de productos
En `app.js`, dentro del array `PRODUCTS`, cada producto tiene una línea tipo:

```js
image: "https://...", // CAMBIAR_URL_IMAGEN_PRODUCTO_X
```

Sustituye cada URL por tu imagen definitiva.

### 3) Imagen principal (hero)
En `index.html`, cambia el `src` de la imagen con `id="heroImage"`.

### 4) Datos de contacto reales
En `contacto.html`, reemplaza:
- `CAMBIA_AQUI_DIRECCION_TIENDA`
- `CAMBIA_AQUI_TELEFONO_TIENDA`
- `CAMBIA_AQUI_EMAIL_TIENDA`

## Ejecutar en local
Puedes abrir los `.html` directamente o levantar servidor:

```bash
python3 -m http.server 8000
```

Después visita `http://localhost:8000`.
