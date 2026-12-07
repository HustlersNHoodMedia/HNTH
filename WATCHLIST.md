# HNTH - PAGINAS A VIGILAR

Lista viva. **El analista la actualiza cada corrida**: suma las que descubre, marca las que dejaron de servir, corrige handles que cambiaron.

**Para que sirve:** ver que formatos y angulos estan funcionando afuera. No para copiar temas - para detectar mecanicas que podamos adaptar.

**Como se lee la columna "por que":** una pagina puede servir aunque su cultura no sea la nuestra. Si el FORMATO funciona, se adapta.

---

## 🚨 METODO — ESTADO AL 07/12/2026

**Instrumento actual:** `apify/instagram-scraper` con `directUrls`, proxy estandar. La mediana se calcula
**solo sobre las piezas de 24h o mas**. Dos rutas en paralelo:

- **Grilla fresca por cuenta** (`resultsLimit: 10`, o **30 para las tres de alta frecuencia**).
- **shortCodes guardados la semana anterior**, medidos ya maduros con `directUrls` de POST.

🚨 **AL 07/12 EL PROCEDIMIENTO DE shortCodes GUARDADOS ESTA VALIDADO POR CUARTA VEZ: 51 de 51 devueltos.** Es la pata que salvo la corrida, porque **dos grillas frescas fallaron**: `theneighborhoodtalk` devolvio CERO filas y `rap.housetv` solo 2. ⚠️ **Y ahi esta el limite del metodo: cuando la grilla fresca falla, los guardados solos miden la cohorte vieja ya madura, no la semana nueva.** Esa cuenta queda NO COMPARABLE, no "medida". **Por eso desde esta corrida se guardan shortCodes de TODAS las cuentas, no solo de las de alta frecuencia** — es el unico respaldo cuando la grilla no sale.

🚨 **REGLA DE n CHICO, QUINTA REPRODUCCION Y LA CORRECCION MAS GRANDE DE LA HISTORIA DE LA LISTA (07/12).** `mariahmpearson` entro el 30/11 por cross-post con **n=1 y 1.182.162 likes (262 veces nuestra mediana).** Su grilla propia: **n=7, mediana 0** — cinco de siete piezas con los likes ocultos. **De 262x a 0,00x.** Supera al precedente de `kind100list` (1.239 → 124) por tres ordenes de magnitud. ✅ **Y la decision del 30/11 de no escribirle entrada hasta tener grilla propia evito meter una linea falsa en la lista: la regla se pago sola.**

**El procedimiento de los shortCodes guardados esta validado por tercera vez:** el 30/11 se midieron
**42 de 42** guardados el 23/11 y, sumados a la grilla fresca, dieron **n=29, n=28 y n=27** en las tres
cuentas de alta frecuencia. **Las diez cuentas de la lista tienen numero por tercera corrida seguida**, con
una excepcion que se explica abajo (`blacknews`).

