# Sistema de diseño de onlike.ar

Describe cómo están hechas las páginas hoy (noviembre de 2026). El criterio que manda sobre todos los demás es que el texto se lea: contraste sólido, tamaño suficiente y aire medido. El diseño lo decide Laura. Si un pedido o una herramienta, por ejemplo una skill de frontend, propone cambiar algo de esto, avisar antes y no aplicarlo sin su OK.

Para una página nueva, copiar la estructura de la nota más reciente (`informacion-turistica-infraestructura-destino.html`) en lugar de diseñar desde cero.

## Colores

| Uso | Color |
|---|---|
| Fondo oscuro principal: portada de cada nota y secciones oscuras | navy `#131625` |
| Fondo profundo y pie | `#0b0d18` |
| Fondos claros: cuerpo de las notas y secciones claras | blanco `#FFFFFF` y gris claro `#F4F4F0` |
| Texto sobre fondo claro | tinta `#1F1F2E` |
| Lima | `#C8FF00`. Botón principal, filete izquierdo de 3px en destacados y cajas de cierre, y el dato principal o positivo de un gráfico |
| Violeta | `#8E51B9`. Links, notas al pie y números sobre fondo claro |
| Lavanda | `#A08AE5`. Links, números y etiquetas sobre fondo oscuro |
| Magenta | `#FF3EBE`. El dato negativo o ausente dentro de un gráfico y las posdatas de las notas. También el degradé de violeta a magenta de los círculos de la lista «En qué situaciones te puedo ayudar» en `turismo.html` (pedido por Laura el 26 de noviembre de 2026); no se repite en otras listas. También el acento de `diagnosticotur.html` y el botón del Test Turismo en `links.html` |
| Verde | `#25D366`. Solo el botón flotante de WhatsApp |

No se usan secciones enteras en lima ni en violeta.

## Texto sin transparencias

El texto va siempre en un color sólido. Nada de `rgba` ni de `opacity` en las letras: un texto a medio tono se borra en un celular a plena luz.

| Token | Hex | Sobre | Contraste | Para qué |
|---|---|---|---|---|
| `--texto-1` | `#ECEEF6` | navy | 15,5:1 | Titulares y cuerpo sobre oscuro |
| `--texto-2` | `#D7DAE4` | navy | 12,9:1 | Bajadas y apoyos sobre oscuro |
| `--texto-3` | `#AEB3C3` | navy | 8,6:1 | Fuentes, pies y metadata sobre oscuro |
| `--ink` | `#1F1F2E` | blanco | 16,2:1 | Titulares y cuerpo sobre claro |
| `--tinta-2` | `#3A3B48` | blanco | 11,1:1 | Texto secundario sobre claro |
| `--tinta-3` | `#4A4B59` | blanco | 8,6:1 | Fuentes, pies y metadata sobre claro |

Son grises con una pizca de azul, de la familia del navy. Ningún texto baja de 8:1.

**Ni blanco puro ni negro puro.** El texto sobre oscuro va en `#ECEEF6`, no en `#FFFFFF`: el blanco puro sobre navy florece y cansa la vista. El texto sobre claro va en `#1F1F2E`. El `#FFFFFF` queda solo para fondos. Para dar énfasis se usa el peso, no el brillo.

Los tokens `--texto-1`, `--texto-2`, `--texto-3`, `--ink`, `--tinta-2` y `--tinta-3` tienen que estar definidos en el `:root` de cada página. Un `var()` que apunta a un token inexistente no falla: hereda en silencio, y el texto termina del color equivocado.

## Tipografía

Outfit, una sola familia. **Ocho tamaños, tres pesos, cinco interlineados.** Todo lo que se escriba sale de acá; un valor que no esté en estas tablas no entra.

### Los ocho tamaños

Escala de razón 1,25. Cada paso se distingue del anterior sin tener que mirar dos veces.

