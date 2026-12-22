# Sistema de diseño del administrador — Vega Store

**Versión:** 3.2 · **Estado:** Facturación alineada con los componentes compartidos de Pedidos · **Ámbito:** panel administrativo interno  
**Objetivo:** establecer una interfaz de operaciones retail profesional, consistente, rápida de leer y segura para el trabajo diario.

---

## REGLA OBLIGATORIA PARA AGENTES DE IA Y CONTRIBUIDORES — ICONOGRAFÍA

**ESTÁNDAR ÚNICO: Lucide Static 1.93.0. No se permite crear iconos propios.**

Esta regla es obligatoria para cualquier agente de IA, desarrollador, diseñador o contribuidor que modifique el administrador de Vega Store. Tiene prioridad sobre cualquier sugerencia visual, ejemplo de código o instrucción local de una tarea.

1. **Única biblioteca permitida:** utilizar exclusivamente los iconos oficiales exportados por el paquete `lucide-static`, fijado exactamente en la versión **`1.93.0`**. No añadir otra biblioteca de iconos ni cambiar la versión por iniciativa propia.
2. **Prohibido crear o generar iconos:** no dibujar SVG, no escribir manualmente `<svg>`, `<path>`, `<circle>` ni otros trazos para representar iconos; no pedir a una IA que diseñe, invente o genere iconos; no crear PNG, WebP, CSS masks, icon fonts ni sprites propios para sustituir la biblioteca.
3. **Prohibidas las alternativas:** no usar emojis, caracteres Unicode decorativos, iconos de otras bibliotecas, iconos copiados de internet ni URLs de CDN como sustitutos de Lucide.
4. **Antes de incorporar un icono:** buscar un icono oficial existente en Lucide 1.93.0 y elegir el nombre exportado que mejor represente la acción o concepto. Importarlo directamente desde `lucide-static`; no recrear ni modificar sus paths.
5. **Renderizado único en el Worker:** cuando el módulo sea renderizado por el BFF/Worker, pasar el SVG oficial por el helper compartido `renderAdminIcon()`. No crear renderers alternativos por módulo.
6. **Si no existe un icono adecuado:** no inventar uno ni combinar trazos de varios iconos. Mostrar la acción con texto sin icono y dejar constancia para revisar el sistema de diseño.
7. **Normalización visual:** mantener la variante outline nativa de Lucide. Usar tamaños normalizados por CSS: 16 px para acciones compactas, 18–20 px para controles y 20–24 px para navegación o estados vacíos. El color debe heredar de `currentColor`; no alterar el SVG fuente.
8. **Accesibilidad:** un icono decorativo se marca `aria-hidden="true"` y `focusable="false"`. Un control que solo muestre un icono debe proporcionar un nombre accesible con `aria-label`.
9. **Control de versiones:** el manifiesto y `pnpm-lock.yaml` deben declarar/resolver exactamente `1.93.0`. Toda actualización futura requiere una decisión explícita, actualización de esta guía y revisión de todos los iconos usados.
10. **Criterio de revisión:** cualquier PR que introduzca SVG artesanal, iconos generados, emojis funcionales, otra biblioteca o una versión diferente sin autorización debe rechazarse.

**Regla de decisión para el agente:** si necesitas un icono, primero busca en Lucide Static 1.93.0. Nunca lo dibujes, nunca lo generes y nunca lo sustituyas por una fuente distinta.

---


## 1. Dirección de diseño

Vega Store adopta una dirección **Enterprise Retail Operations**: sobria, precisa, funcional y orientada al control operativo. La referencia de calidad es la claridad y disciplina de los sistemas internos de grandes operadores comerciales; no se reproducen sus marcas, logotipos ni interfaces.

La interfaz debe comunicar:
- **Control:** cada dato importante tiene jerarquía y contexto.
- **Confianza:** estados, dinero y acciones se presentan sin ambigüedad.
- **Eficiencia:** alta densidad de información sin ruido visual.
- **Consistencia:** un mismo componente se ve y se comporta igual en todos los módulos.
- **Responsabilidad:** los indicadores provienen de datos reales; nunca se muestran cifras de ejemplo como si fueran datos de operación.

No buscamos una estética de landing page. El administrador es una herramienta de trabajo: la prioridad es que una persona pueda detectar, decidir y ejecutar con rapidez.

## 2. Principios de UI

1. **Primero la información.** Los títulos describen la tarea; los metadatos explican el contexto; los adornos no compiten con los datos.
2. **Una acción primaria por contexto.** La acción principal destaca; las acciones secundarias no deben parecer equivalentes.
3. **Color con significado.** El verde representa la acción principal de la marca y los estados exitosos. Los demás colores se reservan para información, advertencia y error.
4. **Densidad controlada.** Las tablas aprovechan el ancho disponible, mantienen columnas alineadas y evitan espacios vacíos innecesarios.
5. **Sin datos ficticios.** No crear KPIs, contadores, gráficos ni tendencias si el backend no proporciona una fuente fiable.
6. **Menos decoración.** No usar gradientes, glassmorphism, sombras intensas, tarjetas gigantes, emojis como iconografía funcional ni bordes excesivamente redondeados.
7. **Accesibilidad integrada.** El teclado, foco visible, etiquetas y contraste forman parte del componente; no son una corrección posterior.

## 3. Paleta cromática

La paleta base combina superficies neutras con un verde profundo. El verde se utiliza con moderación para acciones principales, navegación activa y confirmaciones.