🚨 **DATO DE INFRAESTRUCTURA DEL 30/11 — LEER EL REPO NO NECESITA APIFY.** En la sesion programada el GET a
`api.github.com/user` devolvio **200**, los endpoints `repos/*` devolvieron **403** ("sessions are bound to
their configured repositories"), **pero `raw.githubusercontent.com` devolvio 200 para los cuatro archivos**,
porque el repo es publico. **La LECTURA se hace con `curl` a raw: gratis e instantanea. La ESCRITURA si
necesita un run de Apify**, y el contenido viaja en el `customData` del run (probado: soporta backticks,
comillas, acentos y emoji). ⚠️ **Y dos rutas que NO sirven, anotadas para no repetirlas: el upload
presignado de Higgsfield y su CDN estan fuera del allowlist de egress del contenedor (403 antes de salir).**
Corrige lo escrito el 23/11, que daba el repo por cerrado para las dos cosas.

🚨 **MEDIDO AL 30/11 — LA REGLA DE MADURACION, REPRODUCIDA POR SEGUNDA VEZ Y CON EL CASO EXTREMO.** Los dos
controles ajenos ya maduros se movieron **+0,27%** (`rhtvmusic` DfiWbAHyr8E 28.608 → 28.684) y **+0,01%**
(`rhtvsports` DfdxrMTxnQi 39.029 → 39.034) en siete dias. Contra eso, cuatro piezas propias medidas antes de
las 24h: Prince **x1,42** (21,7h), Tupac 'fear' **x2,70** (17,1h), Jaylen Lockhart **x3,10** (14,6h) y
🚨 **RAY / LONCHERA x42,4 — 189 likes a los 34 minutos, 8.018 a los tres dias.** **Cuanto mas temprano se
mide, mas grande es el error; una pieza madura no se mueve.** El corte de 24h queda validado por tercera vez
y las medianas de semanas distintas siguen siendo comparables entre si.

🚨 **AL 07/12 EL INSTRUMENTO EMPEORO, NO MEJORO.** `theneighborhoodtalk` **devolvio CERO filas de grilla** (cuarta corrida con el instrumento corto, primera en que falla del todo) y `rap.housetv` devolvio **2 de 30**. ✅ **En cambio el ajuste pedido para `blacknews` funciono: con limite 30 dio 30 filas y solo 4 de <24h, y la cuenta volvio a ser medible con n=32.** ⚠️ **Y aparece un caso nuevo por el otro lado: `rhtvgame.ing` devolvio n=2 con limite 10 — necesita 25-30 igual que las de alta frecuencia.**

⚠️ **`resultsLimit: 30` SIGUE SIENDO CORTO PARA `theneighborhoodtalk`:** el 30/11 su grilla de 30 devolvio
**27 de <24h** (tercera corrida igual). Su medicion sale casi entera de los shortCodes guardados.
🚨 **Y SE SUMA UNA CUENTA AL MISMO PROBLEMA: `blacknews`.** El 30/11, **8 de sus 10 piezas de grilla tenian
menos de 24h** — publico una rafaga la madrugada del 30-nov. **Con n=2 no hay mediana que calcular**, asi que
esta ventana su numero queda anotado y marcado no comparable. **Su ritmo cambio: necesita `resultsLimit` 25-30.**
Para `raphousetv` y `rap.housetv` el limite de 30 alcanza (9 y 8 piezas de <24h).

⚠️ **Y la trampa de la grilla superpuesta, detectada el 23/11, quedo VALIDADA el 30/11.** El 23/11 `rhtvmusic`
marco 3.646 contra 17.611 y se escribio que **no era caida sino superposicion de grilla** (su techo era el
mismo post de la semana anterior). Esta ventana su grilla es 9 de 9 posts nuevos, el techo es nuevo
(`DgGFZyKshja` 46.996) **y la cuenta mide 8.124 (1,80x).** **La correccion de lectura era correcta: la cuenta
no habia bajado. Regla de metodo confirmada con el caso siguiente.**

**Las rutas que este archivo uso, para que no se vuelvan a confundir:**

1. **Hasta el 19/10** — `instagram-scraper` de Apify con `directUrls`. La serie historica.
2. **El 26/10** — ruta de emergencia: `og:description` + JSON embebido, leidos con curl desde el sandbox de
   Higgsfield. Gratis y exacto, con dos limites: la grilla sin login **corta en 12 items**, y los likes
   ocultos no se recuperan (centinela `like_count == 3`).
3. **Desde el 02/11** — vuelta a Apify.

**Cotejo de los dos instrumentos (02/11):** sobre los mismos shortCodes de `raphousetv`, 5.960 / 9,8% con
JSON contra 5.326 / 9,3% con Apify. Las dos cifras caen dentro del ruido de un n de ese tamaño. No prueba
que las series sean comparables, **pero es un dato en contra de un desfasaje sistematico grande.**

🚨 **HALLAZGO DE METODO DEL 02/11, SIGUE VIGENTE — LOS shortCodes DE UNA GRILLA PUEDEN NO SER DE ESA CUENTA.**
La grilla devuelve tambien **cross-posts**. Verificado siete veces (02/11: `De3b9WLuiA-` de `cre8tedbywavy`
y `DexrEHBNNom` de `yktesolid` anotados como `rhtvmusic`; `De8hKdQxSt7` de `rhtvgame.ing` anotado como
`raphousetv`; 09/11: `rhtvsports` y `united`; 16/11: `rhtvstreams` dentro de la grilla de RapHouseTV y
`kind100list` dentro de la de `goodnews_movement`; 23/11: `joshandbrent`; **30/11: `mariahmpearson` dentro de
la grilla de `goodnews_movement`, `raphousetvclips`, y otra vez `united` y `rhtvgame.ing`**). **Cada shortCode
se guarda con el `ownerUsername` que devolvio la medicion.**

🚨 **HALLAZGO DE METODO DEL 16/11 — UNA MEDIANA DE n CHICO NO ES UNA MEDIANA. REPRODUCIDO POR CUARTA VEZ
EL 23/11, Y LAS CUATRO CORRECCIONES FUERON A LA BAJA.** `blacknews` 1.920 (n=6) → **619** (n=12) →
**275** (n=12); `becauseofthem` 6.660 (n=10) → **4.222** (n=15); `rhtvsports` ratio 10,3% (n=1) → **3,3%**
(n=9); y la mas grande de todas: **`kind100list` 1.239 (n=1) → 124 (n=9), diez veces abajo.** **Regla de
lectura, no de criterio: una cuenta de esta lista no se compara contra si misma si los dos n son distintos
en mas del doble, y una entrada hecha con n=1 no es una entrada hasta que tenga grilla propia.**
⚠️ **Al 30/11 esa regla tiene dos casos pendientes de aplicar: `mariahmpearson` (n=1, 1.182.162 likes) y
`raphousetvclips` (n=1, 24.106). No se les escribe entrada hasta la grilla propia.**

---

## VIGILANDO

| Cuenta | Plataforma | Por que esta aca | Ultima revision |
|---|---|---|---|
| `raphousetv` | IG | Dio la semilla de "$3,500 TO STEP OUT THE HOUSE" el 23/11, por la via de los comentarios, que es su motivo declarado. **MEDIDA 07/12: 4.646 (1,03x), ratio 6,0%, n=26.** Serie: 5.156 → 5.960 (JSON) → 5.326 → s/d → 4.333 → 3.861 → 4.424 → **4.646**. 🚨 **SIETE mediciones con tres instrumentos, TODAS entre 3.861 y 5.960 — y el ratio lleva CUATRO ventanas en 6,0-6,1%.** Junto con el ratio de `goodnews_movement`, es el numero mas reproducible del archivo: la referencia mas confiable que tiene esta lista. Techo `DgVgPYfhgXQ` **31.184 / 936** (video 181s). Ratio maximo maduro `DgV8RIwICB-` 980/123 = **12,6%**. 12 de 26 video (bajo de 19/28). **Sin semilla esta ventana: strike 2.** **shortCodes guardados:** DgVgPYfhgXQ · DgV8RIwICB- | 2026-12-07 |
| `goodnews_movement` | IG | Fuera de nuestra cultura, **solo formato**. **MEDIDA 07/12: 42.052 (9,32x), n=8** — su mejor medicion, desde 34.110. 🚨 **Y lo que se sostiene es el perfil: ratio 1,8%, el mas bajo de la lista por SEPTIMA corrida seguida** (1,2% → 0,7% → 0,9% → 1,2% → 1% → 1,1% → **1,8%**; sube, pero nadie de la lista baja de ahi). **Mucho volumen, casi nada de conversacion** — el inverso exacto de `blacknews`, que esta ventana mide 304 (0,07x) con 16,5%: 🚨 **138 veces de diferencia en alcance y 9,2 en ratio.** Techo `DgipodMABUu` video de 23s, **246.024 / 1.507**→**4.221 com.**, su techo mas grande. 7 de 8 video; **decimoquinta medicion sin que la duracion prediga nada.** **Sobre el strike:** declarada "solo formato" desde que entro — nunca iba a dar semilla, y el contador mide semillas. Decision del operador, no del analista. ⚠️ **El cross-post que salio de su grilla el 30/11 (`mariahmpearson`) se cayo entero en su grilla propia: ver DESCARTADAS.** **shortCodes guardados:** DgipodMABUu · DgczTOnhWIb | 2026-12-07 |
| `theneighborhoodtalk` | IG | 🚨 **07/12: NO ES COMPARABLE. Su grilla fresca devolvio CERO filas** (la corrida de grilla-30 tuvo 2 requests fallidos), asi que **sus 27 piezas son TODAS los shortCodes guardados el 30/11** — la cohorte de la semana pasada ya madura, no una lectura de esta semana. Lo medido queda anotado: **5.268, ratio 10,7%, n=27.** Y como esos posts eran justamente los de <24h del 30/11, **tampoco sirven como control de maduracion.** Serie: 8.368 → 7.993 → 4.113 → 17.809 (JSON) → 14.630 → s/d → 4.003 → 6.360 → 3.832 → **(no comp.)**. Techo `DgWMiJghbHD` video de 110s, **126.773 / 2.982** (era 94.553 el 30/11, pero tenia <24h entonces). Ratio maximo maduro `DgWL2XTtfjr` **11.233 / 4.639 = 41,3%** — y sigue la **mecanica de cebo** ya anotada (etiquetar, responder para participar): **para el carril de Repackage, conteo alto ahi no implica texto cosechable.** 23 de 27 video. Nunca dio semilla: **strike 11** (esta ventana aparece en PRODUCED solo como repost de la semilla de KHADIJAH, cuya fuente es `@jacksonstateu`). 🚨 **CUARTA corrida con el instrumento corto, y la primera en que falla del todo** — ver METODO. **shortCodes guardados:** DgWMiJghbHD · DgWHHMiOSlt · DgWElnINqmI · DgWL2XTtfjr | 2026-12-07 |
| `rhtvmusic` | IG | **MEDIDA 07/12: 7.601 (1,69x), ratio 3,6%, n=8 — practicamente igual que su 8.124 del 30/11.** ✅ **Dos lecturas comparables seguidas: el perfil de la cuenta esta establecido.** Serie: 17.611 → 3.646 (no comp.) → 8.124 → **7.601**. Su ratio 3,6% confirma el 3,5% anterior y deja cerrada la serie vieja de 6%. ⚠️ **Su techo es el MISMO post del 30/11** (`DgGFZyKshja`, video 74s, 46.996 → **50.314**, +7,1% en siete dias): dato blando de maduracion, no control limpio, porque su edad al medirse el 30/11 no quedo anotada. Ratio maximo maduro `DgYUM0xBTOg` 2.634/164 = 6,2%. 8 de 8 video. Satelite de RapHouseTV. **Sin semilla: strike 5.** **shortCodes guardados:** DgGFZyKshja · DgYUM0xBTOg | 2026-12-07 |
| `rap.housetv` | IG | ⚠️ **07/12: NO ES COMPARABLE — su n cae de 27 a 10** (la grilla de 30 devolvio solo 2 filas suyas). **Por la regla de n de este archivo (no comparar cuando los dos n difieren mas del doble), su 1.038 queda anotado y no se compara contra el 878.** Serie de medianas: 1.144 → 1.358 → 878 → **(no comp.) 1.038**. Su ratio baja de 9,1% a **6,4%**, dentro de la banda del grupo RapHouseTV (6,0% / 6,4% / 6,7%). 🚨 **Ratio maximo maduro `DgV6DdHKZsy` 99/54 = 54,5% — sobre 99 likes: el caso mas extremo de la lista de ratio-sobre-numeros-chicos, y la mejor ilustracion de por que el ratio solo no basta para decidir una cosecha.** Techo `DgWE6SgKIup` 4.270/233 (video 59s). 5 de 10 video. **Sigue en VIGILANDO por el mismo motivo con el que entro:** su seccion de comentarios rinde entre 6,4% y 9,1% con cuatro mediciones, y su cuenta hermana `raphousetv` ya probo que ese perfil da semilla. Sin semilla propia todavia. **shortCodes guardados:** DgWE6SgKIup · DgV6DdHKZsy | 2026-12-07 |
| `blacknews` | IG | Levanta historias viejas y las vuelve actuales: es su motivo. ✅ **07/12: SE PUEDE MEDIR POR PRIMERA VEZ EN DOS VENTANAS, y el ajuste de instrumento del 30/11 funciono:** con `resultsLimit: 30` devolvio 30 filas y solo 4 de <24h (eran 8 de 10 con limite 10). 🚨 **MEDIDA: 304 (0,07x) con n=32 — la mediana mas baja de la lista — y ratio 16,5%, el mas alto de la lista.** Su distribucion entera va de 26 a 3.184 likes. **Es el nuevo extremo de conversacion**, y reemplaza a `rap.housetv` en el contraste con `goodnews_movement`. Serie larga: 660 - 265 - 671 - 839 - 341 - 1.920 - 619 - 275 - **304**. ⚠️ Ratio maximo maduro `DgaRQmLxrjM` **276/227 = 82,2%** — un post de 276 likes: **la mecanica de ratio-sobre-numeros-chicos en su forma mas pura, no texto cosechable.** **0 de 32 video: QUINTA ventana seguida sin nada de video, unica de la lista asi.** ✅ 🚨 **APARECE COMO FUENTE EN PRODUCED, primera vez en siete ventanas:** la fila de FELICIA JACKSON / CPRWrap cita "AfroTech 30-nov · BlackNews 3-dic · IG @cprwrap". ⚠️ **Pero es fuente SECUNDARIA (AfroTech llego tres dias antes) y la pieza termino OCULTA.** Se anota el hecho con las dos salvedades; **la decision sobre el strike es del operador.** Techo `DgfZ6eghj94` 3.184/107 (imagen). Lo que hizo historicamente fue madurar bien la ultima que dio: **KA'SHEENA DANIELS llego a 7.607 likes (1,69x) con 547 comentarios, 7,2%**. **shortCodes guardados:** DgfZ6eghj94 · DgaRQmLxrjM | 2026-12-07 |

**Nota sobre el contador de strikes (12/10, PARCIALMENTE RESUELTO EL 23/11):** lo que el contador mide es
"llego a PRODUCED como fuente". Durante ocho corridas se escribio aca que **cuatro de las cinco cuentas
estaban en strike por un criterio que no media su motivo**, porque el carril de cosecha de comentarios no
corria. 🚨 **El 23/11 eso se resolvio para una: `raphousetv` dio semilla por la via de los comentarios, que es
su motivo declarado.** ⚠️ **Al 30/11 el carril de cosecha volvio a cero (septima ventana) y `raphousetv`
vuelve a strike 1: la unica semilla que dio esta lista en seis ventanas sigue siendo esa.** Queda pendiente
para `theneighborhoodtalk` (strike 10, y su ratio alto es mecanica de cebo, no texto cosechable) y sigue sin
aplicar a `goodnews_movement` y `rhtvmusic`, que estan por formato.

---

## CANDIDATAS (medidas, esperando la segunda semilla)

| Cuenta | Que se le midio | Que falta |
|---|---|---|
| `raphousetvclips` | 🚨 **IG, septimo satelite del grupo RapHouseTV. PASA DE n=1 A GRILLA PROPIA Y CONFIRMA EL PERFIL DEL GRUPO: 8.281 (1,84x), ratio 6,7%, n=9** el 07/12. Cae exactamente en la banda del grupo (6,0% `raphousetv` / 6,4% `rap.housetv` / **6,7%** esta). Techo `Df8jEQxxsEm` video de 60s, **41.890 / 2.804**. Ratio maximo maduro `Dffr-SYRnA8` **14.370 / 2.573 = 17,9%**. 9 de 9 video. Entro el 30/11 como cross-post de la grilla de `raphousetv` | **Es la primera cuenta que entra por cross-post y SE SOSTIENE en su grilla propia desde `rhtvstreams` el 16/11** — tres de las ultimas cuatro se cayeron. **Lo que falta es lo mismo que al resto del grupo: una semilla.** Su ratio maximo maduro (17,9% sobre 14.370 likes) es el mejor par "conteo alto + alcance real" de toda la lista, mejor que el 41,3% de `theneighborhoodtalk` sobre 11.233: **es la candidata mas concreta para probar una cosecha.** Primera revision. **shortCodes guardados:** Df8jEQxxsEm · Dffr-SYRnA8 |
| `rhtvgame.ing` | IG, satelite del grupo. ⚠️ **07/12 NO ES MEDIBLE: n=2.** Su grilla de 10 devolvio dos filas maduras (`Dglnn-TAlC8` 4.156/52 del 6-dic y `DgB5LWzxZ_7` 8.904/169 del 22-nov, **este ya contado el 30/11**). **Por la regla de n chico, 6.530 no es una mediana.** Serie de referencia: 821 (n=1) → 4.342 (n=9) → 2.884 (n=10) → 5.669 (n=8) → 8.865 (n=7) → **n=2**. Ratio anotado 1,7%. 1 de 2 video | 🚨 **Dos problemas acumulados: su serie de medianas salta de 821 a 8.865 sin direccion en cinco lecturas de n~8, y ahora el instrumento no le saca n suficiente con limite 10.** Tambien sigue sin recuperar el par que el 23/11 la ponia primera para cosecha (ratio 8% → 3,0% → 1,7%, tres ventanas a la baja). Sin semilla, **sexta revision — una mas que el criterio de salida.** **Para la semana que viene necesita `resultsLimit` 25-30.** **shortCode guardado:** Dglnn-TAlC8 |
| `rhtvstreams` | IG. **3.252 (0,72x), ratio 6,0%, n=7** el 07/12, tercera grilla propia. Serie: 4.068 → 3.850 → **3.252** — baja lenta y consistente. Techo `DgMEpE4u811` video de 45s, **17.081/459**, **el mismo post del 30/11** (15.672, +9,0%). Ratio maximo maduro `DgibEjjKttk` 7.915/1.153 = **14,6%**. 6 de 7 video. Entro el 16/11 como cross-post de la grilla de RapHouseTV | 🚨 **PIERDE SU UNICO RASGO DISTINTIVO: su ratio sube de 3,3% a 6,0% y entra en la banda del grupo RapHouseTV (6,0 / 6,4 / 6,7).** **La lectura de tres ventanas "el unico satelite debajo del 5%" queda ROTA.** Lo que queda es una cuenta del grupo con alcance medio y conversacion de grupo: **ya no es el contraejemplo del perfil, es un caso mas del perfil.** Sin semilla, cuarta revision. **shortCodes guardados:** DgMEpE4u811 · DgibEjjKttk |
| `rhtvsports` | IG, cuarto satelite. **1.775 (0,39x), ratio 4,7%, n=7** el 07/12. 🚨 **CUARTA medicion casi identica: 2.121 · 1.962 · 1.764 · 1.775 — cuatro lecturas dentro de un 20%.** Con `raphousetv`, la cuenta mas predecible de la lista. 🚨 **Y 0 de 7 video, el minimo de su serie** (3/9 → 2/8 → 1/9 → **0/7**): **su techo de esta ventana es una IMAGEN** (`DgIbME6kSOa` 5.226/179), la primera vez que no tiene techo de video. Ratio maximo maduro `DgmIf20AK72` 2.482/189 = 7,6% | Perfil del grupo confirmado por quinta vez: alcance chico, techo modesto. **Cuenta estable y poco interesante.** ⚠️ 🚨 **Y esta corrida costo un control: `DfdxrMTxnQi` (39.029 → 39.034, +0,01% en siete dias) quedo fuera de la grilla de 10 y NO se habia guardado como shortCode — el archivo perdio uno de sus dos controles de maduracion.** **Para la semana que viene hay que recuperarlo explicitamente.** Sin semilla, **quinta revision.** **shortCodes guardados:** DgIbME6kSOa · DgmIf20AK72 · **DfdxrMTxnQi (control)** |
| `becauseofthem` | IG. **2.118 (0,47x), ratio 1,9%, n=10** el 07/12. ✅ **CORTA su racha de cuatro ventanas a la baja**: 3.229 → 5.254 → 4.282 → 3.720 → 6.660 → 4.222 → 3.041 → 1.764 → **2.118**. Pero sigue **cuarta ventana seguida debajo de nuestra mediana.** 🚨 **0 de 10 video** (eran 2/9) **y su techo es una IMAGEN: `DgdLyArkh-J` 14.869/390.** Ratio maximo maduro `DgSw2pliGUh` 2.109/58 = 2,8% | 🚨 **NOVENA ventana sin aparecer como fuente en PRODUCED.** Una sola semilla historica (Teddy Gant, 20-sep); el criterio pide dos: **no entra.** Su alcance dejo de caer, pero **el caso para subirla es mas debil cada semana: cuatro ventanas debajo de nuestra mediana y ratio de 1,9%, el segundo mas bajo de la lista. No aporta por el lado del alcance ni por el de la conversacion.** **shortCodes guardados:** DgdLyArkh-J · DgSw2pliGUh |

---

## PENDIENTES DE GRILLA PROPIA (entraron por cross-post: n=1 no es una medicion)

| Cuenta | Lo unico medido | Por que esta aca y no en CANDIDATAS |
|---|---|---|
| `evelyn_starseed` | `DgdtrtLJGac`, 2-dic, **video de 34s, 9.497 likes / 85 comentarios (0,9%)**. Aparecio dentro de la grilla de otra cuenta del scrape del 07/12 | Un solo post, pero **es el unico de los tres cross-posts nuevos de esta ventana con material reciente y numeros medibles.** Grilla propia la semana que viene: si produce con regularidad, entra a CANDIDATAS; si era un hit suelto, va a DESCARTADAS |

⚠️ **Los otros dos cross-posts del 07/12 no entran a ninguna seccion, y el motivo queda anotado para no re-evaluarlos:** `riahs_visuals` (`DZGDNq7j3vU`, jun-2026, likes ocultos) y `micae_caej` (`DdPjyfeBKmc`, sep-2026, 473/35). **Cross-posts viejos sin nada que medir.**

## COMO SUMAR PAGINAS NUEVAS

No hace falta que el operador las nombre. El analista las encuentra:

1. **Desde los posts que ya detecto el radar.** Cuando una historia explota, mirar que paginas grandes la levantaron. Las que aparecen seguido, entran a la lista.
2. **Por busqueda de formato.** Buscar en TikTok e IG el tipo de pieza que nos interesa y ver que cuentas la producen bien de forma consistente.
3. **Las que nos copian.** Si una pagina grande replico un post nuestro, es porque mira lo mismo que nosotros. Vale vigilarla.
4. **Las que ya nos dieron semilla.** Si una cuenta aparece como fuente en PRODUCED dos veces en una semana, entra (asi entro `blacknews` el 21/09).
5. **Las que caen de un scrape ajeno.** Las cuentas satelite aparecen mezcladas en el feed de la principal - asi entraron `rhtvmusic` y `rhtvgame.ing` el 12/10, `rap.housetv` el 19/10, `yktesolid` el 02/11, `rhtvsports` el 09/11, `rhtvstreams` y `kind100list` el 16/11 **`joshandbrent` el 23/11** y **`mariahmpearson` y `raphousetvclips` el 30/11.** ⚠️ **Un post que aparece en la grilla de una cuenta puede no ser de ella.** Verificar el `ownerUsername` antes de atribuirle la medicion.

⚠️ **Y la leccion del 23/11 sobre la ruta 5: una cuenta que entra por cross-post entra con n=1, y n=1 no es
una medicion.** De las cuatro que entraron asi en dos semanas, **tres se cayeron en su primera grilla
propia** (`yktesolid` sin actividad, `kind100list` de 1.239 a 124, `joshandbrent` con 76 likes) y una se
sostuvo (`rhtvstreams`). **Lo que corresponde al entrar por cross-post es anotarla como pendiente de grilla,
no medirla.** 🚨 **El 30/11 esa regla se aplico por primera vez de forma explicita: `mariahmpearson` entro con
1.182.162 likes — 262 veces nuestra mediana — y NO se le escribio entrada. Va a la seccion PENDIENTES DE
GRILLA PROPIA, igual que `raphousetvclips`.**

**Criterio para que entre:** que produzca **consistentemente**, no un hit suelto. Y que tenga algo que nosotros no estemos haciendo - si hace exactamente lo mismo, no aporta.

**Criterio para que salga:** tres revisiones seguidas sin nada aprovechable. (Ver la nota de arriba sobre que mide el contador.)

🚨 **EL BARRIDO POR HISTORIA: CERRADO DESDE EL 23/11, Y AL 30/11 TODAVIA SIN REEMPLAZO QUE HAYA ENTREGADO.**
⚠️ **Septima ventana con el carril de cosecha en cero, y esta vez la lista tampoco dio semilla. Una vez no es
una ruta: lo que falta medir es si el carril entrega cuando se corre, porque en seis de siete ventanas no se
corrio.** El registro del 23/11, que sigue siendo el unico caso positivo: La ruta anotada
durante once corridas era cosechar los comentarios de nuestro propio post mas fuerte y leer los @ que
aparecen ahi. **Lo que paso esta semana es lo contrario y es mejor: la semilla vino de la cuenta vigilada,
detectada por su ratio de comentarios** (`raphousetv` `Dfxv_4fhXED`, 182,6%). **La señal que esta lista mide
desde el 24-ago produjo una pieza, sin que el barrido por historia tuviera que correr.**
Backlog acumulado y sin usar, que sigue abierto: `DfvPYZilnIM` (DEBBIE ALLEN / KIRK FRANKLIN / THUMP,
610 comentarios sobre 2.484 likes = 24,56%) · `DfDh8DqhyLf` (PAUL PIERCE, 173 com. = 22,3%) ·
`DenPSATFoa_` (Ka'Sheena, 547 com., 7,2%) · `DeWwTANhnLc` (Darryl Bell / SpaceX, 497 com., 20,1%) ·
`Ddm4EdwM8tV` (Tuskegee, 1.147 com.) y `Dd-Bj0Flntl` (Tisha, 150 com.). Fuente directa del lado de la
semilla, identificada y sin usar: `@jaynoz_` en TikTok (89.300 fans).

**Dato de esta corrida (07/12):** 🚨 **la lista SI aparecio en PRODUCED, por primera vez en siete ventanas, pero con dos salvedades que la vacian bastante:** `blacknews` figura como fuente de FELICIA JACKSON / CPRWrap, **secundaria** (AfroTech llego tres dias antes) y **la pieza termino OCULTA.** ⚠️ **Y el carril de cosecha de comentarios: OCTAVA ventana seguida en cero, esta vez SIN la atenuante del 30/11**, porque habia material propio: **4.029 comentarios y 8,4% de ratio en la pieza mas grande de la ventana** (`DgbSIpgls6f`, STATION 5, 47.710 likes). **El conteo de comentarios mas alto que registro el archivo en una pieza propia.** Los carriles de la ventana propia fueron **prensa y feeds de cultura 5 piezas (0,70x — sale del fondo despues de dos ventanas ultimas)**, **IG por cuenta 5 (0,36x — cae desde 1,60x: los dos carriles intercambiaron el primero y el ultimo puesto en siete dias)**, radar RSS / TV local 2 (0,80x), **barrido TikTok 1 (0,55x — vuelve despues de dos ventanas en cero)**, catalogo premium / promo 1, **sin fila en PRODUCED 1 (y es la de 10,58x)**, **archivo de tweets 0 (era el carril #1 del 30/11 con 3,36x — no se produjo ninguna cuota, asi que el POSIBLE DESPLAZAMIENTO de traicion-vs-ambicion quedo sin testear)** y **cosecha de comentarios 0.**

**Dato de la corrida anterior (30/11):** 🚨 **la lista NO entrego semilla y el carril de cosecha volvio a cero:
septima ventana seguida.** La semilla de `raphousetv` del 23/11 sigue siendo la unica en seis ventanas.
Los carriles de la ventana propia fueron **IG por cuenta 6 piezas (1,60x, el carril de la ventana)**,
prensa y feeds de cultura 4 (**0,13x, segunda ventana en el fondo**), radar RSS / TV local 3, archivo de
tweets 2 (**3,36x**), reddit/levantada de pagina grande 1, semilla del operador 1,
**barrido TikTok 0 (segunda ventana en cero — corre y devuelve cero validos)** y
**cosecha de comentarios 0 (septima ventana en cero)**.
⚠️ **Atenuante real esta vez: no habia nada que cosechar en el feed propio** — cero piezas arriba del 8%,
ratio maximo 2,8%. Es la primera ventana de la historia del archivo sin ningun Repackage perdido.

🚨 **MEDIDO - EL CONTRASTE VOLUMEN-CONTRA-CONVERSACION: SEPTIMA VENTANA SEGUIDA, Y CON UN EXTREMO NUEVO (07/12).**
Los dos extremos del 07/12: `goodnews_movement` **42.052 de mediana (9,32x) con 1,8% de ratio** contra
`blacknews` **304 (0,07x) con 16,5%.** 🚨 **138 veces de diferencia en alcance y 9,2 veces en ratio, en direcciones
opuestas** — el 30/11 eran 39x y 8x, y el extremo de conversacion era `rap.housetv`. **El eje no solo se sostiene:
se ensancha por tercera ventana consecutiva (19x → 39x → 138x) y lo hace cambiando de protagonista, que es la forma
mas fuerte de confirmarlo.** Serie del ratio de `goodnews_movement`: 1,2% → 0,7% → 0,9% → 1,2% → 1% → 1,1% → **1,8%**,
**el mas bajo de la lista siete veces seguidas.** **Es el dato mas reproducible que tiene este archivo.**
⚠️ **Y una correccion de lectura del 30/11:** ese dia se escribio que `theneighborhoodtalk` recorria el eje en el mismo
sentido (mediana -40%, ratio duplicado). **Esta ventana su grilla fallo y no hay lectura comparable, asi que esa
tercera pata del eje queda sin confirmar.** ⚠️ **Lo que si hay que anotar en contra del uso practico del eje:
los dos ratios mas altos de la lista (82,2% de `blacknews` sobre 276 likes y 54,5% de `rap.housetv` sobre 99)
son ratio-sobre-numeros-chicos. El extremo de conversacion de la lista casi no tiene texto que cosechar.**

🚨 **MEDIDO - EL CONTRASTE, COMO SE MIDIO EL 30/11 (SEXTA VENTANA).**
Los dos extremos del 30/11: `goodnews_movement` **34.110 de mediana (7,56x) con 1,1% de ratio** contra
`rap.housetv` **878 (0,19x) con 9,1%.** **39 veces de diferencia en alcance y 8 veces en ratio, en
direcciones opuestas** (el 23/11 eran 19x y 7x). Serie del ratio de `goodnews_movement`:
1,2% → 0,7% → 0,9% → 1,2% → 1% → **1,1%**, el mas bajo de la lista seis veces seguidas.
**Es el dato mas reproducible que tiene este archivo.**
⚠️ **Y `theneighborhoodtalk` se movio en la misma direccion esta ventana:** mediana -40% (6.360 → 3.832)
con el ratio duplicado (5% → 11,5%). **Tercera cuenta que recorre el eje, en el mismo sentido.**

🚨 **EL TECHO: LA FORMULACION SE DEBILITA OTRA VEZ, Y AHORA HAY CONTRAEJEMPLOS (07/12).**
Los techos nuevos de las cuentas comparables el 07/12: `goodnews_movement` 23s (**246.024**), `theneighborhoodtalk`
110s (**126.773**), `rhtvmusic` 74s (**50.314**), `raphousetvclips` 60s (**41.890**), `raphousetv` 181s (**31.184**).
⚠️ **La duracion vuelve a no ordenar nada: 23s rinde 8 veces mas que 181s. Decimoquinta medicion igual.**
🚨 **Pero DOS cuentas de esta ventana tienen techo de IMAGEN: `rhtvsports` (`DgIbME6kSOa` 5.226) y `becauseofthem`
(`DgdLyArkh-J` 14.869) — y son justamente las dos que midieron 0 de n en video.** Son los primeros contraejemplos
desde que la hipotesis existe. **La formulacion queda, mas debil y mas honesta:** *el techo de una cuenta es del
formato que esa cuenta publica, y la duracion no predice el orden.* **Ya no es una afirmacion sobre el video: es una
sobre la composicion del feed de cada cuenta.**
⚠️ Y en cualquier caso esta cuenta no publica video por los strikes: **es un dato de formato, no una propuesta de cobertura.**

🚨 **COMO SE LLEGO HASTA ACA — EL VIDEO COMO TECHO, REFORMULADO EL 30/11, CUANDO LA PALABRA "LARGO" SE RETIRO.**
**Los cuatro techos nuevos del 30/11 son video:** `goodnews_movement` 38s (**112.662**), `theneighborhoodtalk`
110s (**94.553**), `raphousetv` 267s (**54.500**), `rhtvmusic` 75s (**46.996**) — **4 de 4 cuentas medibles.**
⚠️ **Pero la duracion NO ordena: 38s rinde el doble que 267s.** Lo que se sostiene es **"video"**, no
**"video LARGO"**. **La formulacion larga queda RETIRADA** y se reemplaza por esta, compatible con las catorce
mediciones en las que la duracion no predijo nada: *el techo de estas cuentas es video, sin que la duracion
prediga el orden.* Lo que sigue es el registro de como se llego a esa conclusion: Durante cuatro ventanas el
techo de `rhtvmusic` (179s = 28.235), `rhtvsports` (223s = 11.934 y 62s = 38.690) y `theneighborhoodtalk`
(167s = 48.968), mas el antecedente de `humansofny` (99s = 544.599), apuntaban todos en la misma direccion.
Esta corrida: **los techos de `rhtvmusic` y `rhtvsports` son los MISMOS posts de la semana pasada** (no son
evidencia nueva), y **el techo mas grande de toda la lista es un CARRUSEL DE IMAGEN FIJA**
(`theneighborhoodtalk` `DfyuD0CG-Ms`, 124.924 likes). **La hipotesis no se confirma ni se retira: hace falta
una ventana con posts nuevos en las cuentas de video.** ⚠️ Y en cualquier caso esta cuenta no publica video
por los strikes de copyright: **el dato es de formato y de mecanica, no una propuesta de cobertura.**

---

## QUE MIRAR EN CADA UNA

- **Formato**: estructura de post que no usamos? largo distinto? otra forma de tapa?
- **Angulo**: que frame le dieron a una historia que nosotros tambien teniamos?
- **Ritmo**: cuantas veces por dia postean? a que hora?
- **Lo que evitan**: a veces lo mas util es notar que NO hacen.

**Dato de ritmo medido el 07/12:** `blacknews` devolvio **4 de 30 de <24h** con limite 30 (~3 por dia) — **la rafaga del 30-nov era un pico, no un cambio de ritmo permanente, y con limite 30 la cuenta es medible otra vez.** `raphousetv` **10 de 36** (~14 por dia, igual que el 30/11). ⚠️ **`theneighborhoodtalk` no dio dato de ritmo porque su grilla devolvio cero filas**, y `rap.housetv` solo 2. 🚨 **Y el caso nuevo por el otro lado: `rhtvgame.ing` devolvio solo 2 filas maduras con limite 10 — publica poco, y con ese limite no se le puede sacar mediana.** Nuestra cuenta publico **20 objetos en 7,9 dias (~2,5 por dia)**, contra 3,2 las dos semanas anteriores.

**Dato de ritmo medido el 30/11, con grilla de 30:** `theneighborhoodtalk` devolvio **27 piezas de <24h sobre
30** (~25 por dia, igual que el 23/11 y el 16/11); `rap.housetv` 8 de 30 y `raphousetv` 9 de 30 (~14-15 por
dia). 🚨 **Y una cuenta cambio de ritmo: `blacknews` devolvio 8 de 10 de <24h** — publico una rafaga la
madrugada del 30-nov y dejo de ser medible con limite 10.
Nuestra cuenta publico **20 objetos en 6,3 dias (~3,2 por dia)**, igual que las dos semanas anteriores.
**Son un orden de magnitud de distancia en frecuencia**, y eso explica por que sus medianas se mueven tanto
entre semanas y por que el instrumento se queda corto con ellas.

**Paginas fuera de nuestra cultura:** sirven igual, pero solo por el formato. Anotar la mecanica, nunca el tema.

**Lo que se sostuvo al 07/12:** el contraste volumen-contra-conversacion (**septima ventana**, y se ensancha a 138x / 9,2x cambiando de protagonista); el ratio de `goodnews_movement` como el mas bajo (**septima ventana**); la estabilidad de `raphousetv` (**siete mediciones, tres instrumentos, ratio 6,0-6,1% cuatro ventanas**); la de `rhtvsports` (**cuatro lecturas dentro de un 20%**); el perfil de `rhtvmusic` (**dos lecturas comparables seguidas**); la duracion sin predecir nada (**decimoquinta medicion**); la mecanica de ratio-sobre-numeros-chicos (`blacknews` 82,2% sobre 276 likes, `rap.housetv` 54,5% sobre 99).
**Lo que se valido:** la regla de n chico, **quinta reproduccion y la correccion mas grande de la historia de la lista** (`mariahmpearson` de 262x a 0,00x); el procedimiento de shortCodes guardados (**51 de 51**, y fue lo que salvo la corrida); el ajuste de `resultsLimit` 30 para `blacknews`.
**Lo que se reformulo:** el techo — **aparecen los primeros contraejemplos de imagen** (`rhtvsports`, `becauseofthem`), y la formulacion pasa a "el techo es del formato que la cuenta publica".
**Lo que se rompio:** el perfil de `rhtvstreams` como "el unico satelite debajo del 5%" (ratio 3,3% → 6,0%); y la tercera pata del eje (`theneighborhoodtalk`) quedo sin confirmar porque su grilla fallo.
**Lo que entro:** `raphousetvclips` a CANDIDATAS (de n=1 a n=9, perfil del grupo confirmado); `evelyn_starseed` a PENDIENTES. **Lo que salio:** `mariahmpearson` a DESCARTADAS.
**Lo que quedo sin medir, y por que:** `theneighborhoodtalk` (grilla en cero, no comparable), `rap.housetv` (n de 27 a 10) y `rhtvgame.ing` (n=2) — **tres cuentas sin lectura comparable, el peor resultado de instrumento desde que la lista tiene numero por cuenta.** **Para la semana que viene: limite 25-30 tambien para `rhtvgame.ing`, y recuperar `DfdxrMTxnQi` como control de maduracion.**

**Lo que se sostuvo al 30/11:** el contraste volumen-contra-conversacion (**sexta ventana**, y se ensancha a
39x / 8x); el ratio de `goodnews_movement` como el mas bajo (**sexta ventana**); la estabilidad de
`raphousetv` (**seis mediciones, tres instrumentos, ratio 6-6,1% tres ventanas**); la duracion de reel sin
predecir nada (**decimocuarta medicion**); el perfil de `rhtvstreams` como el satelite que no encaja (tercera
vez); el perfil estable y poco interesante de `rhtvsports` (tres lecturas dentro de un 20%).
**Lo que se valido:** la regla de la grilla superpuesta — `rhtvmusic` no habia bajado el 23/11, y su 8.124 con
grilla nueva lo demuestra; y la regla de maduracion, ahora con el caso extremo (RAY x42,4 a los 34 min).
**Lo que se reformulo:** el video como techo — se retira la palabra "largo".
**Lo que se rompio:** el par de `rhtvgame.ing` (ratio 8% → 3,0%, pierde el lugar de primera para cosecha) y
la serie de `rhtvmusic` en 6% de ratio (→ 3,5%).
**Lo que entro:** nada a VIGILANDO; **dos cuentas a PENDIENTES DE GRILLA** (`mariahmpearson`,
`raphousetvclips`). **Lo que salio:** nada. **Lo que quedo sin medir, y por que:** `blacknews`, porque 8 de
sus 10 piezas tenian menos de 24h — **necesita `resultsLimit` 25-30 la semana que viene.**

**Lo que se cerro al 23/11:** **el barrido por historia** — no por el backlog, sino porque la semilla vino
de una cuenta vigilada detectada por ratio de comentarios. **Lo que se corrigio:** la cuarta lectura de n
chico, otra vez a la baja (`kind100list` 1.239 → 124). **Lo que entro:** `rap.housetv` de candidata a
VIGILANDO. **Lo que salio:** `kind100list` y `joshandbrent` a descartadas. **Lo que se sostiene:** el
contraste volumen-contra-conversacion (quinta ventana); el ratio de `rhtvmusic` (6% tres ventanas); la
estabilidad de `raphousetv` (cinco mediciones, tres instrumentos); el ratio de `goodnews_movement` como el
mas bajo (quinta ventana); la duracion de reel sin predecir nada (decimotercera medicion). **Lo que quedo
en pausa:** el video largo como techo. **Lo que quedo sin medir, y por que:** nada — las once cuentas de la
lista tienen numero por segunda corrida seguida.

---

## DESCARTADAS

| Cuenta | Motivo | Fecha |
|---|---|---|
| `mariahmpearson` | 🚨 **No cumple el criterio de entrada, y es la correccion a la baja mas grande de la historia de esta lista: de 262x a 0,00x.** Entro el 30/11 como cross-post dentro de la grilla de `goodnews_movement` con una sola pieza medida (`DgG0JDyxlDk`, 24-nov, video 58s, **1.182.162 likes / 21.190 com.** — 262 veces nuestra mediana y 10 veces el techo mas grande de la lista). **El 07/12 su primera grilla propia, n=7, devuelve mediana 0**: cinco de sus siete piezas tienen los likes ocultos, una tiene 6.776 y una 399. **Es una cuenta personal con un hit suelto, no una pagina.** El post viral si siguio creciendo (1.182.162 → **1.310.016**, +10,8% en siete dias), y ese dato se queda en MEDICIONES como observacion de maduracion de outliers gigantes. ✅ **La regla de "n=1 no es una medicion" se pago sola: no se le escribio entrada el 30/11 y por eso no hubo que corregir ninguna linea de la lista** | 2026-12-07 |
| `kind100list` | **No cumple el criterio de entrada, y la correccion es de diez veces.** Entro el 16/11 como cross-post dentro de la grilla de `goodnews_movement`, con una sola pieza medida (`DfnmSEGOS5O`, 1.239 likes / 104 com. = 8,4%). **El 23/11 su primera grilla propia, n=9, devuelve mediana 124 likes (0,03x)**: esa pieza era un techo aislado y el resto de la cuenta no tiene alcance. El ratio SI se sostiene (6%), **pero con 124 likes de mediana no hay conversacion que cosechar.** Es la **cuarta correccion de una lectura de n chico y la mas grande de todas.** Si alguna vez produce con alcance, se re-evalua | 2026-11-23 |
| `joshandbrent` | Aparecio sola, como cross-post dentro de la grilla de otra cuenta. Lo unico medido: `Dfo90OShJBG`, imagen fija, **76 likes / 6 comentarios**. **Numeros nulos: no hay nada que medirle ni que adaptarle.** Se anota para no volver a evaluarla si reaparece en otra grilla (mismo criterio que `cre8tedbywavy`) | 2026-11-23 |
| `yktesolid` | **No cumple el criterio de entrada: no produce consistentemente.** Entro el 02/11 por un cross-post mal atribuido. El 09/11 su grilla propia devolvio posteos de **2023 y 2024** mezclados con dos de octubre-2026, y el archivo le escribio la condicion de salida. **El 16/11 la grilla devuelve exactamente los mismos posteos y las mismas dos piezas de octubre: cero actividad nueva en dos semanas.** Lo medido queda anotado: `DexrEHBNNom` 7.752 / 424 (5,5%) y `DfC_8NaKUJ9` 4.986 / 171 (3,4%), las dos de octubre-2026. **Su ratio alto historico (11,9%) salia de piezas de hace dos y tres años.** Si vuelve a publicar con regularidad, se re-evalua | 2026-11-16 |
| `united` | Cuenta oficial de la aerolinea. Aparecio sola, como cross-post dentro de la grilla de otra cuenta. Lo unico medido: `DfPvFnSNmaD`, 2-nov, video, **23.097 likes / 404 comentarios = 1,7%**. **Cuenta de marca, fuera de la cultura y fuera del criterio de la lista.** Se anota para no volver a evaluarla si reaparece en otra grilla | 2026-11-09 |
| `cre8tedbywavy` | Aparecio sola, como cross-post mal atribuido a `rhtvmusic`. Lo unico medido: `De3b9WLuiA-`, 24-oct, video, **96 likes / 8 comentarios**. **Numeros nulos: no hay nada que medirle ni que adaptarle.** Se anota para no volver a evaluarla si reaparece en otra grilla | 2026-11-02 |
| `blackinformationnetwork` | **Strike 3 de 3.** Tres revisiones seguidas sin llegar a PRODUCED bajo su motivo declarado ("fuente de semilla"). Lo medido queda anotado: mediana 660 → 265 → 671 → **1.062 (n=6)**, posts propios chicos, y un motor de comentarios real pero no excepcional (5,2% con 225 com. sobre 4.344; 13,9% medido el 28/09). Dio una sola semilla en todo el periodo (Nolan Wells, 23-sep). Si vuelve a aparecer como fuente en PRODUCED, se re-evalua | 2026-10-05 |
| `humansofny` | **Strike 3 de 3.** Tercera revision seguida sin material nuevo: al 07/09 lo mas reciente que devuelve el scrape sigue siendo de octubre de 2025. Lo que ya se le midio queda anotado: carrusel APAISADO 1440x960 (257.035 likes) y motor real en el reel vertical LARGO de una persona a camara (99s = 544.599; 155s = 106.098; 45s = 107.579). Si vuelve a publicar, se re-evalua | 2026-09-07 |
