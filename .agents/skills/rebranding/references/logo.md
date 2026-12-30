# Dibujar el logo

## Buscar la forma

1. Escribe el nombre en cinco fuentes muy distintas con `npm run trazar` y míralo como dibujo: qué letras se repiten, cuáles se parecen, qué huecos forman, dónde caen las tildes. La particularidad suele estar ya en el nombre.
2. Elige **un** gesto que diga la idea: un corte, una unión, una letra que hace algo, un ritmo. Uno solo.
3. Dibuja diez variaciones de ese gesto en una lámina, en negro y del mismo tamaño. Las tres primeras suelen ser las obvias.
4. ¿Hace falta un símbolo? Solo si el nombre es largo o la marca vive en espacios pequeños. Un nombre bien dibujado basta muchas veces.

Evita las salidas gastadas: hoja para lo ecológico, foco para ideas, globo para lo global, engranaje para lo técnico, iniciales dentro de un círculo, arco bajo el nombre.

## Ajustar

- Iguala a ojo, no por número: las curvas sobresalen un poco de la línea; los horizontales van más finos que los verticales; el triángulo necesita correrse para verse centrado.
- Espacia por superficie blanca, no por distancia. Voltéalo de cabeza para verlo como forma.
- Junta o separa con decisión: un hueco muy fino se tapa al imprimir o al reducir. Como guía, ningún hueco menor a la mitad del trazo más delgado.
- Limpia el SVG: pocos nodos, formas unidas, sin texto editable ni filtros, `viewBox` ajustado.

## Probar

`npm run probar-logo -- <logo.svg> "<fondo claro>" "<fondo oscuro>"` y mira la lámina:

| Prueba | Falla si |
| --- | --- |
| 24 y 16 px | Los cortes finos se empastan: menos cortes y más anchos, o una versión reducida |
| Una tinta | Dependía del color o de un degradado, o un detalle de otro color se vuelve mancha: dibuja una versión con ese detalle calado |
| De reojo | La silueta podría ser de cualquiera |
| De cabeza | Aparece una lectura indeseada |
| Sello o bordado | Se cierran los huecos |
| Círculo de perfil | Queda diminuto: necesita símbolo o inicial |

Falta lo que no se puede automatizar: ponlo junto a los logos de cinco competidores, busca parecidos con imágenes inversas y pídele a alguien que lo dibuje de memoria un día después.

## Entregar

En `logos/`: principal, reducido, una tinta positivo y negativo en SVG, y PNG de 2000 px con `exportar --transparente`. Zona de respeto medida con una parte del propio logo y tamaño mínimo en px y mm.
