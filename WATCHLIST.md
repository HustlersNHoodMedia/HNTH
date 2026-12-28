# HNTH - PAGINAS A VIGILAR

Lista viva. **El analista la actualiza cada corrida**: suma las que descubre, marca las que dejaron de servir, corrige handles que cambiaron.

**Para que sirve:** ver que formatos y angulos estan funcionando afuera. No para copiar temas - para detectar mecanicas que podamos adaptar.

**Como se lee la columna "por que":** una pagina puede servir aunque su cultura no sea la nuestra. Si el FORMATO funciona, se adapta.

---

## 🚨 METODO — ESTADO AL 28/12/2026

**Instrumento de esta corrida:** `apify/instagram-scraper` con `directUrls`, proxy estandar, en dos lotes —
**grilla 30 para las cuatro de alta frecuencia** (`goodnews_movement`, `theneighborhoodtalk`, `raphousetv`,
`blacknews`) y **20 para las siete restantes.** La mediana se calcula **solo sobre las piezas de 24h o mas**.

⚠️ **LO QUE ESTA CORRIDA NO HIZO, Y SE ANOTA PARA QUE NO SE LEA COMO QUE EL PROCEDIMIENTO CORRIO:
los shortCodes guardados el 14/12 NO se midieron por `directUrls` de POST.** Solo corrio la grilla fresca.
**La sexta validacion del procedimiento de guardados queda pendiente.** ✅ Lo que si se cubrio por otra via:
**cuatro de los controles de maduracion volvieron dentro de la propia grilla fresca** (`DgMEpE4u811`,
`DgGFZyKshja`, `Dgf3piuAr9v`, `DgPt76JRk7n`, `Df2gthGvaEN`), asi que la medicion de maduracion no se perdio.

🚨 **AL 21/12 EL INSTRUMENTO EMPEORA PARA DOS CUENTAS Y LA CAUSA ES LA MISMA: PUBLICAN MAS RAPIDO QUE LA
GRILLA.** `theneighborhoodtalk` devolvio **21 de 30 piezas con <24h** (contra 17 de 30 el 14/12) y queda en
**n=9**; `rap.housetv` devolvio **10 de 22 con <24h** y queda en n=12; `raphousetv` devolvio 23 filas de las 30
pedidas y queda en **n=15** contra el n=27 del 14/12. **Tres de las cuatro de alta frecuencia perdieron n.**
⚠️ **Y eso tiene una consecuencia de lectura que vale para toda la tabla de esta semana: cuando el n BAJA, la
regla ya escrita dice que la mediana tiende a SUBIR** (una grilla chica devuelve las piezas que el algoritmo
sigue mostrando). **`theneighborhoodtalk` hizo exactamente eso: 3.873 con n=13 → 9.645 con n=9.**
🚨 **Por eso `raphousetv` es el dato raro de la corrida: su n bajo de 27 a 15 Y su mediana bajo 32%, en contra
de la regla. Es el unico caso asi del archivo. POSIBLE SHIFT — hace falta otra semana.**
**Pedido concreto para la proxima corrida: grilla 45-50 para `theneighborhoodtalk`, y medir los shortCodes
guardados de las tres cuentas que perdieron n.**

🚨 **REGLA DE n CHICO, SEPTIMA REPRODUCCION Y LA MAS GRANDE DE TODAS (21/12): `mariahmpearson` REAPARECE.**
Volvio a asomar por cross-post dentro de la grilla de `goodnews_movement` con **un post de 1.457.554 likes —
323 veces nuestra mediana.** Su grilla propia la midio en **0,00x con n=16** el 14/12 y esta DESCARTADA desde
entonces. ✅ **Tercera semana seguida en que la regla de no escribir entrada hasta tener grilla propia evita
una linea falsa, y esta vez la linea falsa habria dicho 323x.**

---

## 🚨 METODO — ESTADO AL 14/12/2026

**Instrumento actual:** `apify/instagram-scraper` con `directUrls`, proxy estandar. La mediana se calcula
**solo sobre las piezas de 24h o mas**. Dos rutas en paralelo:

- **Grilla fresca por cuenta** (`resultsLimit: 10`, o **30 para las tres de alta frecuencia**).
- **shortCodes guardados la semana anterior**, medidos ya maduros con `directUrls` de POST.

🚨 **AL 07/12 EL PROCEDIMIENTO DE shortCodes GUARDADOS ESTA VALIDADO POR CUARTA VEZ: 51 de 51 devueltos.** Es la pata que salvo la corrida, porque **dos grillas frescas fallaron**: `theneighborhoodtalk` devolvio CERO filas y `rap.housetv` solo 2. ⚠️ **Y ahi esta el limite del metodo: cuando la grilla fresca falla, los guardados solos miden la cohorte vieja ya madura, no la semana nueva.** Esa cuenta queda NO COMPARABLE, no "medida". **Por eso desde esta corrida se guardan shortCodes de TODAS las cuentas, no solo de las de alta frecuencia** — es el unico respaldo cuando la grilla no sale.

🚨 **REGLA DE n CHICO, QUINTA REPRODUCCION Y LA CORRECCION MAS GRANDE DE LA HISTORIA DE LA LISTA (07/12).** `mariahmpearson` entro el 30/11 por cross-post con **n=1 y 1.182.162 likes (262 veces nuestra mediana).** Su grilla propia: **n=7, mediana 0** — cinco de siete piezas con los likes ocultos. **De 262x a 0,00x.** Supera al precedente de `kind100list` (1.239 → 124) por tres ordenes de magnitud. ✅ **Y la decision del 30/11 de no escribirle entrada hasta tener grilla propia evito meter una linea falsa en la lista: la regla se pago sola.**

🚨 **AL 14/12 EL INSTRUMENTO MEJORO POR PRIMERA VEZ EN CINCO CORRIDAS, Y LAS 12 CUENTAS TIENEN NUMERO.**
Los dos problemas abiertos el 07/12 se resolvieron con el ajuste pedido: **`theneighborhoodtalk` devolvio 30
filas (13 maduras, 17 de <24h) despues de cuatro corridas cortas y una en cero**, y **`rhtvgame.ing` paso de
n=2 a n=16 subiendo su grilla de 10 a 20**. ✅ **Ninguna cuenta queda NO COMPARABLE por falta de n: es la
primera vez que pasa.** Grilla de esta corrida: **30 para las cuatro de alta frecuencia** (`goodnews_movement`,
`theneighborhoodtalk`, `raphousetv`, `blacknews`) y **20 para las ocho restantes**. De los 25 shortCodes
guardados el 07/12 volvieron **23**; los dos que no son de `goodnews_movement` (`DgipodMABUu` · `DgczTOnhWIb`,
`error: not_found`), **primera perdida del procedimiento en cinco validaciones** — se cubrio con la grilla
fresca, que esa semana si salio.