| Token | Valor | Uso |
|---|---|---|
| Canvas | #F3F6F4 | Fondo de trabajo |
| Surface | #FFFFFF | Tarjetas, tablas, formularios y modales |
| Surface soft | #F7F9F8 | Barras de filtros, cabeceras y superficies secundarias |
| Border | #E0E7E2 | Separadores y contornos discretos |
| Border strong | #C8D4CC | Controles y límites interactivos |
| Ink | #1B2921 | Texto principal y títulos |
| Muted | #68766E | Descripciones, metadatos y etiquetas |
| Subtle | #89958D | Ayuda secundaria y texto de menor prioridad |
| Primary | #18563B | Botón primario, enlaces y navegación activa |
| Primary hover | #10452F | Estado hover del verde principal |
| Primary soft | #EAF2ED | Fondo de selección y hover suave |
| Focus | #B8D7C4 | Anillo de foco visible |

### Colores semánticos

| Estado | Texto | Fondo | Aplicación |
|---|---|---|---|
| Neutral | #53635A | #EEF2EF | Recibido o sin clasificación |
| Info | #315F91 | #EDF3FA | Confirmado, preparado o enviado |
| Success | #176B45 | #E8F4ED | Pago aprobado, recaudado o entregado |
| Warning | #956014 | #FFF4E3 | Pago pendiente o atención requerida |
| Danger | #B23B35 | #FFF0EE | Cancelado o pago fallido |

**Reglas de uso del color**
- No colorear una fila completa para indicar un estado; usar una etiqueta semántica compacta.
- No usar verde para cualquier elemento solo por ser el color de marca.
- El color nunca debe ser el único medio para comunicar un estado: acompañarlo con texto.
- Los textos secundarios deben seguir siendo legibles; no reducir contraste para conseguir una apariencia más ligera.
- Las acciones destructivas usan el color de peligro y requieren confirmación cuando corresponda.

## 4. Tipografía

**Familia principal:** stack de sistema compartido: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. El repositorio no contiene un archivo de Hanken Grotesk ni una regla `@font-face`; declarar ese nombre sin cargar la fuente hacía que cada navegador dependiera de sus fuentes instaladas. No se descargan fuentes remotas.

