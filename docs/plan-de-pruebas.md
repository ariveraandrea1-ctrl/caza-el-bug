# Plan de pruebas de Caza el Bug

Este documento resume cómo probé el juego antes de mostrárselo a otras personas, qué encontré y qué cambié a partir de eso. Como el juego trata justamente de encontrar bugs, me pareció lógico tratarlo como cualquier producto que pasa por QA.

## Qué se probó

- Que cada uno de los 31 retos se pueda completar y que el juego cuente bien los bugs encontrados.
- Las reglas del juego: tiempo límite, castigo de 5 segundos por tocar donde no hay bug, pistas de 15 segundos y fin por tiempo agotado.
- El tutorial que sale la primera vez.
- El reto del día, el desbloqueo de un reto nuevo cada día y la racha.
- El menú: reto de hoy, filtros por nivel, logros y ajustes.
- La hoja de resultados, el botón para copiar el resultado y la cuenta regresiva al siguiente reto.
- El cambio de idioma entre español e inglés.
- La lectura de cada pantalla en un celular pequeño (que nada importante quede cortado o tapado, salvo cuando eso es el bug).

Fuera de alcance por ahora: el ranking semanal (todavía no existe) y el funcionamiento dentro de itch.io, CrazyGames o Poki.

## Dónde se probó

| Entorno | Detalle |
| --- | --- |
| iPhone | Jugando todos los retos a mano |
| Mac | Chrome, Safari, Firefox y Opera, jugando todos los retos a mano |
| Android | Un celular de gama alta, jugando varios retos a mano |
| Android de gama baja (simulado) | Chrome con la CPU 6 veces más lenta y red 3G lenta: carga en unos 6 segundos y cada toque responde en 0,2 s o menos |
| Navegador simulado | Chrome con pantallas de celular (375 × 812 y 360 × 740) y marcos horizontales (907 × 510 y 1280 × 720) |
| Pruebas automáticas | Playwright con pytest, en la carpeta `tests/` |
| Personas | Amigas probando sin explicación previa (en curso) |

## Casos de prueba principales

El detalle completo de los casos (61 en total, con datos, pasos, resultado esperado y obtenido) está en [Casos_de_Prueba_Caza_el_Bug_Andrea_Rivera.xlsx](Casos_de_Prueba_Caza_el_Bug_Andrea_Rivera.xlsx), con el mismo formato que uso en mis otros proyectos. Aquí van los principales.

| ID | Caso | Resultado esperado | Estado |
| --- | --- | --- | --- |
| CP-01 | Tocar un bug | Se marca en verde y suma en el contador | Pasa |
| CP-02 | Tocar donde no hay bug | Resta 5 segundos y la pantalla se sacude | Pasa |
| CP-03 | Encontrar todos los bugs | Aparece "¡Los cazaste todos!" con el tiempo | Pasa |
| CP-04 | Dejar que se acabe el tiempo | Aparece "Se acabó el tiempo" y se marcan en rojo los bugs no encontrados | Pasa |
| CP-05 | Pedir una pista | Un bug parpadea y se restan 15 segundos | Pasa |
| CP-06 | Abrir el menú en plena partida | El tiempo se pausa y sigue al cerrar | Pasa |
| CP-07 | Abrir el menú desde los resultados | El menú se abre encima de los resultados | Pasa |
| CP-08 | Primera visita | Empieza por el tutorial y después ofrece el reto del día | Pasa |
| CP-09 | Retos futuros | Solo aparecen los desbloqueados y se avisa cuántos faltan | Pasa |
| CP-10 | Jugar el reto del día dos días seguidos | La racha sube a 2 | Pendiente (se verifica mañana) |
| CP-11 | Cambiar a inglés | Cambian la interfaz y todos los retos | Pasa (automatizado) |
| CP-12 | Copiar resultado | Copia los cuadritos, el tiempo y el enlace al juego; en el reto del día también el número y la racha | Pasa |
| CP-13 | Jugar cada uno de los 31 retos | Todos los bugs se pueden tocar y el conteo es correcto | Pasa (automatizado) |

## Bugs encontrados y cómo se resolvieron