🚨 **REGLA DE n CHICO, SEXTA REPRODUCCION (14/12): `evelyn_starseed`.** Entro el 07/12 por cross-post con
**n=1 y 9.497 likes (2,11x)**. Su grilla propia: **n=16, mediana 17 likes (0,00x)** — casi toda la
distribucion en ocultos o dos cifras. **Mismo patron exacto que `mariahmpearson` (262x → 0,00x) y
`kind100list` (1.239 → 124): cuenta personal con un hit suelto, no una pagina. → DESCARTADA.**
✅ **La regla de no escribir entrada hasta tener grilla propia evito una linea falsa por segunda semana seguida.**

🚨 **Y UNA CORRECCION DE LECTURA QUE VALE PARA TODA LA LISTA (14/12): CUANDO EL n SUBE MUCHO, LA MEDIANA BAJA
Y ESO NO ES UNA CAIDA DE LA CUENTA.** `goodnews_movement` paso de **42.052 con n=8** a **13.378 con n=22**, y
`raphousetvclips` de **8.281 con n=9** a **5.148 con n=19**. **En los dos casos el n se duplico o triplico: la
lectura correcta es que el numero nuevo REEMPLAZA al viejo, no que la cuenta cayo 68%.** Una grilla chica
devuelve las piezas que el algoritmo sigue mostrando, que son las buenas. **Se anota como regla de lectura
del instrumento, al lado de la regla de n chico.**