**Familia monoespaciada:** stack disponible del sistema: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`, exclusivamente para identificadores técnicos, referencias y códigos.

Ambos stacks se declaran una sola vez como `--vs-admin-font-sans` y `--vs-admin-font-mono` en los tokens compartidos. Las páginas y componentes heredan estas variables; ningún módulo define una familia tipográfica paralela.

### Escala tipográfica

| Nivel | Tamaño orientativo | Peso | Uso |
|---|---:|---:|---|
| Título de página | 27–30 px | 700 | Pedidos, Inventario, Productos |
| Título de sección | 16–18 px | 700 | Bloques de trabajo y paneles |
| Texto principal | 13 px | 400–500 | Descripciones y contenido |
| Tabla y controles | 11–12 px | 500–650 | Datos, filtros y acciones |
| Etiqueta | 9–10 px | 700–750 | Encabezados de columna y overlines |
| Metadato | 10–11 px | 400–500 | Fechas, teléfono y contexto |

Usar altura de línea suficiente para lectura prolongada. Los importes y cantidades deben utilizar cifras tabulares cuando la fuente lo permita. Evitar texto de 8–9 px para información operativa.

## 5. Espaciado, dimensiones y superficies

Se usa una escala basada en múltiplos de 4 px: **4, 8, 12, 16, 20, 24, 32, 40 y 48 px**.

| Elemento | Estándar |
|---|---|
| Separación entre controles | 8–12 px |
| Padding de campos | 10–12 px horizontal |
| Padding de celdas | 12–16 px |
| Padding de tarjetas | 16–22 px |
| Separación entre secciones | 24–32 px |
| Alto de control | 38–40 px |
| Radio de campo | 6 px |
| Radio de botón | 7 px |
| Radio de tarjeta | 10 px |
| Borde | 1 px sólido |

Usar sombras muy leves solo cuando ayuden a separar una superficie del canvas. No usar sombras para simular profundidad innecesaria. Evitar tarjetas anidadas dentro de tarjetas.

## 6. Layout y navegación

- El shell conserva la navegación lateral existente y el contenido principal.
- El contenido debe tener un ancho máximo de referencia de 1600 px y crecer según el viewport.
- La navegación activa usa fondo verde suave, texto verde oscuro y un indicador claro.
- El encabezado de página contiene contexto, título, descripción breve y acciones.
- La jerarquía esperada es: navegación global → contexto del módulo → tarea → filtros → resultados → acciones.
- El encabezado global no debe competir con el título del módulo.
- **Todos los módulos administrativos usan el mismo patrón de encabezado contextual:** eyebrow de módulo cuando corresponda, título de 27–30 px, descripción operativa y acciones alineadas a la derecha.
- Ocultar el topbar global desde el HTML inicial para Resumen y durante la navegación al entrar a cualquier módulo con encabezado contextual; no mostrar “VEGA STORE · ADMINISTRACIÓN”, “Panel de administración” ni el botón genérico “Actualizar” en paralelo.
- Todos los módulos deben usar los componentes y tokens compartidos: campos blancos con borde neutro, acción primaria verde, acciones secundarias discretas y estados semánticos. No introducir botones negros, colores de marca arbitrarios ni paletas independientes por módulo.
- **No repetir el contexto obvio:** evitar rótulos como “VEGA STORE · ADMINISTRACIÓN” o “Panel de administración” cuando la navegación y el propio módulo ya dejan claro dónde está el usuario. Si una vista tiene encabezado contextual propio, ocultar el encabezado global redundante en esa vista.
- No duplicar acciones globales y acciones de página. Si el módulo ya ofrece “Actualizar lista”, no mostrar además un segundo “Actualizar” genérico en el topbar.
- La navegación secundaria y las acciones de fila deben tener estados hover y foco visibles.

## 7. Componentes

### Iconografía

- **Biblioteca única y obligatoria:** `lucide-static` **1.93.0 exacta**. Está instalada como dependencia de runtime de `@ecommerce/api`; el manifiesto y el lockfile deben permanecer fijados a esa misma versión.
- Importar únicamente iconos oficiales por nombre desde `lucide-static` (por ejemplo `RefreshCw`, `Download`, `Search`, `Inbox`).
- En el BFF/Worker, renderizar los iconos oficiales mediante el helper compartido `renderAdminIcon()`.
- **No crear iconos propios bajo ninguna circunstancia:** prohibido escribir SVG o paths manuales, generar iconos con IA, usar emojis, fuentes de iconos, CSS masks, sprites, imágenes externas o cualquier biblioteca alternativa.
- Si no existe un icono Lucide apropiado, usar texto sin icono y solicitar que se revise el sistema de diseño; no crear un sustituto.
- Usar la variante outline y la geometría nativa de Lucide (viewBox 24×24, trazo de 2 px, extremos y uniones redondeadas). No editar paths ni atributos internos del SVG fuente.
- Tamaños normalizados por CSS: 16 px en acciones compactas, 18–20 px en controles y 20–24 px en navegación o estados vacíos.
- El color hereda de `currentColor`; el icono no lleva una paleta independiente del control.
- Los iconos decorativos acompañados de texto llevan `aria-hidden="true"` y `focusable="false"`. Un botón solo-icono requiere `aria-label`.
- Los SVG se sirven desde el paquete fijado dentro del Worker. No depender de CDNs, fuentes remotas ni peticiones de red.
- No actualizar la versión de Lucide ni sumar otra biblioteca sin autorización expresa y actualización de este documento, del manifiesto y del lockfile.

### Botones
- **Primario:** fondo Primary, texto blanco; una acción principal por contexto.
- **Secundario:** fondo blanco, borde Border strong y texto Ink.
- **Discreto:** texto Primary, sin contenedor prominente; para limpiar filtros o acciones de baja prioridad.
- **Destructivo:** Danger; reservar para borrar, cancelar o revocar.
- Altura estándar: 40 px. Los controles compactos pueden usar 34 px si el contexto lo justifica.
- El texto debe describir la acción: “Exportar página”, “Actualizar lista”, “Ver detalle”.

### Campos y filtros
- Etiquetas persistentes; no depender exclusivamente del placeholder.
- Controles con altura mínima de 38 px, borde visible y fondo Surface.
- Filtros relacionados se agrupan en una misma barra.
- La búsqueda admite escritura libre y debounce de 250 ms cuando consulta al servidor.
- Los filtros activos pueden limpiarse desde una acción visible.

### Pestañas de estado
- Una sola selección activa.
- Indicador de selección mediante borde inferior y color de texto; no convertir cada pestaña en una tarjeta.
- Mantener el orden del ciclo operativo.
- En móvil, la fila puede desplazarse horizontalmente; debe permanecer claro cuál es la selección.

### Acciones por fila en tablas
- Cuando una fila tenga una acción de detalle y un control de cambio de estado, deben alinearse horizontalmente en una sola fila cuando el ancho disponible lo permita.
- Definir una columna de acciones con ancho suficiente y una distribución explícita (grid/flex) para evitar que estilos globales de formularios fuercen controles al 100% y los apilen.
- **Controlar la especificidad CSS:** los estilos de módulo deben superar las reglas globales del shell administrativo. Por ejemplo, si `#admin-legacy-tabs .orders-action-cell` declara `display:flex` y `flex-wrap:wrap`, una regla `.orders-screen .orders-action-cell` no la reemplaza. El selector de Pedidos debe incluir el ancestro ID del shell y el scope del módulo (por ejemplo `#admin-legacy-tabs .orders-screen .orders-action-cell`) para imponer el layout de dos columnas.
- En escritorio y tablet, reservar al menos 231 px para la fila de acciones: columna compacta para “Ver detalle”, separación de 7 px y selector flexible. Mantener ambos controles a la misma altura. En móvil solo apilar cuando el ancho interior real no permita mantener ambos controles legibles y operables.
- Mantener alturas equivalentes, separación constante y jerarquía clara: acción secundaria compacta + selector de estado.
- En móvil, usar el ancho completo de la tarjeta; conservar ambos controles en paralelo mientras quepan y apilarlos solo cuando el viewport no permita una interacción cómoda.
- Los selectores del administrador deben mantener el esquema claro de la paleta, sin interfaces nativas oscuras que rompan el lenguaje visual.

### Tablas
- Encabezados compactos, con mayúsculas moderadas y tracking controlado.
- Importes alineados a la derecha y con numerales tabulares.
- Identificadores técnicos monoespaciados y truncados visualmente cuando sean largos; el identificador completo se conserva accesible.
- Datos secundarios (fecha, teléfono, referencia) debajo del dato principal.
- Filas con separadores sutiles y hover discreto.
- Las acciones no deben empujar los datos principales fuera del área visible.
- En móvil, una fila puede transformarse en tarjeta con etiquetas de campo; nunca ocultar información sin una alternativa accesible.

### Badges y estados
- Altura aproximada de 25 px, radio de 5 px, texto corto y un indicador visual pequeño.
- El texto siempre expresa el estado; el color solo refuerza su significado.
- No usar el mismo color para pago y logística si representan conceptos distintos.

### Vacíos, carga y error
- **Carga:** indicar que los datos se están consultando; no mostrar “sin resultados” durante la carga.
- **Vacío:** explicar que no hay resultados para la consulta actual y ofrecer limpiar filtros.
- **Error:** conservar el contexto, describir el problema y permitir reintentar; no convertir un error de red en una tabla vacía.
- **Sin permisos:** respetar las respuestas del servidor; nunca inferir ni mostrar datos que el usuario no puede consultar.

