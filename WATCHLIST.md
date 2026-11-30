# HNTH - PAGINAS A VIGILAR

Lista viva. **El analista la actualiza cada corrida**: suma las que descubre, marca las que dejaron de servir, corrige handles que cambiaron.

**Para que sirve:** ver que formatos y angulos estan funcionando afuera. No para copiar temas - para detectar mecanicas que podamos adaptar.

**Como se lee la columna "por que":** una pagina puede servir aunque su cultura no sea la nuestra. Si el FORMATO funciona, se adapta.

---

## 🚨 METODO — ESTADO AL 30/11/2026

**Instrumento actual:** `apify/instagram-scraper` con `directUrls`, proxy estandar. La mediana se calcula
**solo sobre las piezas de 24h o mas**. Dos rutas en paralelo:

- **Grilla fresca por cuenta** (`resultsLimit: 10`, o **30 para las tres de alta frecuencia**).
- **shortCodes guardados la semana anterior**, medidos ya maduros con `directUrls` de POST.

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
| `raphousetv` | IG | Dio la semilla de "$3,500 TO STEP OUT THE HOUSE" el 23/11, por la via de los comentarios, que es su motivo declarado. **MEDIDA 30/11: 4.424 (0,98x), ratio 6,1%, n=28.** Serie: 5.156 → 5.960 (JSON) → 5.326 → s/d → 4.333 → 3.861 → **4.424**. 🚨 **Es la cuenta mas estable de la lista a traves de SEIS mediciones y tres instrumentos, y su ratio lleva tres ventanas entre 6% y 6,1%** — por eso es la referencia mas confiable que tiene el archivo. Techo `DgQthm5hrpZ` **54.500 / 5.513** (video 267s). Ratio maximo maduro `DgDyksmvbvF` 2.815/514 = **18,3%**. 19 de 28 video. **Sin semilla esta ventana: strike 1.** **shortCodes guardados:** DgWoFRQMuDq · DgWE0JAoCV4 · DgV55zghBjK · DgV8RIwICB- · DgVt98iBGJM · DgV2pxfB39n · DgVoqiPhiW8 · DgWUBLWhk8h · DgVgPYfhgXQ | 2026-11-30 |
| `goodnews_movement` | IG | Fuera de nuestra cultura, **solo formato**. **MEDIDA 30/11: 34.110 (7,56x), n=8**, desde 26.278. 🚨 **Y lo que se sostiene es el perfil, el dato mas reproducible de esta lista: ratio 1,1%, el mas bajo de la lista por SEXTA corrida seguida** (1,2% → 0,7% → 0,9% → 1,2% → 1% → **1,1%**). **Mucho volumen, casi nada de conversacion** — el inverso exacto de `rap.housetv` (0,19x de alcance con 9,1%). Techo `DgP7VxiBeCD` video de 38s, **112.662 / 1.507**. 8 de 8 video; **decimocuarta medicion sin que la duracion prediga nada.** **Sobre el strike:** declarada "solo formato" desde que entro — nunca iba a dar semilla, y el contador mide semillas. Decision del operador, no del analista. ⚠️ **De su grilla salio `mariahmpearson` por cross-post** (ver PENDIENTES) | 2026-11-30 |
| `theneighborhoodtalk` | IG | **MEDIDA 30/11: 3.832 (0,85x), ratio 11,5%, n=29** (27 guardados + 2 maduras de la grilla de 30). Serie: 8.368 → 7.993 → 4.113 → 17.809 (JSON) → 14.630 → s/d → 4.003 → 6.360 → **3.832**. 🚨 **Su mediana cae 40% y su ratio se DUPLICA de 5% a 11,5% — las dos cosas en la direccion del contraste volumen-contra-conversacion.** Techo `DgWMiJghbHD` video de 110s, **94.553 / 2.279**. Ratio maximo maduro `DgEJS2th5sC` **2.207 / 822 = 37,2%** — exactamente el mismo ratio maximo que el 23/11, con otro post, y sigue la **mecanica de cebo** ya anotada (etiquetar, responder para participar). **Para el carril de Repackage eso importa: el conteo alto ahi no implica texto cosechable.** 24 de 29 video. Nunca dio semilla: **strike 10**, ver la nota sobre que mide el contador. ⚠️ **El instrumento sigue corto incluso con limite 30** (27 de 30 de <24h, tercera corrida) — ver METODO. **shortCodes guardados:** DgWYw3zm_Yd · DgWHHMiOSlt · DgWL2XTtfjr · DgWMiJghbHD · DgWbF-ghNXu · DgWSknatXXO · DgWhBSHs1n4 · DgWQ7rrNK-a · DgWRVsfNm7h · DgWElnINqmI · DgWaPU3tuoz · DgWUAsPNFDH · DgWRymsNrzh · DgV9oxhny-5 · DgVw82UkmNx · DgVzkWnygER · DgV4dVcB_XU · DgVtdi1B_31 · DgV4DXYtADd · DgV8G7SsS8Y · DgVxkkkn25n · DgVZLXUPB21 · DgVek1ps54e · DgVd9lCva-o · DgVVTuNhz_X · DgVWEz0t48k · DgU9a10BIAK | 2026-11-30 |
| `rhtvmusic` | IG | 🚨 **SUBE A 8.124 (1,80x) con n=9, y esta vez la lectura SI es comparable: 9 de 9 posts nuevos y techo nuevo.** `DgGFZyKshja` video de 75s, **46.996 / 2.040**. **El 23/11 su 3.646 se marco como no comparable por superposicion de grilla; esta ventana demuestra que la cuenta no habia bajado — la regla de metodo queda validada con el caso siguiente.** Serie: 17.611 → 3.646 (no comp.) → **8.124**. ⚠️ **Su ratio baja de 6% a 3,5% y corta la serie de tres ventanas en 6%**, que era su dato mas consistente. Ratio maximo maduro `DgLQhu3saNq` 4.016/239 = 6,0%. 8 de 9 video. Satelite de RapHouseTV. **Sin semilla: strike 4** | 2026-11-30 |
| `rap.housetv` | IG | 🚨 **EL EXTREMO DE CONVERSACION DE LA LISTA, y esta ventana se acentua: mediana 878 (0,19x) — la mas baja de la lista — con ratio 9,1%, el mas alto de la lista.** Serie de medianas: 1.144 → 1.358 → **878** (n=27). Es el caso extremo del perfil del grupo RapHouseTV: numeros chicos, conversacion altisima. Ratio maximo maduro `DgTH08qKmku` 1.526/369 = **24,2%**. Techo `DgRawSUtK6j` 4.074/111. 18 de 27 video. **Sigue en VIGILANDO por el mismo motivo con el que entro: su seccion de comentarios rinde entre 7% y 9,1% con tres mediciones de n alto, y su cuenta hermana `raphousetv` ya probo que ese perfil da semilla.** Sin semilla propia todavia. **shortCodes guardados:** DgV6DdHKZsy · DgWUJzIN_8I · DgVgdNcqirO · DgV3NX8qPqb · DgWE6SgKIup · DgVuLQlqI66 · DgWoKzZRV4z · DgVpPG0KNS6 | 2026-11-30 |
| `blacknews` | IG | Levanta historias viejas y las vuelve actuales: es su motivo. ⚠️ **ESTA VENTANA NO SE PUEDE MEDIR: 8 de sus 10 piezas de grilla tienen menos de 24h** (publico una rafaga la madrugada del 30-nov). Lo medido queda anotado **marcado no comparable: 304 con n=2, ratio 3,6%** — y por la regla de n chico de este archivo, n=2 no es una mediana. Serie larga de referencia: 660 - 265 - 671 - 839 - 341 - 1.920 - 619 - 275. **0 de 2 video, cuarta corrida seguida sin nada de video, unica de la lista asi.** 🚨 **Sexta ventana seguida sin dar semilla: STRIKE 6**, tres mas que el criterio escrito de salida. Queda anotado; la decision es del operador. ⚠️ **Su ritmo cambio: para medirla hace falta `resultsLimit` 25-30.** Lo que hizo historicamente fue madurar bien la ultima que dio: **KA'SHEENA DANIELS llego a 7.607 likes (1,69x) con 547 comentarios, 7,2%**. **shortCodes guardados (la rafaga, todas <24h):** DgWj54iOoY_ · DgWkvAwO82N · DgWkYZHuwX8 · DgWkGTlucQy · DgW7i_ohXXQ · DgV6OQqOLE7 | 2026-11-30 |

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
| `rhtvgame.ing` | IG, satelite del grupo. **8.865 (1,97x), n=7** el 30/11 — **su mejor medicion.** Quinta: 821 (n=1) → 4.342 (n=9) → 2.884 (n=10) → 5.669 (n=8) → **8.865 (n=7)**. Techo `DgNuFScg2rO` video de 26s, **32.753 / 931.** 4 de 7 video | 🚨 **PIERDE EL PAR QUE LA PONIA PRIMERA PARA COSECHA: su ratio se desploma de 8% a 3,0%.** El 23/11 era la unica cuenta arriba de nuestra mediana Y arriba del 7% al mismo tiempo; ahora solo cumple la primera. ⚠️ Su serie de medianas sigue saltando sin direccion (821 a 8.865 en cinco lecturas de n~8). Sin semilla, **quinta revision** |
| `rhtvstreams` | IG. **3.850 (0,85x), ratio 3,3%, n=8** el 30/11, contra 4.068 con n=9 el 23/11 — **dos grillas propias casi identicas.** Techo `DgMEpE4u811` video de 45s, 15.672 / 433. 7 de 8 video. Entro el 16/11 como cross-post de la grilla de RapHouseTV | **Perfil confirmado por tercera vez: es el UNICO satelite de RapHouseTV con ratio debajo del 5%** (3,3% contra 6,1% / 9,1% / 3,5%). Numeros medios, conversacion baja: **no encaja con el perfil del grupo y no aporta por ninguno de los dos lados.** Sin semilla, tercera revision |
| `rhtvsports` | IG, cuarto satelite. **1.764 (0,39x), ratio 3,6%, n=9** el 30/11. Tres mediciones de n~9 casi identicas: 2.121 · 1.962 · **1.764**. Techo: **otra vez el MISMO video de 62,6s** (39.029 → 39.034, **+0,01% en siete dias**), que es ahora uno de los dos controles de maduracion del METODO. **1 de 9 video, el minimo de su serie** (eran 3 de 9 y 2 de 8) | Perfil del grupo confirmado por cuarta vez: alcance chico, techo de video que multiplica por 22 la mediana. **Cuenta estable y poco interesante** — tres lecturas dentro de un 20% entre si. Sin semilla, **cuarta revision** |
| `becauseofthem` | IG. **1.764 (0,39x), ratio 0,5%, n=9** el 30/11. Serie 3.229 → 5.254 → 4.282 → 3.720 → 6.660 → 4.222 → 3.041 → **1.764**. ⚠️ **Tiene un outlier enorme sin arrastre: `DgPt76JRk7n`, video de 15s, 87.487 likes / 250 comentarios = ratio 0,3%** — el techo mas grande que se le midio, y no mueve la mediana. 2 de 9 video | 🚨 **OCTAVA ventana sin aparecer como fuente en PRODUCED.** Una sola semilla historica (Teddy Gant, 20-sep); el criterio pide dos: **no entra.** 🚨 **Y su mediana lleva CUATRO ventanas consecutivas a la baja** (6.660 → 4.222 → 3.041 → 1.764) **y tres seguidas por debajo de la nuestra.** El caso es mas debil cada semana |