| rem | px | Para qué |
|---|---|---|
| 0.875 | 14 | Menú, pie de página y llamadas de nota al pie. Nada del contenido |
| 1 | 16 | Texto secundario, descripciones de tarjeta, metadata, epígrafes y fuentes de gráfico |
| **1.125** | **18** | **Cuerpo de nota y bajada (la bajada en 300). El tamaño por defecto** |
| 1.375 | 22 | Frase destacada, h3 |
| 1.75 | 28 | h3 de página de servicio, encabezados de grupo |
| 2.25 | 36 | h2 |
| 2.75 | 44 | Titular de nota y títulos de sección de la home |
| 4.5 | 72 | Sin uso desde noviembre de 2026 (era el titular de la home) |

### Los titulares responsivos

Cuatro roles, y nada más. Cada uno va entre dos pasos de la escala.

| Rol | clamp | Rango |
|---|---|---|
| Titular de la home, de página de servicio y de la página Notas | `clamp(2.25rem, 4.8vw, 3.5rem)` | 36–56px |
| Titular de nota y títulos de sección de la home y de las páginas de servicio | `clamp(1.75rem, 3.6vw, 2.75rem)` | 28–44px |
| h2 de notas y título del cierre de las notas | `clamp(1.75rem, 3vw, 2.25rem)` | 28–36px |
| h3 y frase destacada | `clamp(1.375rem, 2.2vw, 1.75rem)` | 22–28px |

Una página que inventa su propio `clamp()` rompe la escala: con 34 declaraciones distintas, el sitio llegó a mostrar 19 tamaños donde el CSS declaraba 8.

### Los tres pesos

| Peso | Para qué |
|---|---|
| 300 | La parte fina del titular, y la bajada |
| 400 | Todo el cuerpo |
| 700 | Títulos, botones, etiquetas y la parte gruesa del titular |

No se usan 500, 600 ni 900. En Outfit, 500 contra 400 y 600 contra 700 casi no se distinguen: dos pesos que no se diferencian no marcan jerarquía, solo ensucian.

### Los cinco interlineados

Atados al tamaño. Cuanto más grande la letra, más cerrado el interlineado.

| Tamaño | Interlineado |
|---|---|
| 14–16px | 1.5 |
| 18px | 1.6 |
| 22–24px | 1.45 |
| 28–36px | 1.2 |
| 44px y más | 1.05 |

### Reglas

- Ningún texto de lectura por debajo de 0.875rem (14px).
- Nunca una palabra pintada de otro color ni en cursiva dentro de un titular. Excepción, pedida por Laura (26 de noviembre de 2026, actualizada el 7 de diciembre de 2026): en `geo-site.html`, «sitio web» va resaltado en el titular con un bloque lima de altura completa y tinta encima, como un marcador. Un solo resaltado por titular.
- **Un título se lee como título.** Más grande que el texto que encabeza, nunca igual ni menor. Los pisos: h2 desde 1,6 veces el cuerpo, h3 desde 1,25, h4 desde 1,12. Una pregunta de preguntas frecuentes que se ve igual que su respuesta no funciona como pregunta. Excepción pedida por Laura el 26 de noviembre de 2026: en las preguntas frecuentes de la home, la página del sitio web y Turismo, la pregunta va en 18px y 700 y la respuesta en 16px y 400; el peso las distingue.
- **Largo de línea entre 60 y 80 caracteres.** Si una columna pasa de 80, se agranda la letra o se limita el ancho con `max-width` en `ch`, no en píxeles.
- El titular de la home lleva dos líneas en 300 y la tercera en 700, con el punto final en lima. Es un ritmo que atraviesa el titular entero, no una palabra resaltada.

## Aire

Grilla de nueve pasos, la misma que usa el design system para las piezas. Márgenes, padding y gap salen de acá.

`0.25 · 0.5 · 0.75 · 1 · 1.5 · 2 · 3 · 4 · 6` rem — es decir 4, 8, 12, 16, 24, 32, 48, 64 y 96px.

- Padding de sección: entre 3 y 4rem. Por encima de 5rem la página se siente vacía y obliga a scrollear de más.
- El aire separa bloques distintos. Entre cosas que van juntas, el hueco es chico.

## Las etiquetas de grupo van resaltadas

En la lista de servicios de la home, cada etiqueta de grupo va sobre un bloque lima con tinta encima (13,7:1), radio de 2px, en 28px. El resaltado es el formato de la etiqueta de grupo: marca dónde empieza cada bloque de servicios.