⚠️ **AL 14/12 `raw.githubusercontent.com` RESPONDE DESDE EL PROPIO CONTENEDOR** (los tres archivos bajados con
`curl`, 200). La **escritura** sigue necesitando un run de Apify. **Y para verificar historial de git, la API
de commits (`/repos/.../commits?path=ARCHIVO`) por un run de 10 segundos reemplaza al `git clone` + `fetch
--unshallow`, que esta corrida intento y aborto a los 2 minutos** porque el repo pesa cientos de MB en `qc/`.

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
| `raphousetv` | IG | Dio la semilla de "$3,500 TO STEP OUT THE HOUSE" el 23/11, por la via de los comentarios, que es su motivo declarado. 🚨 **MEDIDA 14/12: 5.246 (1,16x), ratio 6,2%, n=27.** Serie: 5.156 → 5.960 (JSON) → 5.326 → s/d → 4.333 → 3.861 → 4.424 → 4.646 → **5.246**. 🚨 **OCHO mediciones con tres instrumentos, TODAS entre 3.861 y 5.960 — y el ratio lleva CINCO ventanas en 6,0-6,2%** (6% · 6,1% · 6,0% · 6,2%). **Es el numero mas reproducible que tiene este archivo: la referencia mas confiable de la lista.** Techo `Dg0tBeFxRlz` **22.765 / 620** (video 139s). 🚨 **Ratio maximo maduro `Dg08hGFNJ5h` 6.355 / 2.093 = 32,9% — y es una IMAGEN, con alcance real detras: el mejor par "conteo alto + alcance" que midio la lista esta semana.** 14 de 27 video. **Sin semilla esta ventana: strike 3.** **shortCodes guardados:** Dg0tBeFxRlz · Dg2vEw4Mp3v . 🚨 **21/12: ROMPE LA BANDA MAS REPRODUCIBLE DEL ARCHIVO. 3.563 (0,79x), ratio 5,5%, n=15** (8 de 23 devueltas con <24h; la grilla de 30 volvio corta). Serie de medianas: ... 4.424 → 4.646 → 5.246 → **3.563**. 🚨 **El ratio sale de las cinco ventanas en 6,0-6,2% y cae a 5,5%, y la mediana baja 32% CON EL n BAJANDO de 27 a 15** — al reves de la regla de lectura de n, que dice que una grilla chica devuelve las buenas y la mediana SUBE. **POSIBLE SHIFT, hace falta otra semana.** Techo `DhHbXFkM90y` 23.023/938. Ratio maximo maduro `DhHJywiMZub` 1.389/227 = 16,3% — **sobre 1.389 likes, numero chico: no es el par "conteo alto + alcance" del 32,9% de la semana pasada.** 8 de 15 video. **Sin semilla esta ventana: strike 4.** **shortCodes guardados:** DhHbXFkM90y · DhHJywiMZub . 🚨 **28/12: la mediana rebota a 4.048 (0,90x) pero EL RATIO NO VUELVE: 3,3%, n=13** (10 de 23 con <24h). Serie de medianas: ... 4.646 → 5.246 → 3.563 → **4.048**. Serie de ratio: 6,0 · 6,1 · 6,0 · 6,2 · 5,5 → **3,3%**. 🚨 **Segunda ventana seguida fuera de la banda de 6,0-6,2%, y ahora mas lejos: el POSIBLE SHIFT que el 21/12 dejo abierto recibe su segunda lectura y apunta en la misma direccion. Pero con n=13 NO se da por movido — hace falta una ventana con n grande.** Techo `DgTZJczB8pW` 16.584/1.142. Ratio maximo maduro `Dhb_vzmt-Mh` 9,8% (3.425L). 8 de 13 video. **Sin semilla: strike 5.** **shortCodes guardados:** DgTZJczB8pW · Dhb_vzmt-Mh | 2026-12-28 |
| `goodnews_movement` | IG | Fuera de nuestra cultura, **solo formato**. 🚨 **MEDIDA 14/12: 13.378 (2,97x) con n=22 — y esto REEMPLAZA sus lecturas anteriores, no es una caida.** Sus 34.110 (n=9) y 42.052 (n=8) salian de grillas chicas, que devuelven las piezas que el algoritmo sigue mostrando. **Primera medicion suya con n grande.** ✅ **Y su rasgo se sostiene y se refuerza: ratio 1,0%, el mas bajo de la lista por OCTAVA corrida seguida** (1,2% → 0,7% → 0,9% → 1,2% → 1% → 1,1% → 1,8% → **1,0%**). **Mucho volumen, casi nada de conversacion** — el inverso de `blacknews`, que esta ventana mide 242 (0,05x) con 7,9%: **55 veces de diferencia en alcance y 7,9 en ratio.** ⚠️ **La brecha se achico mucho** (eran 138x y 9,2x el 07/12): la direccion es el dato reproducible, la magnitud no. Techo `Df2gthGvaEN` 50.076/771 (video 85s). 8 de 22 video; **decimosexta medicion sin que la duracion prediga nada.** ⚠️ **Sus dos shortCodes guardados el 07/12 volvieron `not_found`** (primera perdida del procedimiento). **Sobre el strike:** declarada "solo formato" desde que entro — nunca iba a dar semilla. ⚠️ **Su grilla volvio a traer cross-posts fuera de la cultura: ver DESCARTADAS.** **shortCodes guardados:** Df2gthGvaEN · Df2IFy4lbzR . ✅ 🚨 **21/12: 15.840 (3,51x), ratio 0,9%, n=20 — EL RATIO MAS BAJO DE LA LISTA POR NOVENA CORRIDA SEGUIDA** (1,2% · 0,7% · 0,9% · 1,2% · 1% · 1,1% · 1,8% · 1,0% · **0,9%**). **Es el rasgo mas reproducible que tiene este archivo.** Y su alcance confirma la correccion de n del 14/12: 13.378 (n=22) → **15.840 (n=20)**, dos lecturas con n grande a un 15% una de otra. Techo `Df2gthGvaEN` **50.441/773, el mismo post por tercera semana** (50.076 → 50.441, +0,7%): **pieza madura que casi no se mueve, control recuperado.** 6 de 20 video; decimoseptima medicion sin que la duracion prediga nada. **Solo formato, nunca iba a dar semilla.** **shortCodes guardados:** Df2gthGvaEN (control) · DfxLIkhtEpE . ✅ **28/12: 16.552 (3,67x), ratio 1,0%, n=12 — EL RATIO MAS BAJO DE LA LISTA POR DECIMA CORRIDA SEGUIDA** (1,2 · 0,7 · 0,9 · 1,2 · 1 · 1,1 · 1,8 · 1,0 · 0,9 · **1,0%**). **Sigue siendo el rasgo mas reproducible de todo este archivo.** Alcance plano contra el 15.840 (+4,5%) con el n bajando de 20 a 12. Techo nuevo `DhGmOgan_UR` 48.110/334. 6 de 12 video; **decimoctava medicion sin que la duracion prediga nada.** Solo formato, nunca iba a dar semilla. **shortCodes guardados:** DhGmOgan_UR · DhGNQJUuv1k | 2026-12-28 |
| `theneighborhoodtalk` | IG | ✅ 🚨 **14/12: PRIMERA LECTURA FRESCA EN CINCO CORRIDAS. 3.873 (0,86x), ratio 10,1%, n=13** — la grilla de 30 por fin devolvio filas despues de cuatro corridas cortas y una en cero. Serie: 8.368 → 7.993 → 4.113 → 17.809 (JSON) → 14.630 → s/d → 4.003 → 6.360 → 3.832 → n/c → **3.873**. ✅ **Su ratio confirma el perfil por tercera ventana comparable: 11,5% · 10,7% · 10,1%.** ⚠️ **17 de sus 30 piezas tenian <24h: publica a una velocidad que el limite 30 apenas cubre** — el instrumento le queda justo, no corto. Techo `Dg3MZm6BR5_` **16.219 / 728** (IMAGEN). Ratio maximo maduro `Dg3I0YJO6Yp` **3.163 / 1.380 = 43,6%** (video de 12s) — y sigue la **mecanica de cebo** ya anotada (etiquetar, responder para participar): **para el carril de Repackage, conteo alto ahi no implica texto cosechable.** 6 de 13 video (bajo de 23/27). Nunca dio semilla: **strike 12.** **shortCodes guardados:** Dg3MZm6BR5_ · Dg3rBQ3pc4G . 🚨 **21/12: EL INSTRUMENTO YA NO LE ALCANZA. 9.645 (2,14x), ratio 15,4%, n=9** — **21 de sus 30 piezas tenian <24h**, contra 17 de 30 el 14/12. Serie: ... 4.003 → 6.360 → 3.832 → n/c → 3.873 → **9.645**. ⚠️ **Con n=9 el numero no es comparable contra el n=13 de la semana pasada, y el salto de 3.873 a 9.645 es exactamente la regla de n chico operando: menos piezas maduras = las que el algoritmo sigue mostrando.** 🚨 **Y su ratio, que llevaba tres ventanas estables (11,5% · 10,7% · 10,1%), salta a 15,4%: con n=9 tampoco es comparable. El perfil de ratio que se habia dado por confirmado queda otra vez abierto.** **Para la proxima corrida le hace falta grilla de 45-50, o medirla por shortCodes guardados.** Techo `DhJ6k7qHwPa` **26.387/4.454**. Ratio maximo maduro `DhJxz6cH-wM` 11.841/2.600 = **22,0%** — y sigue la **mecanica de cebo** ya anotada: conteo alto ahi no implica texto cosechable. 6 de 9 video. Nunca dio semilla: **strike 13.** **shortCodes guardados:** DhJ6k7qHwPa · DhJxz6cH-wM . ✅ 🚨 **28/12: EL PEDIDO DE GRILLA DE 45-50 SE CUMPLIO Y RESOLVIO LA LECTURA. Grilla de 50 → n=30 maduras** (20 con <24h). **6.032 (1,34x), ratio 8,8%.** 🚨 **Con n grande el ratio vuelve cerca de su banda vieja (11,5 · 10,7 · 10,1 · **8,8%**) y el 15,4% del 21/12 queda explicado como n chico (n=9): CONFIRMADO, no era un cambio de perfil.** La mediana cae de 9.645 a 6.032 por la misma razon. Serie: ... 3.832 → n/c → 3.873 → 9.645 (n=9) → **6.032 (n=30)**. ✅ **Instrumento resuelto: la grilla de 50 es la que le corresponde de aca en adelante.** Techo `DhYa_0dn0xq` 71.724/3.167. Ratio maximo maduro `DhYek7CBFYl` **35,8% sobre 7.986 likes** — el mejor par conteo+alcance que se le midio, **pero sigue la mecanica de cebo ya anotada: conteo alto ahi no implica texto cosechable.** 20 de 30 video. Nunca dio semilla: **strike 14.** **shortCodes guardados:** DhYa_0dn0xq · DhYek7CBFYl | 2026-12-28 |
| `rhtvmusic` | IG | **MEDIDA 14/12: 8.074 (1,79x), ratio 3,9%, n=18.** ✅ 🚨 **TERCERA lectura comparable seguida y las tres dentro de un 7%:** 8.124 → 7.601 → **8.074**. Serie completa: 17.611 → 3.646 (no comp.) → 8.124 → 7.601 → **8.074**. **Con `raphousetv` y `rhtvsports`, de las cuentas mas predecibles de la lista.** Su ratio 3,9% confirma el 3,5% y el 3,6% y deja cerrada la serie vieja de 6%. ⚠️ **Su techo es el MISMO post por tercera semana** (`DgGFZyKshja`, video 74s: 46.996 → 50.314 → **52.848**, +5,0% mas): **dato blando de maduracion, queda como control.** Ratio maximo maduro `DgYUM0xBTOg` 2.720/164 = 6,0%. 17 de 18 video. Satelite de RapHouseTV. **Sin semilla: strike 6.** **shortCodes guardados:** DgGFZyKshja (control) · DgJXBHeszGK . **21/12: 6.679 (1,48x), ratio 4,5%, n=20.** ⚠️ **ROMPE las tres lecturas dentro de un 7%:** 8.124 → 7.601 → 8.074 → **6.679 (−17%)**. Serie completa: 17.611 → 3.646 (no comp.) → 8.124 → 7.601 → 8.074 → **6.679**. **Sale de la banda de las predecibles; su ratio en cambio aguanta (3,5% · 3,6% · 3,9% · 4,5%).** ⚠️ **Su techo es el MISMO post por cuarta semana** (`DgGFZyKshja`, video 74s: 46.996 → 50.314 → 52.848 → **55.164**, +4,4% mas): **sigue creciendo a la cuarta semana — los techos grandes maduran mas lento que las piezas medianas.** Ratio maximo maduro `DhEuNXrgRVW` 2.656/704 = **26,5%**, el mas alto que se le midio, pero sobre 2.656 likes. 18 de 20 video. Satelite de RapHouseTV. **Sin semilla: strike 7.** **shortCodes guardados:** DgGFZyKshja (control) · DhEuNXrgRVW . ✅ **28/12: 8.207 (1,82x), ratio 5,2%, n=18. VUELVE A SU BANDA VIEJA** (8.124 · 7.601 · 8.074 · 6.679 · **8.207**): **el −17% del 21/12 no se sostiene, era la lectura suelta.** Su ratio sigue subiendo despacio (3,5 · 3,6 · 3,9 · 4,5 · **5,2%**). ✅ **Control de maduracion: `DgGFZyKshja` 55.164 → 56.504 (+2,4%), QUINTA semana creciendo — los techos grandes maduran mas lento que las piezas medianas, cuarta confirmacion.** ⚠️ Ratio maximo maduro `DhJlb_DMVIj` 28,6% **pero sobre 42 likes: ratio sobre numeros chicos, no sirve.** 17 de 18 video. Satelite de RapHouseTV. **Sin semilla: strike 8.** **shortCodes guardados:** DgGFZyKshja (control) · DhJlb_DMVIj | 2026-12-28 |
| `rap.housetv` | IG | ✅ **14/12: VUELVE A SER MEDIBLE despues de la ventana no comparable. 1.212 (0,27x), ratio 4,3%, n=19.** Serie de medianas: 1.144 → 1.358 → 878 → (n/c 1.038) → **1.212**. Su ratio baja de 6,4% a **4,3%** y **sale de la banda del grupo RapHouseTV** (6,0-6,7%), igual que `rhtvstreams`: **la banda del grupo ya no describe a los satelites chicos.** Techo `Dg3FK_Iq3Od` 2.932/111. 8 de 19 video. **Sigue en VIGILANDO por el motivo con el que entro:** su seccion de comentarios rindio entre 4,3% y 9,1% en cinco mediciones y su cuenta hermana `raphousetv` ya probo que ese perfil da semilla. ⚠️ **Pero su alcance es el segundo mas bajo de la lista y lleva cinco revisiones sin semilla propia.** **shortCodes guardados:** Dg3FK_Iq3Od · Dg29DUfqWaH . **21/12: 872 (0,19x), ratio 4,7%, n=12** (10 de 22 con <24h). Serie de medianas: 1.144 → 1.358 → 878 → (n/c 1.038) → 1.212 → **872**. ✅ **Su ratio se reproduce por segunda vez fuera de la banda del grupo: 4,3% → 4,7%.** 🚨 **Y su alcance es el mas bajo de la lista por segunda ventana** (872 contra los 258 de `blacknews`, que es un caso aparte). Techo `DhJwrMqKSUt` 4.057/168. Ratio maximo maduro `DhKaew2keZv` 1.682/195 = 11,6%. 4 de 12 video. **Sexta revision sin semilla propia. Decision del operador.** **shortCodes guardados:** DhJwrMqKSUt · DhKaew2keZv . **28/12: 1.329 (0,29x), ratio 3,0%, n=11** (11 de 22 con <24h). Serie de medianas: ... 878 → (n/c 1.038) → 1.212 → 872 → **1.329**. ⚠️ **Su ratio sale de la lectura que se habia reproducido dos veces (4,3 · 4,7 → **3,0%**): vuelve a quedar sin describir.** Techo `Dhb1SZzq-VL` 2.455/57, **el techo propio mas chico de la lista.** Ratio maximo maduro `DhcbO1zxrZK` 11,3% (1.329L). 6 de 11 video. **Septima revision sin semilla propia. Decision del operador.** **shortCodes guardados:** Dhb1SZzq-VL · DhcbO1zxrZK | 2026-12-28 |
| `blacknews` | IG | Levanta historias viejas y las vuelve actuales: es su motivo. **MEDIDA 14/12: 242 (0,05x) con n=29 — sigue siendo la mediana mas baja de la lista.** Serie larga: 660 - 265 - 671 - 839 - 341 - 1.920 - 619 - 275 - 304 - **242**. 🚨 **Y SU RASGO DISTINTIVO SE MUEVE FUERTE: el ratio baja a la MITAD, de 16,5% a 7,9%, con n comparable (32 → 29).** Es la primera vez que su numero de conversacion se mueve asi con el n en condiciones: **sigue siendo de los mas altos de la lista, pero ya no es un extremo.** ✅ **Y hay una mejora de calidad del dato: su ratio maximo maduro es `Dg2jNlcBCh9` 4.025/430 = 10,7%, sobre 4.025 likes — no sobre 276 como el 07/12.** **Primer ratio alto suyo con alcance real detras**, lo que lo saca de la mecanica de ratio-sobre-numeros-chicos. **0 de 29 video: SEXTA ventana seguida sin nada de video, unica de la lista asi.** Techo `DgqkN_nh2pG` 5.440/432 (imagen). Lo que hizo historicamente fue madurar bien la ultima que dio: **KA'SHEENA DANIELS llego a 7.607 likes (1,69x) con 547 comentarios, 7,2%**. **Sin semilla propia esta ventana.** **shortCodes guardados:** DgqkN_nh2pG · Dg2jNlcBCh9 . **21/12: 258 (0,06x), ratio 5,3%, n=22** (8 con <24h). Serie larga: 660 - 265 - 671 - 839 - 341 - 1.920 - 619 - 275 - 304 - 242 - **258**. ✅ **La mediana queda plana contra el 242: dos lecturas seguidas en el mismo escalon, el mas bajo de la lista.** 🚨 **Y la caida del ratio se confirma como tercera lectura: 16,5% → 7,9% → 5,3%.** **Ya no es un extremo de conversacion de la lista — ahora esta en la banda del grupo RapHouseTV.** La lectura del 14/12 ("se mueve fuerte pero sigue siendo de los mas altos") **se corrige: a la tercera lectura el movimiento tiene direccion y es sostenido.** ✅ 🚨 **0 de 22 video: SEPTIMA ventana seguida sin nada de video, unica de la lista asi.** Techo `DhEohVFNMRv` 1.690/111 (imagen) — **techo muy por debajo del 5.440 del 14/12.** **Sin semilla propia esta ventana.** **shortCodes guardados:** DhEohVFNMRv · DhFISNdNnOW . ✅ 🚨 **28/12: 236 (0,05x), ratio 4,5%, n=19** (1 con <24h). Serie larga: ... 304 - 242 - 258 - **236**. ✅ **TERCERA lectura seguida plana en el escalon mas bajo de la lista.** 🚨 **Y la caida del ratio suma su CUARTA lectura: 16,5 → 7,9 → 5,3 → **4,5%** — direccion sostenida, y ya quedo por debajo de la banda del grupo RapHouseTV.** ✅ 🚨 **0 de 19 video: OCTAVA ventana seguida sin nada de video, unica de la lista asi — es su segundo rasgo reproducible.** Techo `DhWQIsFRVhI` 16.981/235, **muy por encima del 1.690 del 21/12.** ⚠️ **Ratio maximo maduro `DhR5ASjhH1f` 82,3% pero sobre 79 likes: ratio sobre numeros chicos, no sirve para cosecha.** **Sin semilla propia esta ventana.** **shortCodes guardados:** DhWQIsFRVhI · DhR5ASjhH1f | 2026-12-28 |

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
| `raphousetvclips` | 🚨 **IG, septimo satelite del grupo RapHouseTV. 14/12: 5.148 (1,14x), ratio 4,3%, n=19** — baja desde 8.281, **pero con el n pasando de 9 a 19: es la misma correccion de n que `goodnews_movement`, en chico.** 🚨 **Y SALE DE LA BANDA DEL GRUPO por primera vez: su ratio cae de 6,7% a 4,3%.** 🚨 **Su techo nuevo es el mas grande de todo el grupo RapHouseTV: `DenZc6FxWMb` 77.028 / 366 — ratio 0,5%, alcance enorme sin conversacion, el perfil contrario al del grupo.** Ratio maximo maduro `Dffr-SYRnA8` 14.502 / 2.617 = **18,0%** (confirma el 17,9% del 07/12). **19 de 19 video**, segunda ventana con el maximo de la lista | ⚠️ **Lo que el n grande deshace es justamente lo que el 07/12 se habia anotado: con n=9 "confirmaba el perfil del grupo", y con n=19 ni su alcance ni su ratio caen en la banda.** **Se corrige la lectura anterior: la cuenta NO es un caso mas del perfil del grupo.** ✅ **Lo que si se sostiene es su valor para una cosecha:** su ratio maximo maduro (18,0% sobre 14.502 likes) sigue siendo el mejor par "conteo alto + alcance real" de la lista despues del 32,9% de `raphousetv`. **Sigue siendo la candidata mas concreta para probar una cosecha. Segunda revision, sin semilla.** **shortCodes guardados:** DenZc6FxWMb · Df8jEQxxsEm | <br> **21/12: 2.867 (0,64x), ratio 6,3%, n=19.** Serie: 8.281 (n=9) → 5.148 (n=19) → **2.867 (n=19)** — **dos lecturas con el mismo n y la mediana cae 44%: esta vez la baja NO es correccion de n.** 🚨 **Y su ratio VUELVE a la banda del grupo (6,7% → 4,3% → 6,3%), deshaciendo la salida que se anoto el 14/12: con tres lecturas la banda no describe ni incluye establemente a esta cuenta.** ✅ 🚨 **LO QUE SI SE REPRODUCE POR TERCERA VEZ ES SU RATIO MAXIMO MADURO: `Dffr-SYRnA8` 17,9% → 18,0% → **18,4%** (15.239 likes / 2.805 com).** **Tres mediciones del mismo par en tres instrumentos: es el dato de cosecha mas confiable de toda la lista.** Techo `Df8jEQxxsEm` 42.160/2.820. **19 de 19 video**, tercera ventana con el maximo de la lista <br> ✅ **28/12: 3.034 (0,67x), ratio 6,3%, n=18.** Serie: 8.281 (n=9) → 5.148 (n=19) → 2.867 (n=19) → **3.034 (n=18)**. ✅ **Su ratio se reproduce EXACTO por segunda vez (6,3% → 6,3%): con cuatro lecturas su perfil de conversacion queda descripto dentro de la banda del grupo.** ✅ 🚨 **Y SU RATIO MAXIMO MADURO SE CONFIRMA POR CUARTA VEZ: `Dffr-SYRnA8` 17,9% → 18,0% → 18,4% → **18,5%** (15.508 likes / 2.805 com). Cuatro mediciones del mismo par con cuatro instrumentos: es el dato de cosecha mas confiable de toda la lista — y sigue sin probarse.** Techo `Df8jEQxxsEm` 42.157/2.820. **18 de 18 video**, cuarta ventana con el maximo de la lista. **Tercera revision, sin semilla.**
| `rhtvgame.ing` | IG, satelite del grupo. ✅ **14/12: MEDIBLE OTRA VEZ con el limite 20, que es lo que se habia pedido. 4.702 (1,04x), ratio 2,9%, n=16.** Serie: 821 (n=1) → 4.342 (n=9) → 2.884 (n=10) → 5.669 (n=8) → 8.865 (n=7) → n=2 → **4.702 (n=16)**. 🚨 **Y con n grande aparece un techo que no se le conocia: `Dgf3piuAr9v` 141.203 / 2.873 — el mas grande que midio esta lista fuera de `theneighborhoodtalk` y `becauseofthem`.** 8 de 16 video | 🚨 **El ajuste de instrumento resolvio el problema de n, pero NO el otro: su serie de medianas sigue saltando sin direccion** (821 → 8.865 → 4.702 en siete lecturas). **Y el par que el 23/11 la ponia primera para cosecha sigue sin volver: ratio 8% → 3,0% → 1,7% → 2,9%, cuatro ventanas lejos de aquel numero.** ⚠️ **Lo nuevo a favor es el techo de 141.203: una cuenta con esa punta merece una revision mas aunque su mediana no diga nada.** Sin semilla, **septima revision — dos mas que el criterio de salida. Decision del operador.** **shortCodes guardados:** Dgf3piuAr9v · DgNuFScg2rO | <br> ✅ **21/12: 4.897 (1,09x), ratio 2,8%, n=16 — PRIMERA VEZ QUE SU MEDIANA SE REPITE.** Contra 4.702 (n=16) el 14/12: **dos lecturas con el mismo n a un 4% una de otra**, despues de siete lecturas que saltaban de 821 a 8.865 sin direccion. **Y el ratio tambien: 2,9% → 2,8%.** 🚨 **Su techo `Dgf3piuAr9v` sigue creciendo: 141.203 → **146.846** (+4,0%) con 2.988 comentarios.** Ratio maximo maduro `Dg0XFPUROXn` 3.384/610 = 18,0%. 8 de 16 video <br> ✅ 🚨 **28/12: 4.858 (1,08x), ratio 3,8%, n=17 — TERCERA MEDIANA SEGUIDA CASI IDENTICA: 4.702 (n=16) · 4.897 (n=16) · 4.858 (n=17), las tres dentro de un 4%.** Despues de siete lecturas que saltaban de 821 a 8.865 sin direccion, **su alcance queda descripto.** El ratio en cambio se mueve (2,9 · 2,8 · **3,8%**). 🚨 **Su techo `Dgf3piuAr9v` sigue creciendo por QUINTA semana: 141.203 → 146.846 → **151.898** (+3,4%), 3.078 comentarios.** Ratio maximo maduro `Dg0XFPUROXn` 18,2% (3.412L), **reproduce el 18,0% del 21/12.** 9 de 17 video. **Octava revision sin semilla.**
| `rhtvstreams` | IG. **14/12: 3.617 (0,80x), ratio 4,3%, n=17**, cuarta grilla propia. Serie: 4.068 → 3.850 → 3.252 → **3.617.** ✅ **Corta la baja lenta de tres ventanas.** 🚨 **Y la lectura del 07/12 NO SE REPRODUJO: su ratio vuelve de 6,0% a 4,3%, asi que la "entrada en la banda del grupo RapHouseTV" que se escribio esa semana queda sin confirmar.** Su perfil de ratio queda otra vez sin definir: 3,3% · 6,0% · **4,3%**. Techo `DgMEpE4u811` video de 45s, **17.531/466**, **el mismo post por tercera semana** (15.672 → 17.081 → 17.531, +2,6%): queda como control de maduracion. Ratio maximo maduro `DgibEjjKttk` 9.490/1.326 = **14,0%**. 15 de 17 video | ⚠️ **Dos ventanas seguidas en que su ratio dice una cosa distinta: no se puede describir su perfil de conversacion con los datos que hay.** Lo unico estable es su alcance: cuatro lecturas entre 3.252 y 4.068. Sin semilla, **quinta revision.** **shortCodes guardados:** DgMEpE4u811 (control) · DgwNHKMO9Wu | <br> **21/12: 2.905 (0,64x), ratio 4,6%, n=16**, quinta grilla propia. Serie: 4.068 → 3.850 → 3.252 → 3.617 → **2.905**. ✅ 🚨 **Y SU RATIO SE REPRODUCE POR PRIMERA VEZ: 4,3% → 4,6%, dos ventanas seguidas en banda** despues de tres lecturas que decian cosas distintas (3,3% · 6,0% · 4,3%). **El perfil de conversacion que el 14/12 estaba "sin definir" empieza a tener forma: ~4,5%.** ✅ **Control de maduracion: `DgMEpE4u811` 17.531 → **17.504, −0,2% en siete dias** — quinta confirmacion de que una pieza madura no se mueve.** Ratio maximo maduro `DgibEjjKttk` 11.852/1.546 = 13,0%. 14 de 16 video <br> ⚠️ **28/12: 3.387 (0,75x), ratio 3,2%, n=16.** Serie: 4.068 → 3.850 → 3.252 → 3.617 → 2.905 → **3.387**. 🚨 **Y EL PERFIL DE RATIO QUE EL 21/12 DIO POR EMPEZADO NO SE REPRODUCE: 3,3 · 6,0 · 4,3 · 4,6 · **3,2%**. La lectura del 21/12 (~4,5%) queda sin confirmar y su ratio vuelve a quedar sin describir — es la segunda vez que le pasa lo mismo.** Lo unico estable sigue siendo su alcance: seis lecturas entre 2.905 y 4.068. ⚠️ **Se perdio el control `DgMEpE4u811`: salio de la ventana de 20.** Techo nuevo `DhUlNbAutTQ` 22.817/1.335. ✅ **Ratio maximo maduro `DgibEjjKttk` 12,4% (13.791L) — la MISMA pieza por tercera vez, y madurando a la baja: 14,0 → 13,0 → 12,4%.** 14 de 16 video. **Sexta revision sin semilla.**
| `rhtvsports` | IG, cuarto satelite. **14/12: 1.665 (0,37x), ratio 3,9%, n=19.** 🚨 **QUINTA medicion casi identica: 2.121 · 1.962 · 1.764 · 1.775 · 1.665 — cinco lecturas dentro de un 25%.** Con `raphousetv`, la cuenta mas predecible de la lista. ✅ 🚨 **Y SE RECUPERO EL CONTROL DE MADURACION QUE SE HABIA PERDIDO EL 07/12: `DfdxrMTxnQi` mide 39.016 contra 39.034, es decir −0,05% en siete dias.** **Pieza madura que no se mueve: cuarta confirmacion de la regla de maduracion por el lado del control.** 4 de 19 video (su serie: 3/9 → 2/8 → 1/9 → 0/7 → **4/19**). Techo `DfdxrMTxnQi` 39.016/1.251 | Perfil del grupo confirmado por sexta vez: alcance chico, techo modesto. **Cuenta estable y poco interesante, pero util como control de instrumento.** ✅ **El pedido del 07/12 de recuperar el control explicitamente se cumplio.** Sin semilla, **sexta revision.** **shortCodes guardados:** **DfdxrMTxnQi (control de maduracion)** · Dg3xgmkRycJ | <br> **21/12: 1.597 (0,35x), ratio 4,8%, n=17** (2 con <24h). 🚨 **SEXTA medicion casi identica: 2.121 · 1.962 · 1.764 · 1.775 · 1.665 · 1.597 — seis lecturas dentro de un 25%, y las ultimas cuatro dentro de un 11%.** **Es la cuenta mas predecible de la lista, ahora por encima de `raphousetv`, que esta ventana rompio su banda.** ⚠️ **Se perdio el control `DfdxrMTxnQi`: salio de la ventana de 20.** Techo nuevo `Dg3xgmkRycJ` 6.895/144 — **techo modesto, perfil del grupo confirmado por septima vez.** Ratio maximo maduro `Dgn5LY9vyS-` 1.597/337 = 21,1%. 4 de 17 video <br> 🚨 **28/12: PIERDE LA BANDA QUE LA HACIA LA MAS PREDECIBLE DE LA LISTA. 1.168 (0,26x), ratio 3,7%, n=17.** Serie: 2.121 · 1.962 · 1.764 · 1.775 · 1.665 · 1.597 · **1.168** — **−27% contra la anterior, fuera de las seis lecturas dentro de un 25%.** ⚠️ **Y con n=17, el mismo que el 21/12: no es efecto de n.** ✅ **Control de maduracion recuperado por otra via: `Dg3xgmkRycJ` 6.895 → 6.907 (+0,2% en siete dias) — pieza madura que no se mueve, sexta confirmacion de la regla.** Ratio maximo maduro `DhHpvlKByaU` 13,1% (1.546L). 4 de 17 video. **Septima revision sin semilla.** **shortCodes guardados:** Dg3xgmkRycJ (control) · DhHpvlKByaU
| `becauseofthem` | IG. **14/12: 2.315 (0,51x), ratio 1,0%, n=20.** Serie: 3.229 → 5.254 → 4.282 → 3.720 → 6.660 → 4.222 → 3.041 → 1.764 → 2.118 → **2.315.** 🚨 **QUINTA ventana seguida debajo de nuestra mediana**, y su ratio baja a **1,0%, empatando con `goodnews_movement` en el minimo de la lista.** 🚨 **Y su techo es otra vez una IMAGEN, y esta vez es enorme: `DgPt76JRk7n` 111.654 / 340 — ratio 0,3%.** 2 de 20 video. Ratio maximo maduro `DgdLyArkh-J` 16.701/417 = 2,5% | 🚨 **DECIMA ventana sin aparecer como fuente en PRODUCED.** Una sola semilla historica (Teddy Gant, 20-sep); el criterio pide dos: **no entra.** 🚨 **Y el caso para subirla es el mas debil que tuvo: cinco ventanas debajo de nuestra mediana y el ratio mas bajo de la lista. No aporta por alcance ni por conversacion.** ⚠️ **Lo unico que la sostiene es el techo de 111.654 en imagen** — que es dato de formato, no de cobertura. **Decision del operador.** **shortCodes guardados:** DgPt76JRk7n · DgdLyArkh-J | <br> **21/12: 3.768 (0,84x), ratio 1,8%, n=20.** Serie: ... 3.041 → 1.764 → 2.118 → 2.315 → **3.768**. 🚨 **SEXTA ventana seguida debajo de nuestra mediana** — pero **sube 63% y su ratio sale del minimo de la lista (1,0% → 1,8%)**, asi que el empate con `goodnews_movement` del 14/12 no se reproduce. 🚨 **Su techo es otra vez una IMAGEN y sigue creciendo: `DgPt76JRk7n` 111.654 → **114.581** (+2,6%), ratio 0,3%.** 1 de 20 video. Ratio maximo maduro `DgqhO1EEuqh` 6.748/284 = 4,2% <br> **28/12: 4.444 (0,99x), ratio 1,6%, n=20.** Serie: ... 3.041 → 1.764 → 2.118 → 2.315 → 3.768 → **4.444**. 🚨 **SEPTIMA ventana seguida debajo de nuestra mediana — pero practicamente EN la vara (0,99x), y es su mejor lectura desde el 6.660. Dos ventanas seguidas subiendo.** Su ratio vuelve a bajar (1,8 → **1,6%**), cerca del minimo de la lista. 🚨 **Su techo es otra vez una IMAGEN y es nuevo: `Dg-VjS7EqVa` 88.313/2.928 — el `DgPt76JRk7n` de las tres ventanas anteriores salio de la ventana.** **0 de 20 video** (serie: 2/20 → 1/20 → **0/20**). Ratio maximo maduro `DgqhO1EEuqh` 4,2% (7.066L). 🚨 **UNDECIMA ventana sin aparecer como fuente en PRODUCED.** **Decision del operador.** **shortCodes guardados:** Dg-VjS7EqVa · DgqhO1EEuqh