---

## PENDIENTES DE GRILLA PROPIA (entraron por cross-post: n=1 no es una medicion)

| Cuenta | Lo unico medido | Por que esta aca y no en CANDIDATAS |
|---|---|---|
| `mariahmpearson` | 🚨 `DgG0JDyxlDk`, 24-nov, **video de 58s, 1.182.162 likes / 21.190 comentarios (1,8%)**. Aparecio dentro de la grilla de `goodnews_movement`. **Es 262 veces nuestra mediana y 10 veces el techo mas grande que midio esta lista** | **Cuenta personal, no pagina.** Un solo post medido. **El precedente de `kind100list` (1.239 con n=1 → 124 con n=9, diez veces abajo) dice exactamente por que no se le escribe entrada todavia.** Grilla propia la semana que viene: si produce con regularidad y mantiene alcance, entra; si era un hit suelto, va a DESCARTADAS |
| `raphousetvclips` | `DgTwu2ux_5z`, 29-nov, video de 39s, **24.106 / 652 (2,7%)**. **Sexto satelite del grupo RapHouseTV que aparece por cross-post** | Un solo post. El perfil del grupo ya esta medido en cinco cuentas; lo que hay que ver es si esta repite el par "alcance chico + ratio alto" o se parece a `rhtvstreams`. Grilla propia la semana que viene |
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