Los grupos son "Para negocios turísticos", "Para destinos, municipios y cámaras" y "Para cualquier negocio".

## La barra de arriba

Igual en todas las páginas: fondo blanco al 98% con desenfoque, links en 14px peso 400 con espaciado de 0.06em, y el botón "Escribime" en navy.

## El botón de WhatsApp

Verde `#25D366` con texto y ícono en tinta `#1F1F2E`: 8,2:1. El texto blanco sobre ese verde da 1,7:1 y no se lee. Se conserva el verde porque es el que la gente reconoce; lo que cambia es el texto.

## Estructura de una nota

1. Encabezado fijo blanco con logo y menú, igual en todas las páginas, y botón "Escribime" a WhatsApp.
2. Portada navy en columna angosta de 820px: titular, bajada y datos de la nota (autora y fecha).
3. Cuerpo sobre fondo blanco en la misma columna: subtítulos, párrafos, figuras, tablas y destacados.
4. Caja de cierre en gris claro con filete lima, notas al pie numeradas con ancla de ida y vuelta, y firma "Acerca de mí" con foto y redes.
5. Sección navy con botón lima y botones de borde.
6. Pie en `#0b0d18`.

Botones y cajas con radio de 2px. En celular, margen lateral de 1.5rem y sin scroll horizontal.

## Gráficos

- SVG embebido en el HTML, con `<title>` y `<desc>` completos y la fuente Outfit.
- Panel navy. `viewBox` de 640 de ancho en las notas nuevas y de 720 en las anteriores; esquinas de 2px en las nuevas y de 10px en las anteriores.
- Titular con dos pesos (200 y 700), subtítulo en 300 sobre `--texto-3`, filas con el rótulo a la izquierda y el valor a la derecha, y líneas separadoras en blanco al 10%. Las líneas y los bordes sí pueden llevar transparencia; el texto no.
- Colores de datos: lima para lo principal o positivo, lavanda para lo intermedio o neutro, magenta para lo negativo o ausente. Los gráficos de datos neutros de las notas nuevas usan lavanda y violeta.
- La fuente y el límite del dato van en el pie del gráfico o en el `figcaption`. Un dato no se muestra con más precisión que la de su fuente.
- Referencia: los gráficos de `que-contesta-la-ia-sobre-el-turismo-en-eldorado.html`.

## Animación

- Como máximo una animación por página, y solo en páginas de servicio.
- Tiene que mostrar la idea del servicio. Si es decoración, no va.
- Se hace en SVG con animación por código, sin texto adentro: el texto queda en el HTML.
- Se detiene con `prefers-reduced-motion` y muestra una pose fija que se entienda sola.
- Nada de textos que aparecen al hacer scroll ni efectos en cada tarjeta.
- Referencia: el viajero con la valija en `como-te-ve-un-viajero.html`.
- `geo-site.html` no lleva animación: el chat de ejemplo del hero se retiró el 26 de noviembre de 2026, por decisión de Laura.
- En `geo-site.html`, para que dos secciones oscuras no se confundan, «Lo que te llevás» va sobre fondo blanco con tarjetas en gris claro `#F4F4F0`. La secuencia de fondos es: navy (hero), blanco, gris claro, navy, blanco, gris claro, blanco, navy.

## Contenido fijo

- Trayectoria: más de veinte años en el sector turístico; los últimos quince, también como docente (desde 2011).
- Licenciada en Turismo por la Universidad Nacional de Misiones, 2007.
- Las credenciales aparecen una sola vez por página.
- Sin minutos, tiempos de lectura ni estimaciones de duración.
- Teléfono en los datos estructurados: `+543751566488`.
- El párrafo marcado como "Quick Answer" en el index no se modifica sin revisar GEO.

## Antes de publicar

- Foco visible para teclado (`:focus-visible`) y respeto de `prefers-reduced-motion`.
- La foto principal sin `loading="lazy"`.
- Probar en celular.
- Ningún texto con `rgba` ni `opacity`: todo sólido, con los tokens de arriba.
- Ningún título más chico que el texto que encabeza.
- Misma barra de menú y mismo pie que el resto.
- `<title>` de hasta 60 caracteres y descripción de 120 a 155.
- Sumar la página al `sitemap.xml` y, si es una nota, al muro de `notas.html` con su tarjeta (ver «El muro de notas») y a `llms.txt`, con su imagen de 1200 × 630 en `assets/`.