| ID | Bug | Severidad | Cómo se encontró | Solución |
| --- | --- | --- | --- | --- |
| B-01 | En el celular las reglas quedaban debajo del teléfono y casi nadie las veía | Alta | Probando en mi iPhone | Se movieron al recuadro de inicio, antes de "Empezar" |
| B-02 | Desde la hoja de resultados no había forma de abrir el menú | Alta | Probando en mi iPhone | Botón de menú en los resultados, y el menú se abre por encima |
| B-03 | Con el menú abierto el tiempo seguía corriendo | Media | Al corregir B-02 | El tiempo se pausa mientras el menú está abierto |
| B-04 | La vibración estaba activada pero el celular no vibraba | Media | Probando en mi iPhone | El navegador bloquea la vibración dentro de marcos y Safari no la permite. El juego ahora revisa si puede vibrar y, si no, oculta esa opción |
| B-05 | Al cerrar los resultados no se podía volver a verlos | Media | Pruebas en navegador | Botón "Ver resultados" debajo del teléfono |
| B-06 | En el reto del banco el botón no se veía cortado, así que el bug no existía en pantalla | Media | Revisión de capturas | Se ajustó el ancho del botón para que el texto sí se corte |
| B-07 | El código de CodeLab salía con líneas en blanco y cortado por la derecha | Media | Revisión de capturas | Se corrigió el espaciado y el tamaño de la letra |
| B-08 | El escudo de un equipo en La Polla no se veía | Baja | Revisión de capturas | La imagen se encogía hasta desaparecer; se fijó su tamaño |
| B-09 | El inicio decía "Una carrito de compras" | Baja | Pruebas en navegador | Cada reto tiene ahora su propio artículo (un/una) |
| B-10 | El subtítulo del tutorial decía "Tutorial · Tutorial" | Baja | Pruebas en navegador | Se muestra una sola vez |
| B-11 | Al cambiar de idioma, el reto en pantalla seguía en el idioma anterior | Baja | Pruebas en navegador | El reto se recarga al cambiar de idioma |
| B-12 | En MoneyView la fecha "30 feb" quedaba pegada al nombre del movimiento | Baja | Revisión de capturas | La fecha va en su propia línea |
| B-13 | En el menú, los retos sin jugar se veían como deshabilitados | Baja | Revisión de capturas | Se quitó la transparencia y se usa un borde gris |
| B-14 | En el menú nuevo el nombre de un reto completado salía en verde | Baja | Revisión de capturas | Dos estilos tenían el mismo nombre; se renombró uno |
| B-15 | En los marcos horizontales 16:9 de los portales el teléfono no cabía y había que hacer scroll | Alta | Revisión de los requisitos de CrazyGames | En pantallas horizontales el título va a la izquierda y el teléfono se encoge para caber completo |

## Cambios por experiencia de uso

Además de los bugs, hubo cosas que funcionaban pero no se sentían bien:

- **Modo QA.** Al encontrar un bug había que clasificarlo (visual, lógica, validación...). Las primeras personas que lo probaron se confundieron, así que lo retiré por ahora. Las etiquetas de tipo siguen apareciendo al final, solo como información.
- **Demasiadas cuentas.** Varios retos pedían sumar o calcular, y eso cansa en el celular. Desde entonces cada reto sigue una regla: al menos un bug gracioso, al menos uno visual y máximo uno de hacer cuentas.
- **Menú muy largo.** Con 30 retos la lista no terminaba. Se rediseñó con el reto de hoy arriba, filtros por nivel y tarjetas en dos columnas.
- **Descripción de cada app.** Sin saber cómo debe funcionar una app, no hay forma de saber qué está mal. Cada reto muestra ahora una descripción corta antes de empezar.
- **Botón de tutorial.** Además de salir la primera vez, se puede volver a ver desde el inicio de cada reto.
- **Revisión de contenido para CrazyGames (PEGI-12).** Nada pasaba de PEGI-12, pero el reto de pronósticos de fútbol se llamaba "La Polla", que en España es una grosería, y usaba equipos reales con puntos mal calculados. Se renombró a Pronostigol, con equipos inventados, y en Urban Rutas se quitaron las marcas Mazda y Visa.
- **Sonidos.** Una de las personas que lo probó sugirió que acertar se sintiera más satisfactorio y fallar diera ganas de no repetirlo. Ahora acertar suena como un bug aplastado, cada acierto seguido suena un poco más agudo y fallar suena como un fallo de sistema que corta esa racha.
- **Compartir el resultado.** El texto copiado no llevaba el enlace, así que quien lo veía no tenía cómo entrar a jugar. Ahora lleva el enlace y, en el reto del día, el número del reto y la racha, para que se pueda comparar como en Wordle.
- **Ícono para la pantalla de inicio.** Al agregarlo al inicio del celular salía un cuadro negro con una letra. Ahora tiene su propio ícono y se abre en pantalla completa.
- **Idioma a la vista.** El idioma solo se podía cambiar desde el menú, y alguien que no entiende el idioma en que abre el juego difícilmente lo va a encontrar ahí. Ahora hay un botón ES | EN arriba, al lado del menú. Se bloquea durante un reto para no cambiar el idioma con la pantalla a medias.
- **La O que parece un cero.** En Percha el precio dice $89.9O0. Al principio dudé si era injusto, pero se queda: es el tipo de error que se pasa por alto en la vida real.

## Pruebas automáticas

En `tests/test_retos.py` hay 36 pruebas con Playwright y pytest que:

- juegan los 31 retos y el tutorial tocando todos los bugs, y revisan que el conteo final sea correcto;
- revisan que tocar fuera de un bug reste tiempo;
- revisan que el menú pause el tiempo y que se pueda abrir desde los resultados;
- juegan todos los retos en inglés para comprobar que estén traducidos;
- fallan si aparece cualquier error de JavaScript en la página.

Para correrlas:

```
pip install pytest playwright
playwright install chromium
pytest tests/
```

## Pendientes

- Recoger los comentarios de las personas que lo están probando y ajustar los bugs que resulten muy fáciles o muy escondidos.
- Repetir estas pruebas dentro de itch.io y de los portales cuando el juego se publique allí.