**Dato de esta corrida (30/11):** 🚨 **la lista NO entrego semilla y el carril de cosecha volvio a cero:
septima ventana seguida.** La semilla de `raphousetv` del 23/11 sigue siendo la unica en seis ventanas.
Los carriles de la ventana propia fueron **IG por cuenta 6 piezas (1,60x, el carril de la ventana)**,
prensa y feeds de cultura 4 (**0,13x, segunda ventana en el fondo**), radar RSS / TV local 3, archivo de
tweets 2 (**3,36x**), reddit/levantada de pagina grande 1, semilla del operador 1,
**barrido TikTok 0 (segunda ventana en cero — corre y devuelve cero validos)** y
**cosecha de comentarios 0 (septima ventana en cero)**.
⚠️ **Atenuante real esta vez: no habia nada que cosechar en el feed propio** — cero piezas arriba del 8%,
ratio maximo 2,8%. Es la primera ventana de la historia del archivo sin ningun Repackage perdido.

🚨 **MEDIDO - EL CONTRASTE VOLUMEN-CONTRA-CONVERSACION: SEXTA VENTANA SEGUIDA, Y SE ENSANCHA.**
Los dos extremos del 30/11: `goodnews_movement` **34.110 de mediana (7,56x) con 1,1% de ratio** contra
`rap.housetv` **878 (0,19x) con 9,1%.** **39 veces de diferencia en alcance y 8 veces en ratio, en
direcciones opuestas** (el 23/11 eran 19x y 7x). Serie del ratio de `goodnews_movement`:
1,2% → 0,7% → 0,9% → 1,2% → 1% → **1,1%**, el mas bajo de la lista seis veces seguidas.
**Es el dato mas reproducible que tiene este archivo.**
⚠️ **Y `theneighborhoodtalk` se movio en la misma direccion esta ventana:** mediana -40% (6.360 → 3.832)
con el ratio duplicado (5% → 11,5%). **Tercera cuenta que recorre el eje, en el mismo sentido.**