---

| `raphousetvhq` | 🚨 **PRIMERA GRILLA PROPIA, que era lo pedido el 21/12. 28/12: 260 (0,06x), ratio 11,0%, n=9** (12 de 21 con <24h). **El alcance mas bajo de la lista junto con `blacknews`.** 🚨 **Y su 41,1% de ratio con n=1 del 21/12 NO SE SOSTIENE: con n=9 baja a 11,0%. Octava confirmacion de la regla de n chico, y la mas rapida de todas — una semana entre la lectura falsa y su correccion.** Techo `DhcbTKoNMkp` 399/55. 6 de 9 video | ⚠️ **Octavo satelite del grupo RapHouseTV, dentro de la cultura, pero con el alcance mas bajo que midio esta lista.** Con n=9 su ratio tampoco es comparable todavia contra las otras siete. **Hace falta una segunda grilla con n mas grande antes de decidir si sube a VIGILANDO o se descarta. Primera revision, sin semilla.** **shortCodes guardados:** DhcbTKoNMkp · Dg_30s-NYoR |

---

## PENDIENTES DE GRILLA PROPIA (entraron por cross-post: n=1 no es una medicion)

⚠️ **Al 28/12 esta seccion quedo VACIA: `raphousetvhq` recibio su grilla propia y paso a CANDIDATAS.** Lo que sigue era el estado al 21/12.

