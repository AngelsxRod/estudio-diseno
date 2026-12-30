---
name: rebranding
description: Guía un rebranding o el rediseño de un logo o identidad que ya existe, desde el diagnóstico hasta el sistema visual y el plan de cambio. Úsala cuando el usuario quiera renovar, modernizar, refrescar o cambiar la imagen de una marca, diga que su logo se ve viejo, pregunte qué conservar, o pida un antes y después. Para una marca sin identidad previa, usa nueva-marca.
---

# Rebranding

El riesgo principal no es quedarse corto: es borrar lo que la gente usa para reconocer la marca. Primero se averigua qué conservar; después se diseña con toda la ambición sobre lo demás.

Registra antes la marca actual con `nueva-marca`: su identidad vigente es el «antes». Guarda copia de `MARCA.md`, `marca.css` y `logos/` en `referencia/antes/` sin modificarla.

## 1. Diagnosticar

Averigua qué cambió en el negocio, qué problema concreto se quiere resolver y dónde se nota. Pregunta solo lo que no se pueda deducir. Después elige y justifica el tamaño del cambio:

| Tamaño | Cuándo | Qué se toca |
| --- | --- | --- |
| **Afinar** | Se reconoce bien, pero falla en pantalla, en pequeño o por inconsistencia | Se redibuja y se ordena; nadie debería notar un corte |
| **Renovar** | El negocio creció o cambió de público y conserva su esencia | Sistema nuevo alrededor de los activos fuertes |
| **Refundar** | Otro nombre, fusión, mala reputación o un negocio distinto | Todo, con un puente explícito desde lo anterior |

Si el problema es de producto, servicio o precio, dilo: un logo no lo arregla. Que el dueño esté aburrido de su marca tampoco es un motivo; sus clientes la ven mucho menos que él.

## 2. Inventariar los activos

Lista todo lo que identifica a la marca sin leer el nombre: color, forma, símbolo, letra, personaje, empaque, frase, sonido, forma de fotografiar. Clasifica cada uno según **fama** (cuánta gente lo asocia a la marca) y **exclusividad** (si evoca solo a esta):

| | Exclusivo | Compartido con la competencia |
| --- | --- | --- |
| **Conocido** | Conservar y usar más | Volverlo propio con una ejecución particular |
| **Poco conocido** | Oportunidad: hacerlo crecer | Soltar |

Compara con cinco competidores reales puestos lado a lado. Sin una encuesta, la clasificación es hipótesis: escríbelo así. Para medirla, el usuario puede mostrar cada elemento sin el nombre a unos 20 clientes y preguntar «¿de qué marca es?». No sirve preguntar si les gusta: la gente premia lo nuevo y no es consciente de lo que usa para reconocer.

**No sigas a los bocetos sin que el usuario apruebe qué se conserva.**

## 3. Definir el cambio

En media página, dentro de `referencia/rebranding.md`:

- **De → a:** tres pares concretos. «De taller que arregla a taller que enseña».
- **La idea:** una frase que explique la marca y que pueda convertirse en forma.
- **Tensión:** dos cualidades que casi se contradicen («precisa y ruidosa»). De ahí sale el carácter.
- **Se conserva, se transforma, se suelta.**

Queda abierta: si al dibujar aparece una idea mejor, vuelve y corrígela.

## 4. Proponer tres rutas

Usa `direccion-de-arte` para abrirlas. Deben diferir en la idea, no en el color, y cubrir distancias distintas: una cercana a lo actual, una intermedia y una que vaya más lejos de lo que el usuario pidió. Cada una es una pieza `horizontal` de tres láminas:

1. La idea en una frase y el logo grande.
2. El sistema: color, letra, y el gesto propio en acción.
3. La marca en tres usos reales de este negocio, los que más se ven.

Muéstralas con lo que conserva cada una, su riesgo y tu recomendación. Un logo suelto sobre blanco no se puede juzgar.

## 5. Construir el sistema

- **Logo:** `references/logo.md`. Pasa `npm run probar-logo` y corrige lo que falle.
- **Constantes y variables:** define qué no cambia nunca (para reconocerse) y qué cambia según la pieza (para no aburrir). El sistema puede apoyarse en una forma que se combina o en una **transformación** que se aplica a todo, como cortar, inclinar o repetir. Si solo cambia el color de fondo, no es un sistema.
- **Prueba sin logo:** tapa el logo en tres piezas distintas. ¿Siguen siendo de la marca?
- **Prueba de esfuerzo:** aplícalo a lo más difícil: un título muy largo, una foto mala de celular, una historia de último minuto, un sello de una tinta. Un sistema que solo funciona en la presentación no sirve.

## 6. Entregar

Actualiza `MARCA.md`, `marca.css` y `logos/`, y crea la pieza `rebranding` con: por qué se cambia, antes y después a la misma escala, qué se conservó, el sistema y aplicaciones. En `referencia/rebranding.md` agrega el plan:

- Lista de todos los lugares donde vive la marca, en orden de cambio: lo digital primero, lo impreso al agotarse y lo costoso al final.
- Fecha en que deja de usarse lo anterior, para que no convivan años.
- Cómo se cuenta: qué cambia, qué sigue igual y por qué, en palabras del cliente.

Recuerda al usuario que un registro de marca exige una búsqueda de antecedentes y un abogado: no afirmes que un nombre o logo está libre. En `references/casos.md` hay casos reales para argumentar.