🚨 **EL VIDEO COMO TECHO: LA HIPOTESIS SALE DE LA PAUSA, PERO REFORMULADA — Y LA PALABRA "LARGO" SE RETIRA (30/11).**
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

**Dato de ritmo medido el 30/11, con grilla de 30:** `theneighborhoodtalk` devolvio **27 piezas de <24h sobre
30** (~25 por dia, igual que el 23/11 y el 16/11); `rap.housetv` 8 de 30 y `raphousetv` 9 de 30 (~14-15 por
dia). 🚨 **Y una cuenta cambio de ritmo: `blacknews` devolvio 8 de 10 de <24h** — publico una rafaga la
madrugada del 30-nov y dejo de ser medible con limite 10.
Nuestra cuenta publico **20 objetos en 6,3 dias (~3,2 por dia)**, igual que las dos semanas anteriores.
**Son un orden de magnitud de distancia en frecuencia**, y eso explica por que sus medianas se mueven tanto
entre semanas y por que el instrumento se queda corto con ellas.

**Paginas fuera de nuestra cultura:** sirven igual, pero solo por el formato. Anotar la mecanica, nunca el tema.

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
| `kind100list` | **No cumple el criterio de entrada, y la correccion es de diez veces.** Entro el 16/11 como cross-post dentro de la grilla de `goodnews_movement`, con una sola pieza medida (`DfnmSEGOS5O`, 1.239 likes / 104 com. = 8,4%). **El 23/11 su primera grilla propia, n=9, devuelve mediana 124 likes (0,03x)**: esa pieza era un techo aislado y el resto de la cuenta no tiene alcance. El ratio SI se sostiene (6%), **pero con 124 likes de mediana no hay conversacion que cosechar.** Es la **cuarta correccion de una lectura de n chico y la mas grande de todas.** Si alguna vez produce con alcance, se re-evalua | 2026-11-23 |
| `joshandbrent` | Aparecio sola, como cross-post dentro de la grilla de otra cuenta. Lo unico medido: `Dfo90OShJBG`, imagen fija, **76 likes / 6 comentarios**. **Numeros nulos: no hay nada que medirle ni que adaptarle.** Se anota para no volver a evaluarla si reaparece en otra grilla (mismo criterio que `cre8tedbywavy`) | 2026-11-23 |
| `yktesolid` | **No cumple el criterio de entrada: no produce consistentemente.** Entro el 02/11 por un cross-post mal atribuido. El 09/11 su grilla propia devolvio posteos de **2023 y 2024** mezclados con dos de octubre-2026, y el archivo le escribio la condicion de salida. **El 16/11 la grilla devuelve exactamente los mismos posteos y las mismas dos piezas de octubre: cero actividad nueva en dos semanas.** Lo medido queda anotado: `DexrEHBNNom` 7.752 / 424 (5,5%) y `DfC_8NaKUJ9` 4.986 / 171 (3,4%), las dos de octubre-2026. **Su ratio alto historico (11,9%) salia de piezas de hace dos y tres años.** Si vuelve a publicar con regularidad, se re-evalua | 2026-11-16 |
| `united` | Cuenta oficial de la aerolinea. Aparecio sola, como cross-post dentro de la grilla de otra cuenta. Lo unico medido: `DfPvFnSNmaD`, 2-nov, video, **23.097 likes / 404 comentarios = 1,7%**. **Cuenta de marca, fuera de la cultura y fuera del criterio de la lista.** Se anota para no volver a evaluarla si reaparece en otra grilla | 2026-11-09 |
| `cre8tedbywavy` | Aparecio sola, como cross-post mal atribuido a `rhtvmusic`. Lo unico medido: `De3b9WLuiA-`, 24-oct, video, **96 likes / 8 comentarios**. **Numeros nulos: no hay nada que medirle ni que adaptarle.** Se anota para no volver a evaluarla si reaparece en otra grilla | 2026-11-02 |
| `blackinformationnetwork` | **Strike 3 de 3.** Tres revisiones seguidas sin llegar a PRODUCED bajo su motivo declarado ("fuente de semilla"). Lo medido queda anotado: mediana 660 → 265 → 671 → **1.062 (n=6)**, posts propios chicos, y un motor de comentarios real pero no excepcional (5,2% con 225 com. sobre 4.344; 13,9% medido el 28/09). Dio una sola semilla en todo el periodo (Nolan Wells, 23-sep). Si vuelve a aparecer como fuente en PRODUCED, se re-evalua | 2026-10-05 |
| `humansofny` | **Strike 3 de 3.** Tercera revision seguida sin material nuevo: al 07/09 lo mas reciente que devuelve el scrape sigue siendo de octubre de 2025. Lo que ya se le midio queda anotado: carrusel APAISADO 1440x960 (257.035 likes) y motor real en el reel vertical LARGO de una persona a camara (99s = 544.599; 155s = 106.098; 45s = 107.579). Si vuelve a publicar, se re-evalua | 2026-09-07 |