### Modales
- Reservarlos para tareas que requieren contexto adicional, confirmación o detalle.
- Mantener título claro, jerarquía de datos y cierre accesible.
- No convertir el detalle completo de un pedido en una pantalla llena de badges o tarjetas decorativas.

## 8. UX del módulo Resumen

Resumen comparte el patrón de encabezado contextual y los componentes base de Pedidos. Es una página de operaciones, no una portada de analítica independiente.

**Estructura**
1. Ocultar el topbar global desde el primer render: no repetir el nombre de la tienda, “Panel de administración” ni una acción global de actualización.
2. Eyebrow contextual “Operación comercial / Indicadores”.
3. Título “Resumen” y descripción con el periodo consultado y el límite real de registros disponibles.
4. Controles visibles y etiquetados: búsqueda, periodo, acceso a Pedidos y exportación del informe.
5. Indicadores de ventas, pedidos, ticket promedio y pedidos pagados.
6. Gráfico diario, distribución por estado, pedidos recientes y elementos que requieren atención.

**Comportamiento y presentación**
- Usar la misma paleta, tipografía, radios, alturas de control y jerarquía de botones que Pedidos.
- “Exportar informe” es la única acción primaria del encabezado; búsqueda, periodo y acceso a Pedidos conservan tratamiento secundario.
- El gráfico utiliza el verde Primary. Las barras por estado y los badges reservan Success, Info, Warning y Danger para su significado operativo.
- Las notas debajo de los indicadores son metadatos neutros; no deben presentarse en verde como si fueran tendencias positivas.
- Las etiquetas de campos permanecen visibles y no dependen exclusivamente del placeholder.
- La campana abre Pedidos y debe conservar un nombre accesible que describa ese destino.
- La tabla reciente puede mostrar como máximo los 100 pedidos que entrega el endpoint de resumen. El texto informa ese límite y no debe sugerir que representa el total histórico de la tienda.
- Los datos no disponibles por permisos o fallos parciales no se sustituyen por cifras ficticias; los indicadores restantes conservan su contexto.
- Mantener búsqueda, filtros, exportación CSV y destinos de navegación existentes sin alterar los contratos del backend.

---

## 9. UX del módulo Pedidos — piloto

La pantalla de Pedidos define el patrón operativo de referencia para tablas, filtros, acciones de fila y estados. La base visual compartida se aplica ahora también a los módulos restantes mediante los mismos tokens y componentes.

**Estructura**
1. Ocultar el topbar global en esta vista: el título contextual “Pedidos” identifica el módulo y evita repetir el nombre del sistema y “Panel de administración”. La acción de actualización se mantiene junto al encabezado de Pedidos, sin un segundo botón genérico.
2. Eyebrow contextual: Operación comercial / Ventas.
3. Título Pedidos y descripción operativa.
4. Acciones: actualizar la lista y exportar la página actual.
5. Bloque Seguimiento con pestañas por estado.
6. Barra de filtros: búsqueda, medio de pago y estado del pago.
7. Tabla de resultados con pedido, cliente, total, medio, estado logístico, pago y acciones.
8. Paginación y resumen de registros.

**Comportamiento**
- Los filtros se consultan en el servidor; no filtrar una muestra local como si fueran todos los pedidos.
- La paginación conserva el contrato de la API y el máximo de 25 registros por página en esta vista.
- Exportar página significa exportar solo los registros cargados en la página actual. No indicar que se exportó el total completo si no se consultaron todas las páginas.
- Cambiar el estado mantiene los flujos y permisos existentes de la API.
- El detalle del pedido conserva los importes, impuestos, comisiones, datos del comprador y datos de envío existentes.
- El estado vacío solo aparece cuando el total del servidor es cero y la página no contiene resultados.
- El identificador mostrado puede abreviarse; el valor íntegro se mantiene en el atributo accesible y en el detalle.

**Lo que no se debe introducir sin una fuente de datos**
- Contadores inventados por estado.
- Ventas estimadas presentadas como ventas reales.
- Alertas calculadas únicamente a partir de los 25 registros de la página actual.
- Totales de todos los pedidos calculados sumando solo la página visible.

## 10. UX del módulo Inventario

Inventario usa el mismo lenguaje de página que Pedidos. Es una vista de control de existencias y movimientos; no debe parecer un formulario aislado ni una pantalla con una paleta independiente.

**Estructura**
1. Ocultar el topbar global al entrar al módulo: el encabezado contextual ya identifica la página.
2. Eyebrow “Operación comercial / Existencias”, título “Inventario” y una descripción operativa breve.
3. Acciones alineadas a la derecha: “Actualizar lista” como secundaria y “Exportar página” como primaria. Ambas usan los botones compartidos y los iconos oficiales Lucide Static 1.93.0.
4. Cuatro indicadores con datos de resumen autorizados: SKUs registrados, unidades disponibles, unidades reservadas y alertas de stock.
5. Bloque de control de existencias con título, total de resultados, pestañas Todos / Stock bajo / Agotado y búsqueda.
6. Tabla con producto/SKU, stock total y desglose reservado/disponible, umbral, estado y acción “Ajustar”.
7. Paginación y resumen de registros; panel lateral de movimientos recientes.
8. Modal para registrar entradas, salidas y correcciones de stock.