## Etiquetas, pastillas y mayúsculas

Se retiraron el 26 de noviembre de 2026, por decisión de Laura: no se usan etiquetas pequeñas en mayúsculas con espaciado, ni pastillas redondeadas, ni chips de credenciales. Tampoco rótulos en mayúsculas dentro de los gráficos: van en minúscula, sin espaciado. Las siglas (INDEC, ANAC) se escriben como siglas. Las únicas excepciones son el menú de arriba y la etiqueta «¿Es para vos?» del hero de `geo-site.html`, en mayúsculas con 0.06em de espaciado, como el menú. Laura la pidió así el 26 de noviembre de 2026.

## Aire en las notas

- Entre el menú y el titular de la portada: 6rem de padding arriba, que con el menú fijo deja unos 27px en escritorio y 35px en celular. Igual en todas las notas y en la página Notas.
- Entre la portada y el cuerpo: 2rem abajo de la portada y 2rem arriba del cuerpo.

## El muro de notas

La página Notas es un muro de tarjetas, por decisión de Laura del 16 de diciembre de 2026. **Cada nota nueva se entrega con su tarjeta.** Laura aprueba las dos juntas.

### Qué lleva la tarjeta

En este orden, y nada más:

1. **Imagen:** un dibujo o una foto.
2. **Título:** el mismo de la nota, completo.
3. **Rótulo, solo si hace falta:** una línea corta cuando el título no dice de qué trata la nota. Hoy lo lleva una sola: «Qué te llevás de una auditoría».
4. **Fecha de publicación:** chica, en gris, debajo del título. Formato «16 dic 2026». Si salió en otro medio: «2 nov 2026, en Entorno Turístico».

La fecha es la del día en que se publica, la misma que figura en la nota. No se cambia cuando la nota se actualiza.

### Cómo se ordenan

- De la más nueva a la más vieja. La tarjeta nueva entra primera.
- Cada tarjeta lleva uno o más filtros: negocio turístico, destino, datos del sector.

### ¿Dibujo o foto?

**El dibujo es lo habitual.** La foto entra solo si cumple las tres:

- Muestra el lugar o el tema de la nota.
- Es propia y se sabe de cuándo es.
- **Es anterior a la nota.** Una nota de agosto no lleva una foto de noviembre.

La foto se enlaza con la ruta corta (`assets/foto.webp`), sin `https://onlike.ar/` y sin `loading="lazy"`. Con la dirección completa, la vista previa la busca en la web publicada, donde todavía no está, y el navegador guarda ese error por un año.

Como mucho, una foto cada cuatro tarjetas. Lleva descripción para quien no la puede ver: quién está, dónde y qué se ve.

### Cómo es el dibujo

- **Un solo objeto que muestra la idea de la nota**, del mundo de los viajes o de la vida diaria. Ejemplos: el celular tapado por el pasto (nadie usa la app), el buzón con telarañas (no llegan consultas), el cartel al que le falta una flecha (la ciudad que la IA no nombra).
- Se entiende sin leer el título. Si hay que explicarlo, se busca otro objeto.
- Sin texto, salvo el de un cartel que lo tendría en la realidad («hotel») o una sola letra que es la idea (la «i» de información).
- Sin robots, cerebros, circuitos, 3D brillante ni logos de otras empresas.
- No repite el objeto de otra nota.
- Dibujado en SVG, en un cuadro de 120 × 120, apoyado abajo.

### Estilo «Objeto con idea»

Elegido por Laura el 16 de diciembre de 2026. Lo llevan todas las tarjetas dibujadas del muro y las que se sumen.

