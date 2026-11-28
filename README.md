# Caza el Bug

**Juégalo aquí: [ariveraandrea1-ctrl.github.io/caza-el-bug](https://ariveraandrea1-ctrl.github.io/caza-el-bug/)**

Caza el Bug es un juego de navegador en el que tienes que encontrar los errores escondidos en pantallas de apps inventadas: un banco, un carrito de compras, una app de citas, una red social y muchas más. Cada día se abre un reto nuevo, tienes un tiempo límite y, al final, el juego te muestra los bugs que se te escaparon y por qué cada uno es un error.

La idea salió de mi trabajo como QA. Encontrar bugs es algo que hago todos los días, y quería convertir esa forma de mirar las apps en un juego que cualquier persona pudiera disfrutar, sepa o no de tecnología.

## Cómo se juega

Al entrar ves una pantalla de una app y una breve descripción de cómo debería funcionar. Tocas donde creas que hay un error: si aciertas, el bug se marca en verde; si tocas donde no hay nada, pierdes 5 segundos. Si te atascas, puedes pedir una pista a cambio de 15 segundos.

Cuando terminas, el juego te muestra cada bug con su tipo (visual, lógica, validación, texto, seguridad o código) y una explicación corta. Puedes copiar tu resultado para compartirlo.

Hay 30 retos diarios ordenados en cinco niveles, de muy fácil a muy difícil, y una sección aparte con retos de código para quienes programan. Los retos se van desbloqueando uno por día.

## Qué tiene

- Reto del día que cambia a medianoche, con cuenta regresiva para el siguiente
- Tutorial para la primera vez que alguien juega
- Pistas, sonido y logros
- Racha de días seguidos, mejor tiempo y retos completados, guardados en el navegador
- Menú por niveles con los retos ya desbloqueados
- Juego completo en español y en inglés

## Cómo correrlo

No necesita instalar nada. Basta con abrir `index.html` en el navegador.

Si prefieres levantarlo con un servidor local:

```
python3 -m http.server 8000
```

y luego entrar a `http://localhost:8000`.

Los retos se desbloquean uno por día. Para probarlos todos de una vez, agrega `?todos` al final de la dirección, por ejemplo `ariveraandrea1-ctrl.github.io/caza-el-bug/?todos`.

## Cómo está organizado

```
index.html        la página del juego
css/estilos.css   los estilos
js/plataforma.js  la conexión con CrazyGames (solo se activa allá)
js/retos.js       el contenido: cada app falsa, sus bugs y sus explicaciones
js/retos-en.js    la traducción al inglés de los retos más nuevos
js/juego.js       la lógica: tiempo, aciertos, resultados, menú y ajustes
fonts/            las fuentes Inter y Archivo Black, incluidas para no depender de servicios externos
docs/             el plan de pruebas
tests/            las pruebas automáticas
```

Separé el contenido de la lógica para que agregar retos nuevos no implique tocar el funcionamiento del juego.

## Cómo agregar un reto

Los retos están en `js/retos.js`, dentro de la lista `NUEVOS`. Cada uno tiene:

- `id`, `name`, `lvl` (nivel) y `what` (qué tipo de app es)
- `desc`, la descripción de cómo debería funcionar la app
- `html`, la pantalla de la app, donde cada bug va marcado con `data-bug="nombre"`
- `bugs`, con el tipo de cada bug, su título y la explicación

Para que salga en el juego, el `id` también tiene que ir en la lista `SCHED` de `js/juego.js`, que define en qué orden se desbloquean.

Cuando diseño un reto sigo una regla: cada uno lleva al menos un bug gracioso, al menos uno visual y máximo uno de hacer cuentas, para que el juego no se vuelva un examen de matemáticas.

## Pruebas

El juego pasó por un proceso de QA antes de mostrarlo: casos de prueba, bugs encontrados y cómo se resolvieron, y los cambios que hice después de verlo en manos de otras personas. Todo está en [docs/plan-de-pruebas.md](docs/plan-de-pruebas.md), y los casos de prueba completos en [docs/Casos_de_Prueba_Caza_el_Bug_Andrea_Rivera.xlsx](docs/Casos_de_Prueba_Caza_el_Bug_Andrea_Rivera.xlsx).

También hay pruebas automáticas con Playwright y pytest que juegan los 31 retos y revisan las reglas principales:

```
pip install pytest playwright
playwright install chromium
pytest tests/
```

## Lo que sigue

- Ajustes según lo que digan las primeras personas que lo prueben
- Publicarlo en itch.io y en portales de juegos web como CrazyGames o Poki
- Una versión para equipos de QA y bootcamps, con retos propios

## Autora

Andrea Rivera Amador, QA Engineer en Medellín.
[LinkedIn](https://www.linkedin.com/in/andrea-rivera-qa)

Desarrollado con apoyo de Claude.