**Comportamiento y presentación**
- Mantener el encabezado y las acciones con las mismas dimensiones, jerarquía, tipografía y paleta del encabezado de Pedidos.
- El topbar global no debe mostrar en paralelo “VEGA STORE · ADMINISTRACIÓN”, “Panel de administración” ni el botón genérico “Actualizar”.
- Las pestañas usan indicador inferior y texto Primary para la selección; no convertir cada pestaña en una tarjeta.
- La búsqueda se consulta en el servidor con debounce de 250 ms. Los filtros y la paginación mantienen el contrato actual y el tamaño de 25 filas por página.
- La exportación contiene únicamente las filas cargadas en la página actual. El botón debe decir “Exportar página”; no sugerir que se exportó todo el inventario.
- Clasificación basada en unidades disponibles: Agotado cuando son 0 o menos, Stock bajo entre 1 y 9, y En stock desde 10. El texto acompaña siempre al color.
- Los badges y medidores usan los tokens semánticos Success, Warning y Danger; no introducir colores hexadecimales por fila ni estilos inline para asignar color.
- Los movimientos recientes se derivan de los registros completados que devuelve la bitácora. No inventar movimientos ni presentar cambios fallidos como exitosos.
- El modal conserva la previsualización del stock actual, movimiento y nuevo total. Entrada y salida representan cantidades; Corrección representa el total contado.
- No permitir un nuevo stock inferior a las unidades reservadas, negativo ni superior al límite validado. Los errores usan el token Danger y se anuncian sin depender solo del color.
- Mantener el foco dentro del modal, permitir cierre con Escape, y devolver el foco al control que abrió el ajuste.
- La actualización, exportación, búsqueda, filtros, paginación y ajuste conservan endpoints, permisos y auditoría existentes.

**Lo que no se debe introducir**
- KPIs calculados a partir de las 25 filas visibles cuando el endpoint ya entrega el resumen global.
- Alertas inferidas de una página parcial.
- Exportaciones de inventario completo cuando solo está cargada la página actual.
- Colores o componentes específicos que compitan con el sistema visual compartido.
- Cambios de stock que omitan la bitácora, las validaciones o el control de unidades reservadas.

---

## 11. Responsive

- En viewports de 760 px o menos, la navegación administrativa permanece colapsada por defecto; se abre con un botón visible, con `aria-expanded` y `aria-controls` sincronizados.
- La navegación móvil debe cerrarse al elegir un destino y con Escape; al cerrar mediante Escape, el foco vuelve al botón que la abrió.
- No apilar toda la navegación sobre el contenido en móvil: la página seleccionada debe aparecer sin obligar a recorrer el menú completo.

| Ancho | Comportamiento |
|---|---|
| Escritorio amplio, >1100 px | Tabla completa, filtros en una línea cuando quepan |
| Escritorio compacto/tablet, 761–1100 px | Filtros flexibles; tabla puede desplazarse horizontalmente |
| Móvil, ≤760 px | Acciones apilables; filtros a ancho completo; filas como tarjetas con etiquetas |
| Móvil estrecho, ≤430 px | Controles en una columna y acciones de ancho completo |

El contenido no debe perder acciones esenciales en móvil. El scroll horizontal se reserva para tablas cuyo contenido no pueda transformarse en tarjetas de forma segura.

## 12. Accesibilidad y estados de interacción

- Objetivo de contraste WCAG 2.2 AA para texto y controles.
- Foco de teclado visible usando el token Focus; nunca eliminar outline sin alternativa.
- Botones con nombres accesibles y etiquetas para controles.
- Tabs con aria-pressed o semántica equivalente y estado sincronizado.
- Región de resultados y mensajes de estado anunciados con aria-live cuando corresponda.
- Tablas con th y scope; en móvil, cada celda debe conservar un nombre de campo accesible.
- Respeto a prefers-reduced-motion.
- No depender del color, hover o iconos para explicar una acción.

## 13. Voz y microcopy

Usar español claro, profesional y directo. Los textos deben describir el estado o la acción con palabras habituales del comercio colombiano.

Preferir:
- “No encontramos pedidos” en lugar de “Ningún pedido coincide”.
- “Limpiar filtros” en lugar de “Quitar filtros”.
- “Ver detalle” en lugar de “Ver”.
- “Exportar página” cuando el CSV contiene solo la página cargada.
- “Estado del pedido” y “Estado del pago” para separar logística y recaudo.

Evitar textos técnicos, mensajes vagos, mayúsculas sostenidas en párrafos y signos de exclamación innecesarios.

## 14. Reglas de implementación y gobierno

1. Los tokens de color y componentes compartidos se definen una sola vez y se reutilizan.
2. Los estilos de cada módulo viven en su renderer CSS dedicado, no se acumulan como excepciones en el stylesheet global.
3. Ningún cambio visual debe alterar permisos, endpoints, filtros, paginación ni reglas de negocio sin una tarea funcional explícita.
4. Los datos mostrados deben proceder de contratos existentes y autorizados.
5. Cada componente nuevo debe contemplar hover, focus, disabled, loading, vacío y error según aplique.
6. Los cambios de UI deben incluir pruebas de renderizado o comportamiento cuando afecten estados dinámicos.
7. Una ampliación del sistema debe actualizar esta guía en el mismo cambio de código.
8. Las reglas genéricas del panel legado deben excluir los componentes propiedad de Pedidos: `.orders-card`, `.orders-table` y `.orders-button`. No aplicar reglas de tablas con mayor especificidad ni `!important` sobre sus celdas; deben conservar su paleta, tipografía, espaciado y transformación responsive. Los formularios que usen los controles compartidos tampoco deben redefinir bordes, radios, fondos o alturas de forma local.

## 16. Aplicación en Envíos y cobertura

Todas las vistas del área logística deben usar los componentes compartidos de Pedidos, sin crear una segunda biblioteca de encabezados o botones:

- **Encabezados:** `.orders-heading`, `.orders-heading-copy`, `.orders-eyebrow` y `.orders-heading-actions`; título de escritorio a 30 px, 27 px en tablet y 25 px en móvil estrecho.
- **Tarjetas:** `.orders-card`, `.orders-card-heading`, `.orders-section-kicker` y `.orders-result-count`.
- **Acciones:** `.orders-button` con las variantes `--primary`, `--secondary`, `--danger` y `--compact`. Las acciones de fila usan 34 px de alto; la cantidad de columnas debe corresponder al número real de controles. Las acciones principales y de formulario usan 40 px. No se permite `.shipping-action`, `.shipping-cancel-button` ni botones locales equivalentes.
- **Búsqueda y filtros:** `.orders-filters` y `.orders-search`, con controles y foco del sistema compartido.
- **Iconos:** únicamente Lucide Static 1.93.0, renderizado mediante `renderAdminIcon()`; acciones normales usan 16 px y cierre de diálogo 18 px. Sin emojis, SVG artesanales ni iconos generados.
- **Tablas:** conservar el desplazamiento horizontal cuando columnas y acciones no puedan adaptarse a tarjetas sin perder contexto. Mantener `th`, `scope`, estados de carga, vacío y error.
- **Municipios DANE:** usar `.orders-table` con `data-label` en cada celda para aplicar el patrón responsive de Pedidos en móvil; la paginación usa `.orders-page-button` y los estados usan `.orders-badge`. Las acciones “Ver”, “Editar” y “Eliminar” deben conservarse en una sola fila, con tres columnas y botones compactos de igual ancho y altura, tanto en escritorio como en móvil mientras el ancho interior lo permita.
- **Transportadoras:** presentar MiPaquete como una tarjeta `.orders-card` bajo el encabezado `.orders-heading`, sin un encabezado intermedio redundante ni un contenedor más estrecho que el área de contenido. El formulario usa dos columnas equilibradas en escritorio y una columna hasta 760 px; los campos reutilizan los controles compartidos del panel, sus etiquetas y ayudas usan tokens tipográficos y de color, y “Guardar configuración” permanece alineado al inicio de una fila propia.
- **Empaques:** usar el título “Empaques”, el encabezado `.orders-heading`, una tarjeta `.orders-card` a todo el ancho disponible y una tabla `.orders-table` con `scope="col"` y `data-label` en cada celda. Las acciones de fila se mantienen compactas, con cuatro controles en una cuadrícula equilibrada de dos columnas y botones del mismo ancho y altura; los estados usan `.orders-badge` y los vacíos/errores `.orders-empty`. En móvil la tabla se transforma en tarjetas y conserva todas las etiquetas. El diálogo de crear/editar reutiliza los controles globales compartidos, sin redefinir sus bordes, radios, fondo o altura; los campos se distribuyen en dos columnas en escritorio y una en móvil, con etiquetas enlazadas a sus inputs.
- **Seguimiento de pedidos:** usar `.orders-heading`, `.orders-card`, `.orders-filters`, `.orders-search`, `.orders-table`, `.orders-badge`, `.orders-empty` y `.orders-page-button`; la tabla incluye `scope="col"` y `data-label` en cada celda para conservar las etiquetas en móvil. Los estados del pedido usan los colores semánticos compartidos; no usar `.shipping-badge` ni la tabla logística heredada. La búsqueda, el filtro de estado y la paginación conservan sus contratos actuales. El diálogo de gestión reutiliza los controles compartidos, distribuye sus secciones en dos columnas en escritorio y una en móvil, y mantiene alineadas las acciones de guía cuando el ancho lo permite. La migración es visual: conserva IDs, atributos `data-*`, endpoints, permisos, payloads y operaciones de cambio de estado y guías.
- **Imprimir guías:** presentar dos tarjetas `.orders-card` de ancho completo, separando guías oficiales de MiPaquete y etiquetas internas de entrega local. Ambas listas usan `.orders-table`, encabezados con `scope="col"`, celdas con `data-label`, estados vacíos/errores con `.orders-empty` y paginación con `.orders-page-button`. Las acciones de fila usan botones `.orders-button--secondary.orders-button--compact` de igual tamaño en una cuadrícula de dos columnas; las acciones de impresión por lote usan el botón primario compartido y permanecen en la misma fila que el encabezado cuando haya espacio suficiente. En móvil las tablas pasan al patrón de tarjetas y las acciones continúan alineadas cuando quepan. Mantener independientes las rutas, datos y operaciones de impresión y marcado para MiPaquete y para entrega local.
- **Responsive:** filtros y acciones pueden reorganizarse según el ancho disponible; no se deben apilar botones que puedan permanecer alineados de forma legible. En Municipios DANE la tabla pasa a filas adaptables y el buscador conserva el fondo suave y el ancho completo del filtro compartido.

Esta regla aplica a Envíos y cobertura, Municipios DANE, Transportadoras, Empaques, Seguimiento de pedidos e Imprimir guías. El refactor visual mantiene los identificadores DOM, atributos `data-*`, endpoints, permisos, payloads, paginación, estados de transportadora y operaciones de impresión. Toda modificación funcional requiere una tarea separada y pruebas específicas.

## 15. Cobertura transversal y siguientes mejoras

La base visual común se aplica a todos los módulos visibles del panel: Resumen, Pedidos, Inventario, Pagos, Envíos, Facturación, Productos y taxonomías del catálogo, Storefront, Promociones, Menús, CMS, Blog, Reseñas, Auditoría, Seguimiento y Configuración.

La capa transversal carga después de los estilos históricos y normaliza encabezados, paleta, botones primarios/secundarios, campos, tablas, tarjetas, estados, modales, foco y comportamiento responsive. Los módulos conservan sus layouts y componentes funcionales específicos, pero no pueden redefinir una paleta o un lenguaje de botones independiente.