**Al 21/12 esta seccion tenia UNA entrada nueva**, y es la unica de los cross-posts de esta ventana que
merece grilla propia:

| Cuenta | Por que entra | Que falta |
|---|---|---|


**Al 14/12 esta seccion estaba VACIA.** El unico pendiente que tenia (`evelyn_starseed`) recibio su grilla
propia esa corrida y se cayo entero: **de 2,11x con n=1 a 0,00x con n=16 → DESCARTADAS.**

⚠️ **Los cross-posts nuevos de esta ventana NO entran a ninguna seccion, y el motivo queda anotado para no
re-evaluarlos:** aparecieron solos dentro de la grilla de `goodnews_movement`, todos con n=1 y fuera de la
cultura de la cuenta — `ucf.edu` (universidad, `Dg0hZyfP0U4` 89.085/947), `wilmingtonfire` (bomberos,
`DgyDTdrh7v8` 22.979/118), `dinoiles` (`Dg426KsNJd3` 36.227/667) y `taygenuardi` (`Dg5gX_Zx50j` 9.485/110).
⚠️ **Y `united` volvio a aparecer en la misma grilla: ya esta en DESCARTADAS desde el 09/11, no se re-evalua.**

⚠️ **Cross-posts de la ventana del 21/12 que NO entran a ninguna seccion, con el motivo anotado para no
re-evaluarlos:** todos aparecieron solos dentro de la grilla de `goodnews_movement`, todos con **n=1** y
**fuera de la cultura de la cuenta** — `anaclarabutcher` (`DhGonmJtrGb` 170.375/2.093), `guinnessworldrecords`
(`Dg9xggkIMhT` 91.464/1.137) y `tluvbun` (`Dg_b0SYgy9D` 75.240/3.245).
⚠️ **Y cuatro que YA estaban anotados el 14/12 y volvieron a aparecer en la misma grilla, sin novedad:**
`ucf.edu` (`Dg0hZyfP0U4` 94.553/1.018), `wilmingtonfire` (`DgyDTdrh7v8` 24.204/127), `dinoiles`
(`Dg426KsNJd3` 56.164/1.011) y `taygenuardi` (`Dg5gX_Zx50j` 14.284/162). **Segunda aparicion de los cuatro:
no son hallazgos, son el patron de cross-post de esa cuenta.** 🚨 **Y `mariahmpearson` por tercera vez (ver
METODO): esta en DESCARTADAS, no se re-evalua.**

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
| `evelyn_starseed` | 🚨 **No cumple el criterio de entrada: SEXTA reproduccion de la regla de n chico.** Entro el 07/12 como cross-post dentro de la grilla de `goodnews_movement` con una sola pieza medida (`DgdtrtLJGac`, 2-dic, video 34s, **9.497 likes / 85 com.** = 2,11x nuestra mediana). **El 14/12 su primera grilla propia, n=16, devuelve mediana 17 likes (0,00x)**: casi toda su distribucion esta en likes ocultos o de dos cifras, y aquel post era un hit aislado (hoy 9.967). **De 2,11x a 0,00x.** Es el mismo patron de `mariahmpearson` y `kind100list`: **cuenta personal con un hit suelto, no una pagina.** ✅ **La decision del 07/12 de no escribirle entrada en CANDIDATAS hasta tener grilla propia evito una linea falsa por segunda semana seguida.** Se anota para no volver a evaluarla si reaparece en otra grilla | 2026-12-14 |
| `mariahmpearson` | 🚨 **No cumple el criterio de entrada, y es la correccion a la baja mas grande de la historia de esta lista: de 262x a 0,00x.** Entro el 30/11 como cross-post dentro de la grilla de `goodnews_movement` con una sola pieza medida (`DgG0JDyxlDk`, 24-nov, video 58s, **1.182.162 likes / 21.190 com.** — 262 veces nuestra mediana y 10 veces el techo mas grande de la lista). **El 07/12 su primera grilla propia, n=7, devuelve mediana 0**: cinco de sus siete piezas tienen los likes ocultos, una tiene 6.776 y una 399. **Es una cuenta personal con un hit suelto, no una pagina.** El post viral si siguio creciendo (1.182.162 → **1.310.016**, +10,8% en siete dias), y ese dato se queda en MEDICIONES como observacion de maduracion de outliers gigantes. ✅ **La regla de "n=1 no es una medicion" se pago sola: no se le escribio entrada el 30/11 y por eso no hubo que corregir ninguna linea de la lista** | 2026-12-07 |
| `kind100list` | **No cumple el criterio de entrada, y la correccion es de diez veces.** Entro el 16/11 como cross-post dentro de la grilla de `goodnews_movement`, con una sola pieza medida (`DfnmSEGOS5O`, 1.239 likes / 104 com. = 8,4%). **El 23/11 su primera grilla propia, n=9, devuelve mediana 124 likes (0,03x)**: esa pieza era un techo aislado y el resto de la cuenta no tiene alcance. El ratio SI se sostiene (6%), **pero con 124 likes de mediana no hay conversacion que cosechar.** Es la **cuarta correccion de una lectura de n chico y la mas grande de todas.** Si alguna vez produce con alcance, se re-evalua | 2026-11-23 |
| `joshandbrent` | Aparecio sola, como cross-post dentro de la grilla de otra cuenta. Lo unico medido: `Dfo90OShJBG`, imagen fija, **76 likes / 6 comentarios**. **Numeros nulos: no hay nada que medirle ni que adaptarle.** Se anota para no volver a evaluarla si reaparece en otra grilla (mismo criterio que `cre8tedbywavy`) | 2026-11-23 |
| `yktesolid` | **No cumple el criterio de entrada: no produce consistentemente.** Entro el 02/11 por un cross-post mal atribuido. El 09/11 su grilla propia devolvio posteos de **2023 y 2024** mezclados con dos de octubre-2026, y el archivo le escribio la condicion de salida. **El 16/11 la grilla devuelve exactamente los mismos posteos y las mismas dos piezas de octubre: cero actividad nueva en dos semanas.** Lo medido queda anotado: `DexrEHBNNom` 7.752 / 424 (5,5%) y `DfC_8NaKUJ9` 4.986 / 171 (3,4%), las dos de octubre-2026. **Su ratio alto historico (11,9%) salia de piezas de hace dos y tres años.** Si vuelve a publicar con regularidad, se re-evalua | 2026-11-16 |
| `united` | Cuenta oficial de la aerolinea. Aparecio sola, como cross-post dentro de la grilla de otra cuenta. Lo unico medido: `DfPvFnSNmaD`, 2-nov, video, **23.097 likes / 404 comentarios = 1,7%**. **Cuenta de marca, fuera de la cultura y fuera del criterio de la lista.** Se anota para no volver a evaluarla si reaparece en otra grilla | 2026-11-09 |
| `cre8tedbywavy` | Aparecio sola, como cross-post mal atribuido a `rhtvmusic`. Lo unico medido: `De3b9WLuiA-`, 24-oct, video, **96 likes / 8 comentarios**. **Numeros nulos: no hay nada que medirle ni que adaptarle.** Se anota para no volver a evaluarla si reaparece en otra grilla | 2026-11-02 |
| `blackinformationnetwork` | **Strike 3 de 3.** Tres revisiones seguidas sin llegar a PRODUCED bajo su motivo declarado ("fuente de semilla"). Lo medido queda anotado: mediana 660 → 265 → 671 → **1.062 (n=6)**, posts propios chicos, y un motor de comentarios real pero no excepcional (5,2% con 225 com. sobre 4.344; 13,9% medido el 28/09). Dio una sola semilla en todo el periodo (Nolan Wells, 23-sep). Si vuelve a aparecer como fuente en PRODUCED, se re-evalua | 2026-10-05 |
| `humansofny` | **Strike 3 de 3.** Tercera revision seguida sin material nuevo: al 07/09 lo mas reciente que devuelve el scrape sigue siendo de octubre de 2025. Lo que ya se le midio queda anotado: carrusel APAISADO 1440x960 (257.035 likes) y motor real en el reel vertical LARGO de una persona a camara (99s = 544.599; 155s = 106.098; 45s = 107.579). Si vuelve a publicar, se re-evalua | 2026-09-07 |