- **Un objeto grande:** ocupa entre la mitad y dos tercios del cuadro. Si aparece una persona, es chica y sin rasgos, para dar escala.
- **Luz de arriba a la izquierda, siempre la misma.** La cara izquierda del objeto va en un tono más claro y la derecha en uno más oscuro. Un filete de brillo en el borde iluminado, en lila claro o blanco roto.
- **Sombra dura hacia abajo a la derecha:** una copia del contorno, corrida, en un tono más oscuro que el fondo. Sin desenfoque. Sobre una superficie (un mostrador, el piso), la sombra se dibuja sobre esa superficie.
- **Grano fino sobre el dibujo:** un filtro `feTurbulence` dentro del SVG, con id propio por tarjeta (`grano-` y el objeto). El fondo de la tarjeta queda liso.
- Formas geométricas simples, con la misma curva en las esquinas. Sin contornos negros ni degradés.
- Prueba final: achicar la tarjeta a 160 px de ancho. Si la idea no se entiende, se saca un elemento.

Tonos para luces y sombras, de la misma familia: `#B4A2E6` (cara oscura del lila claro), `#7F69CC` y `#7A62C6` (sombra sobre lavanda), `#6E57B8` y `#5E4BA8` (cara oscura del violeta y juntas), `#7A42A6` (cara oscura del violeta), `#1E1B40` (sombra sobre violeta noche), `#0B0D18` (sombra sobre navy), `#9FCB00` (sombra sobre lima).

El filtro de grano, igual en todas:

```html
<filter id="grano-OBJETO" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7" result="r"/><feColorMatrix in="r" values="0 0 0 0 .07 0 0 0 0 .08 0 0 0 0 .15 1.6 0 0 0 -.75" result="p"/><feComposite in="p" in2="SourceGraphic" operator="in" result="g"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="g"/></feMerge></filter>
```

### Colores

| Parte | Colores |
|---|---|
| Fondo de la tarjeta | navy `#131625`, violeta noche `#2E2A5C` o lavanda `#A08AE5` |
| Fondo especial | lima `#C8FF00`, en una sola tarjeta cada doce |
| Dibujo | violeta `#8E51B9`, lavanda `#A08AE5`, lila claro `#D9CCF5`, blanco roto `#ECEEF6`, navy `#131625`, y los tonos de luz y sombra del estilo «Objeto con idea» |
| Acento | lima `#C8FF00`, en un solo detalle |
| Algo que baja o falta | magenta `#FF3EBE` |

- Dos tarjetas seguidas no llevan el mismo fondo.
- Ninguna parte del dibujo lleva el color del fondo: se pierde.

### Tamaños

- Alto de la imagen según el dibujo: de 0,9 a 1,25 veces el ancho. Las fotos, 1,25. La variación es lo que hace que parezca un muro y no una planilla.
- Título en 22 px (18 en el celular), peso 700 e interlineado 1.25, más cerrado que el de un h3 porque la columna es angosta. Rótulo y fecha en 16 px.
- Cuatro columnas en la compu, dos en el celular.
- Sin efectos en las tarjetas: al pasar el mouse solo se subraya el título.

### Paso a paso para una nota nueva

1. Proponer a Laura tres objetos para el dibujo, en una línea cada uno. Ella elige.
2. Dibujarlo y armar la tarjeta.
3. Ponerla primera en el muro (`#muro`, en `notas.html`), con sus filtros, y sumar la nota a los datos estructurados de la página (`blogPost`), con su bajada en `description`.
4. Correr `node --test tests/muro-notas.test.mjs`: avisa si falta una tarjeta, si la fecha no coincide o si se repite un fondo.
5. Mirar el muro completo, en compu y en celular: que no se repita el fondo y que el dibujo se distinga.
6. Mostrársela a Laura junto con la nota.
7. Con su OK, publicar las dos a la vez.

### La tarjeta en código

```html
<article class="pin" data-g="des neg">
  <a href="https://onlike.ar/NOTA.html">
    <div class="tapa" style="aspect-ratio:1/1.1;background:#2E2A5C">
      <svg viewBox="0 0 120 120" aria-hidden="true">…</svg>
    </div>
    <h2>Título de la nota</h2>
    <p class="rotulo">Solo si el título no dice el tema</p>
    <p class="fecha"><time datetime="2026-12-16">16 dic 2026</time></p>
  </a>
</article>
```

Filtros en `data-g`: `neg` negocio turístico, `des` destino, `dat` datos del sector.

Las tarjetas van escritas en el HTML de la página, no generadas al cargar, para que las lean Google y las IA.