Las siguientes mejoras deben ser refinamientos funcionales o de composición de cada módulo, no nuevas interpretaciones del sistema visual. Cada cambio mantiene sus pruebas de presentación y no altera permisos, endpoints, datos ni auditoría salvo que la tarea lo solicite expresamente.

---

## 17. Aplicación en Pagos y facturas

**Recaudos contra entrega** adopta la misma composición y los mismos componentes de Pedidos; no puede conservar una paleta, tabla o botones heredados:

- **Encabezado:** usar .orders-screen, .orders-heading, .orders-heading-copy y .orders-eyebrow. El título del módulo puede permanecer como contexto, mientras que el panel de recaudos identifica claramente la operación.
- **Tarjeta y acciones:** usar .orders-card, .orders-card-heading, .orders-section-kicker y .orders-button. La acción principal “Crear nuevo recaudo” utiliza .orders-button--primary; cancelar usa .orders-button--secondary. No usar .btn-primary, .payments-row-action ni botones financieros heredados en la vista de recaudos.
- **Tabla:** usar exclusivamente .orders-table, encabezados scope="col", celdas con data-label y montos con .orders-money. En móvil se conserva el patrón de tarjetas de Pedidos sin perder etiquetas. No usar .payments-table para el historial de recaudos.
- **Estados y paginación:** usar .orders-loading, .orders-empty, contador .orders-result-count y botones .orders-page-button. Los errores deben distinguirse de un historial vacío; no mostrar cifras de ejemplo ni datos ficticios.
- **Formulario:** el diálogo de crear recaudo conserva sus campos y validaciones, con controles de 40 px, tokens --vs-admin-*, foco visible y acciones secundarias/primarias del sistema. La paginación de entregas elegibles mantiene sus controles alineados; los botones del formulario permanecen en una fila cuando el ancho disponible lo permite.
- **Iconografía:** usar únicamente Lucide Static 1.93.0 mediante renderAdminIcon(); normalizar el icono de acción a 16 px y el de cierre a 18 px. Sin emojis, SVG artesanales ni iconos generados.
- **Integridad funcional:** conservar IDs DOM, data-payment-action, data-payment-form, atributos de pedido y recaudo, permisos, paginación y contratos existentes. Se mantienen las consultas y operaciones /api/v1/admin/payments, /api/v1/admin/payments/cod/local-deliveries y /api/v1/admin/payments/cod/collect; el cambio es exclusivamente visual y de presentación.

### Conciliar liquidaciones de Wompi

- **Composición:** presentar Conciliar dentro de `.orders-screen` y usar `.orders-card`, `.orders-card-heading`, `.orders-section-kicker`, `.orders-result-count` y `.orders-button`. La acción “Crear conciliación” usa la variante primaria y el icono Lucide Static `Plus` mediante `renderAdminIcon()`.
- **Tabla:** usar `.orders-table` con `scope="col"`, `data-label` en todas las celdas y `.orders-money` para comisiones y diferencias. Las correcciones existentes se identifican con `.orders-badge--info`; no colorear filas completas ni inferir nuevos estados.
- **Acciones:** “Ver detalle” y “Corregir” se presentan en dos columnas de igual ancho y 34 px de alto, alineadas en la misma fila siempre que el ancho lo permita. No usar `.payments-row-action` ni `.btn-primary`.
- **Estados y paginación:** usar `.orders-loading`, `.orders-empty`, un estado de error independiente, el total informado por el servidor y `.orders-page-button`. Nunca confundir una consulta fallida con una conciliación vacía.
- **Formularios:** crear y corregir usan controles compartidos de 40 px, foco visible, tokens `--vs-admin-*` y botones secundarios/primarios con la misma altura. Cancelar y guardar permanecen en una fila cuando quepan.
- **Iconografía:** solo Lucide Static 1.93.0 a través de `renderAdminIcon()`; cierre a 18 px y acciones a 16 px. Sin SVG artesanales, emojis ni iconos generados.
- **Integridad financiera:** conservar rutas `/api/v1/admin/payments/{orderId}/settlement` y `/api/v1/admin/payments/{orderId}/settlement/corrections`, permisos, campos `actualFeeCents`, `reportReference` y `reason`, y la naturaleza append-only de las correcciones. No recalcular importes ni cambiar la lógica de conciliación.

### Transacciones recientes

- **Composición:** usar `.orders-card`, `.orders-card-heading`, `.orders-section-kicker` y `.orders-result-count`, dentro del panel de Pagos. El título contextual es “Transacciones recientes”; no añadir un encabezado administrativo redundante.
- **Búsqueda:** reutilizar `.orders-filters` y `.orders-search`, con icono Lucide Static `Search` a través de `renderAdminIcon()`. Conservar el identificador `payments-search`, el debounce y la consulta existente al servidor.
- **Tabla:** utilizar exclusivamente `.orders-table`, encabezados con `scope="col"`, celdas con `data-label` y `.orders-money` para el monto. En móvil cada campo conserva su etiqueta mediante el patrón de tarjetas compartido; no usar `.payments-table`, `.payments-table-scroll` ni `.payments-transactions-table`.
- **Estados:** separar carga, resultados vacíos y error de consulta con `.orders-loading` y `.orders-empty`. El contador y la paginación usan el total y los metadatos devueltos por el servidor; una falla no puede mostrarse como una búsqueda sin resultados.
- **Estado del pago:** usar `.orders-badge` y las variantes semánticas `--success`, `--warning`, `--danger` y `--neutral`. El texto de cada estado permanece visible; no usar `.payments-status-badge` ni depender solo del color.
- **Iconografía:** exclusivamente Lucide Static 1.93.0 mediante `renderAdminIcon()`; icono de búsqueda de 16 px según el sistema compartido. Sin SVG artesanales, emojis ni iconos generados.
- **Integridad funcional:** conservar `payments-search`, `payments-table-body`, `payments-pagination-transactions`, la consulta `/api/v1/admin/payments`, el parámetro `q`, la paginación, los datos de transacción, pedido y factura, y la traducción de estados. El cambio es de presentación; no modifica endpoints, filtros, permisos, contratos ni datos financieros.

