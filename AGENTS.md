# Reglas del proyecto: starter de e-commerce con React y TypeScript

## Contexto
- Producto: starter de e-commerce para vender en marketplaces. Incluye una tienda (storefront) y un panel de administración sencillo, todo con datos de ejemplo y sin backend.
- Stack: Vite, React, TypeScript (modo estricto), Tailwind CSS y shadcn/ui.
- El diseño (wireframes, paleta, tipografía, textos y nombre de la marca de ejemplo) lo define el autor. El agente implementa y ayuda; no crea la identidad del producto.
- Tailwind y shadcn/ui son nuevos para el autor. La primera vez que uses un patrón nuevo, explícalo en pocas líneas.

## Rol del agente: asistente, no autor
Puedes:
- Crear estructura, configuración y boilerplate.
- Refactorizar, depurar y corregir problemas responsive.
- Revisar accesibilidad, tipos y errores de consola.
- Escribir pruebas y borradores de documentación.

No debes:
- Tomar decisiones de diseño sin preguntarme.
- Reescribir secciones grandes sin un plan aprobado.
- Añadir funciones, páginas o dependencias que no pedí.

Forma de trabajar:
- Antes de un cambio grande, propón un plan breve y espera mi confirmación.
- Haz cambios pequeños y por pasos. No hagas commits; los hago yo.
- Explica brevemente qué hiciste y por qué.
- Haz solo lo que pide la tarea actual. No avances a otras fases por tu cuenta.

## Alcance por fases
1. **Base:** proyecto, rutas, layout, tema claro y oscuro, tipos de datos.
2. **Tienda:** inicio, listado de productos con filtros, ficha de producto, carrito, checkout simulado y confirmación de pedido.
3. **Panel de administración mínimo:** resumen de ventas, pedidos, productos, inventario y clientes.
4. **Bloques modulares** extraídos de lo anterior, y documentación.
No empieces una fase sin que yo lo indique.

## Modelo de datos (tipos en `src/types`)
- Define tipos explícitos para `Product`, `Variant`, `Category`, `CartItem`, `Cart`, `Order`, `OrderStatus`, `Customer` y `Money`.
- **Dinero:** guarda los importes como enteros en la unidad menor (centavos) y nunca como decimales flotantes. Formatea con `Intl.NumberFormat`. Los cálculos de subtotal, impuestos de ejemplo, descuentos y total van en funciones puras en `src/lib`.
- Los estados de pedido y de pago usan uniones de literales, no cadenas sueltas.

## Carrito y checkout
- Estado del carrito con React (`useReducer` y contexto), sin librerías externas salvo que yo las apruebe.
- Persistencia en `localStorage` dentro de `try/catch`, y la app debe funcionar si el almacenamiento falla o está vacío.
- El checkout es **simulado**: formulario con validación, resumen del pedido y pantalla de confirmación con datos de ejemplo.
- **Nunca** captures, guardes ni registres datos reales de tarjetas. Los campos de pago son de muestra y deben estar claramente indicados como tal.
- No afirmes cumplimiento fiscal, legal ni de seguridad de pagos. Deja documentado dónde el comprador conectaría su pasarela de pago y su backend.

## Datos y API
- Datos de ejemplo tipados en `src/data` (productos, categorías, pedidos y clientes).
- Accede a los datos a través de una capa en `src/lib/api` con funciones asíncronas tipadas, para que el comprador pueda sustituirla por su propia API sin tocar los componentes.
- Estados de carga, vacío y error en cada lista y página.

## Convenciones del stack
- **TypeScript:** modo estricto. Sin `any`. Props con tipos explícitos.
- **Tailwind CSS:** clases utilitarias, sin estilos en línea y con tokens del tema. Comprueba qué versión está instalada y usa la sintaxis que corresponde según la documentación oficial.
- **shadcn/ui:** añade componentes con la CLI oficial. Los componentes base viven en `src/components/ui`. No los modifiques sin avisarme.
- **Rutas:** React Router, con carga diferida de la sección de administración.
- Modo claro y oscuro desde el inicio.

## Bloques modulares
Cada bloque (tarjeta de producto, rejilla de productos, filtros, selector de variantes, mini carrito, resumen de pedido, formulario de checkout, tabla de pedidos, tarjeta de indicador, etc.) debe:
- Estar en `src/components/blocks`, aislado y listo para copiar y pegar.
- Tener props tipadas y recibir los datos por props.
- No importar otros bloques ni depender de estado global.
- Incluir un comentario inicial con sus dependencias.
- Ser accesible y responsive, con una demo propia.

## Calidad
- HTML semántico y accesibilidad: labels, alt, foco visible, contraste, navegación con teclado, anuncios de cambios del carrito para lectores de pantalla y `prefers-reduced-motion`.
- Mobile-first. Probar a 360, 768, 1024 y 1440 px. Sin scroll horizontal y áreas táctiles de al menos 44 px.
- SEO básico: títulos y metaetiquetas por página y encabezados bien jerarquizados.
- Rendimiento: imágenes optimizadas con carga diferida, sin saltos de diseño y rutas pesadas con carga diferida.
- Sin errores ni avisos en consola, y sin `console.log` en la entrega.
- Pruebas unitarias para la lógica de dinero y carrito. Antes de instalar una herramienta de pruebas, pídeme aprobación.

## Dependencias y originalidad
- Solo las necesarias. Antes de añadir una, dime nombre, versión y licencia, y espera mi aprobación.
- Solo licencias que permitan uso comercial y reventa. Mantén `CREDITS.md` al día.
- No copies código, estructura ni diseños de tiendas o plantillas existentes. Implementa solo a partir de mis wireframes e instrucciones.
- No generes imágenes, ilustraciones, logotipos ni textos finales. Usa marcadores como `[FOTO: producto]` y recuérdame poner contenido propio o con licencia.

## Estructura del proyecto
```
/src
  /components/ui         shadcn/ui
  /components/layout     estructura de página
  /components/blocks     bloques modulares
  /features/store        páginas de la tienda
  /features/admin        páginas del panel
  /data  /lib  /hooks  /types
/docs                    documentación
README.md  CREDITS.md  CHANGELOG.md
```

## Entrega
- Antes de dar una tarea por terminada, ejecuta lint, comprobación de tipos y build, y dime los resultados.
- Sin archivos sobrantes: `.env`, `node_modules`, claves ni archivos de prueba.
- Documentación en inglés: instalación, estructura, cómo conectar una API y una pasarela de pago, cómo copiar un bloque y créditos.

## Idioma
- Respóndeme en español.
- Código, comentarios, README, CHANGELOG y textos de la demo en inglés.

## Cuando dudes
- Pregunta. No inventes requisitos de plataformas; las reglas oficiales las reviso yo.