### Facturación comercial y electrónica

- **Composición:** usar `.orders-screen`, `.orders-heading`, `.orders-card`, `.orders-card-heading` y `.orders-section-kicker`. El encabezado debe identificar Facturación sin repetir el nombre de la tienda ni “Panel de administración”.
- **Búsqueda:** reutilizar `.orders-filters` y `.orders-search`, con el icono Lucide Static `Search` de 16 px mediante `renderAdminIcon()`. Conservar IDs, debounce, criterios de búsqueda y parámetros existentes.
- **Tabla:** usar `.orders-table`, encabezados `scope="col"` y `data-label` en cada celda. En móvil las filas se transforman en tarjetas con sus etiquetas accesibles.
- **Estados:** separar carga, vacío y error con `.orders-loading`, `.orders-empty` y una región de error independiente. El contador y la paginación usan los metadatos del servidor.
- **Acciones:** ver/descargar documentos, envío de correo y nota crédito usan variantes compartidas de `.orders-button`; acciones de fila de igual altura en dos columnas cuando el ancho lo permita.
- **Iconografía:** exclusivamente Lucide Static 1.93.0 mediante `renderAdminIcon()`; sin SVG artesanales, emojis ni iconos generados. El cierre del diálogo usa 18 px.
- **Integridad:** mantener separadas las facturas comerciales internas y los documentos electrónicos DIAN. No alterar emisión Factus, CUFE, notas crédito, rutas, permisos, confirmaciones, importes COP ni estados de validación.


## Registro de cambios

| Versión | Cambio |
|---|---|
| 1.0 | Primera especificación del sistema Enterprise Retail Operations y piloto de Pedidos |
| 1.1 | Iconografía unificada con Lucide Static 1.93.0, helper compartido y reglas de accesibilidad |
| 1.2 | Regla obligatoria para agentes: Lucide Static 1.93.0 exacta; prohibidos iconos propios, SVG artesanales y generación por IA |
| 1.3 | Reglas de alineación horizontal y ancho de acciones de fila, incluido el selector de estado |
| 1.4 | Especificidad CSS obligatoria frente a reglas globales del shell; acciones de fila en dos columnas en escritorio/tablet y apilado solo cuando no quepan |
| 1.5 | Elimina el topbar redundante en Pedidos y evita duplicar la acción de actualización |
| 1.6 | Añade navegación móvil colapsable; usa Lucide Static 1.93.0 en el indicador del Resumen y corrige su nombre accesible |
| 1.7 | Aplica a Resumen el encabezado contextual de Pedidos, elimina el topbar redundante y unifica controles y paleta mediante tokens compartidos |
| 1.8 | Extiende la base visual a todos los módulos administrativos con una capa transversal posterior a los estilos históricos; normaliza encabezados, acciones, campos, tablas, tarjetas, estados, modales y topbar contextual |
| 1.9 | Refina Inventario con el encabezado y las acciones de Pedidos, filtros con indicador inferior, estados semánticos sin colores inline, controles de 40 px y reglas operativas documentadas |
| 2.0 | Unifica Inventario con los mismos componentes de Pedidos; corrige especificidad del encabezado transversal y declara stacks tipográficos disponibles, compartidos y verificables sin fuentes remotas |
| 2.1 | Unifica Envíos y cobertura con la jerarquía visual de Pedidos, botones compartidos y Lucide Static 1.93.0 |
| 2.2 | Unifica la tabla, badges, filtros, paginación y filas móviles de Municipios DANE con Pedidos |
| 2.3 | Corrige la especificidad y la cuadrícula de acciones de Municipios DANE: tres botones compactos, iguales y en una sola fila |
| 2.4 | Unifica Transportadoras con la jerarquía de Pedidos: tarjeta única, formulario de dos columnas, controles compartidos y adaptación a una columna en móvil |
| 2.5 | Unifica Empaques con Pedidos: tabla adaptable con etiquetas accesibles, cuatro acciones compactas y diálogo de dos columnas responsive |
| 2.6 | Corrige la cascada transversal: excluye `.orders-card` y `.orders-table` de estilos genéricos y centraliza los controles compartidos |
| 2.7 | Migra Seguimiento de pedidos al sistema visual compartido de Pedidos: tabla adaptable, estados semánticos, vacíos y controles de diálogo unificados |
| 2.8 | Migra Imprimir guías al sistema visual de Pedidos: dos listas independientes con tablas adaptables, estados y paginación compartidos, botones de impresión alineados |
| 2.9 | Migra Recaudos contra entrega al sistema visual de Pedidos: tabla adaptable, estados de carga/vacío/error, paginación, botones y formulario con tokens compartidos |
| 3.0 | Migra Conciliar liquidaciones de Wompi al sistema visual de Pedidos: tabla adaptable, diferencias, correcciones, estados y formularios compartidos |
| 3.1 | Migra Transacciones recientes al sistema visual de Pedidos: búsqueda, tabla móvil, badges semánticos, estados y paginación compartidos |
| 3.2 | Migra Facturación comercial y electrónica al sistema visual de Pedidos: búsqueda, tabla móvil, acciones, badges y estados independientes |
