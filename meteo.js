// Curso de Meteorología. Mismo formato que el curso de Astronomía:
// intuición, desarrollo, ejemplo resuelto, ejercicios, práctica y resumen.
// Las animaciones 3D están en fig-meteo3d.js y se insertan con <div data-widget="..."></div>.
// Los identificadores de lección empiezan por "met-" para que la página sepa a qué curso pertenecen.
(function () {
const R = String.raw;

const FUENTES = {
  stull: R`<li>Stull, R. (2017). <em>Practical Meteorology: An Algebra-based Survey of Atmospheric Science</em>. University of British Columbia. <a href="https://www.eoas.ubc.ca/books/Practical_Meteorology/" target="_blank" rel="noopener">Libro de texto gratuito</a>.</li>`,
  wh: R`<li>Wallace, J. M. y Hobbs, P. V. (2006). <em>Atmospheric Science: An Introductory Survey</em>, 2.ª ed. Academic Press.</li>`,
  ahrens: R`<li>Ahrens, C. D. y Henson, R. (2021). <em>Meteorology Today</em>, 13.ª ed. Cengage.</li>`,
  holton: R`<li>Holton, J. R. y Hakim, G. J. (2013). <em>An Introduction to Dynamic Meteorology</em>, 5.ª ed. Academic Press.</li>`
};
function fuentes(list) { return '<h3>Fuentes</h3><ul class="fuentes">' + list.join("") + "</ul>"; }

const LESSONS = [

  /* ───────────────────────── LECCIÓN 1 ───────────────────────── */
  {
    id: "met-1", n: 1, fase: 0, codigo: "M0.1",
    titulo: "La atmósfera: composición y capas",
    sub: "De qué está hecho el aire, por qué la presión cae con la altura y por qué la temperatura sube y baja por capas.",
    horas: "3 a 4 horas",
    contexto: "Composición del aire seco (N2 78,08 %, O2 20,95 %, Ar 0,93 %, CO2 ~0,042 %), vapor de agua 0-4 %. Ley de los gases ideales p = ρ R_d T con R_d = 287 J/(kg·K). Equilibrio hidrostático dp/dz = -ρg. Atmósfera isoterma p = p0 exp(-z/H), altura de escala H = R_d T/g ≈ 7-8 km. Capas: troposfera (gradiente medio 6,5 K/km, tropopausa ~11 km en latitudes medias), estratosfera (calentamiento por ozono), mesosfera, termosfera. Atmósfera Estándar de EE. UU. 1976.",
    secciones: [
      { id: "intuicion", titulo: "Intuición", html: R`
<p class="lead">La atmósfera es una capa de gas sorprendentemente fina sujeta por la gravedad. Si la Tierra fuera una manzana, todo el aire respirable cabría en el grosor de su piel.</p>
<p>El aire tiene peso. Sobre cada metro cuadrado del suelo hay unos 10 000 kg de aire, y ese peso es lo que mide un barómetro: unos 1013 hPa a nivel del mar. Al subir dejas aire por debajo, así que tienes menos peso encima y la presión baja. Como el aire es compresible, las capas bajas están más apretadas que las altas: la mitad de toda la masa de la atmósfera está por debajo de 5,5 km.</p>
<p>La temperatura no baja sin más con la altura. Baja en la troposfera porque el aire se calienta desde el suelo, que es lo que absorbe la luz del Sol. Vuelve a subir en la estratosfera porque allí el ozono absorbe la radiación ultravioleta. Esas inversiones dividen la atmósfera en capas.</p>
<div class="nota"><strong>Para un ingeniero.</strong> El perfil de presión es una exponencial decreciente, como la atenuación de una línea con pérdidas. Igual que en una línea se habla de dB por kilómetro, aquí se habla de una <em>altura de escala</em>: la distancia en la que la presión cae un factor $e$.</div>
<p>Sube el globo sonda y observa cómo cambian la temperatura, la presión y la densidad. Gira la figura arrastrando.</p>
<div data-widget="atm3d"></div>` },

      { id: "desarrollo", titulo: "Desarrollo", html: R`
<h3>1. Composición del aire</h3>
<div class="tabla"><table>
<thead><tr><th>Gas</th><th>Fracción en volumen (aire seco)</th><th>Papel</th></tr></thead>
<tbody>
<tr><td>Nitrógeno, N₂</td><td>78,08 %</td><td>Casi inerte</td></tr>
<tr><td>Oxígeno, O₂</td><td>20,95 %</td><td>Respiración, química</td></tr>
<tr><td>Argón, Ar</td><td>0,93 %</td><td>Inerte</td></tr>
<tr><td>Dióxido de carbono, CO₂</td><td>≈ 0,042 % (420 ppm)</td><td>Gas de efecto invernadero; sube unos 2 a 3 ppm al año</td></tr>
<tr><td>Vapor de agua, H₂O</td><td>0 a 4 %, muy variable</td><td>Nubes, lluvia, el principal gas de efecto invernadero</td></tr>
<tr><td>Ozono, O₃</td><td>trazas, máximo hacia 25 km</td><td>Absorbe el ultravioleta</td></tr>
</tbody></table></div>
<p>Los porcentajes se dan para aire <em>seco</em> porque el vapor de agua varía tanto que cambiaría todos los demás números. Los gases que menos abundan son los que más importan para el clima: CO₂, vapor y ozono absorben radiación infrarroja o ultravioleta, y el nitrógeno y el oxígeno casi no.</p>

<h3>2. La ecuación de estado</h3>
<p>El aire se comporta casi exactamente como un gas ideal. En meteorología se escribe por unidad de masa, con la constante específica del aire seco $R_d$:</p>
$$p = \rho R_d T, \qquad R_d = 287\ \text{J kg}^{-1}\text{K}^{-1}$$
<p>Aquí $p$ es la presión en pascales, $\rho$ la densidad en kg/m³ y $T$ la temperatura <em>absoluta</em>, en kelvin. Con $p = 101\,325$ Pa y $T = 288{,}15$ K sale $\rho \approx 1{,}225$ kg/m³: un metro cúbico de aire pesa algo más de un kilo.</p>

<h3>3. El equilibrio hidrostático</h3>
<p>Toma una lámina horizontal de aire de área $A$ y espesor $dz$. Por debajo la empuja hacia arriba la presión $p$; por encima la empuja hacia abajo $p + dp$; y su peso es $\rho g A\, dz$. Si la lámina no acelera, las fuerzas se equilibran:</p>
$$pA - (p+dp)A - \rho g A\,dz = 0 \quad\Longrightarrow\quad \frac{dp}{dz} = -\rho g$$
<p>Es la ecuación más usada de toda la meteorología. Dice que la presión cae más deprisa donde el aire es más denso.</p>

<h3>4. La presión cae de forma exponencial</h3>
<p>Sustituye la densidad de la ecuación de estado, $\rho = p/(R_d T)$, en la ecuación hidrostática y separa variables:</p>
$$\frac{dp}{p} = -\frac{g}{R_d T}\,dz$$
<p>Si la temperatura fuera constante, al integrar entre el suelo ($p_0$) y la altura $z$ quedaría un logaritmo, y al deshacerlo una exponencial:</p>
$$\ln\frac{p}{p_0} = -\frac{z}{H} \quad\Longrightarrow\quad p = p_0\, e^{-z/H}, \qquad H = \frac{R_d T}{g}$$
<p>$H$ es la <em>altura de escala</em>. Con $T \approx 250$ a 290 K, $H$ vale entre 7,3 y 8,5 km. En los ejercicios usaremos $H = 8$ km cuando no se diga otra cosa. Cerca del suelo, 1 hPa equivale a unos 8 m de altura, que es como funciona el altímetro de un avión o de un reloj de montaña.</p>
<div class="nota"><strong>Masa por encima.</strong> Como $p$ es el peso del aire que hay por encima, $p/p_0$ es la fracción de la masa de la atmósfera que queda sobre ti. A 5,5 km, $p \approx 500$ hPa: has dejado debajo la mitad del aire.</div>

<h3>5. La estructura térmica</h3>
<div class="tabla"><table>
<thead><tr><th>Capa</th><th>Altitud</th><th>Temperatura</th><th>Por qué</th></tr></thead>
<tbody>
<tr><td>Troposfera</td><td>0 a 8–18 km</td><td>baja unos 6,5 °C/km</td><td>Se calienta desde el suelo; contiene el tiempo atmosférico</td></tr>
<tr><td>Estratosfera</td><td>hasta ~50 km</td><td>sube</td><td>El ozono absorbe el ultravioleta</td></tr>
<tr><td>Mesosfera</td><td>hasta ~85 km</td><td>baja hasta ~−90 °C</td><td>Poco ozono y enfriamiento por emisión de CO₂</td></tr>
<tr><td>Termosfera</td><td>por encima</td><td>sube mucho</td><td>Absorbe el ultravioleta extremo; casi vacío</td></tr>
</tbody></table></div>
<p>La tropopausa está a unos 16–18 km en el ecuador y a 8–10 km en los polos, porque la troposfera tropical es más cálida y, por tanto, más «gruesa» (su $H$ es mayor). La inversión de la estratosfera actúa como una tapa: por eso los yunques de los cumulonimbos se aplanan al llegar a ella.</p>
<p>La figura usa la <em>Atmósfera Estándar de EE. UU. de 1976</em>, un perfil de referencia que define el gradiente de cada tramo. La atmósfera real de un día concreto se mide con radiosondeos y se separa de este perfil en varios grados.</p>
` + fuentes([FUENTES.wh, FUENTES.stull,
  R`<li>NOAA, NASA y USAF (1976). <em>U.S. Standard Atmosphere, 1976</em>. NASA TM-X-74335.</li>`,
  R`<li>NOAA Global Monitoring Laboratory. <a href="https://gml.noaa.gov/ccgg/trends/" target="_blank" rel="noopener">Tendencias del CO₂ en Mauna Loa</a>.</li>`]) },

      { id: "ejemplo", titulo: "Ejemplo resuelto", html: R`
<h3>¿Qué presión hay en la cima del Teide y en la del Everest?</h3>
<p>Usamos la fórmula exponencial con $H = 8$ km y $p_0 = 1013$ hPa. El Teide mide 3718 m:</p>
$$p = 1013\ e^{-3{,}718/8} = 1013 \times e^{-0{,}465} = 1013 \times 0{,}628 \approx 636\ \text{hPa}$$
<p>Por encima del Teide queda el 63 % del aire. En el Everest, a 8849 m:</p>
$$p = 1013\ e^{-8{,}849/8} = 1013 \times 0{,}331 \approx 335\ \text{hPa}$$
<p>Un tercio de la presión del nivel del mar, y por tanto un tercio del oxígeno por respiración. Las medidas reales en la cima rondan 330–340 hPa, muy cerca de la estimación.</p>
<h3>¿Por qué la cuenta funciona aunque la temperatura no sea constante?</h3>
<p>Porque $H$ depende de $T$ en kelvin, y entre 290 K y 220 K solo cambia un 25 %. Si se quiere más precisión, se usa la temperatura media de la capa: es la <em>ecuación hipsométrica</em>, con la que los meteorólogos calculan el espesor entre dos niveles de presión.</p>
$$z_2 - z_1 = \frac{R_d \overline{T}}{g}\ \ln\frac{p_1}{p_2}$$
<p>Un espesor grande entre 1000 y 500 hPa significa aire cálido; uno pequeño, aire frío. Es una de las primeras cosas que se mira en un mapa de altura.</p>` },

      { id: "ejercicios", titulo: "Ejercicios", ejercicios: [
        { id: "e1", nivel: 1, titulo: "El aire como gas ideal",
          enunciado: R`<p>Usa $R_d = 287$ J/(kg·K) y $g = 9{,}81$ m/s².</p>`,
          partes: [
            { id: "a", pregunta: R`Densidad del aire a nivel del mar con $p = 101\,325$ Pa y $T = 15$ °C.`, tipo: "num", unidad: "kg/m³", respuesta: 1.225,
              errores: [{ v: 23.54, msg: "Has usado la temperatura en grados Celsius. En la ecuación de estado va siempre en kelvin." }],
              pistas: ["Despeja ρ = p / (R_d T). Pasa primero 15 °C a kelvin sumando 273,15."],
              solucion: R`$\rho = \dfrac{101\,325}{287 \times 288{,}15} = 1{,}225$ kg/m³.` },
            { id: "b", pregunta: R`Altura de escala $H$ de una atmósfera a 250 K.`, tipo: "num", unidad: "km", respuesta: 7.31,
              errores: [{ v: 7314, msg: "El valor es correcto, pero en metros. Se pide en kilómetros." }],
              pistas: ["H = R_d T / g. El resultado sale en metros."],
              solucion: R`$H = \dfrac{287 \times 250}{9{,}81} = 7314$ m $\approx 7{,}31$ km.` }
          ] },
        { id: "e2", nivel: 2, titulo: "Dónde está el aire",
          enunciado: R`<p>Toma $p_0 = 1013$ hPa y $H = 8$ km.</p>`,
          partes: [
            { id: "a", pregunta: "Presión a 5,5 km de altura.", tipo: "num", unidad: "hPa", respuesta: 509, tol: 0.02,
              pistas: ["p = p₀ · e^(−z/H), con z y H en las mismas unidades."],
              solucion: R`$p = 1013\, e^{-5{,}5/8} = 1013 \times 0{,}503 = 509$ hPa. La mitad de la atmósfera queda por debajo.` },
            { id: "b", pregunta: "¿A qué altura la presión es el 1 % de la del suelo?", tipo: "num", unidad: "km", respuesta: 36.8, tol: 0.02,
              errores: [{ v: 16, msg: "Has usado el logaritmo decimal. La exponencial se deshace con el logaritmo natural, ln." }],
              pistas: ["Despeja z de p/p₀ = e^(−z/H): toma logaritmos neperianos.", "z = H · ln(p₀/p) = 8 · ln(100)."],
              solucion: R`$z = H \ln\dfrac{p_0}{p} = 8 \ln 100 = 8 \times 4{,}605 = 36{,}8$ km. El 99 % del aire está por debajo, en plena estratosfera.` },
            { id: "c", pregunta: "¿Qué porcentaje de la masa de la atmósfera está por debajo de 11 km?", tipo: "num", unidad: "%", respuesta: 74.7, tol: 0.02,
              errores: [{ v: 25.3, msg: "Ese es el porcentaje que queda por encima. Se pide el de debajo." }],
              pistas: ["p/p₀ es la fracción de masa por encima. La de debajo es 1 menos eso."],
              solucion: R`Por encima: $e^{-11/8} = 0{,}253$. Por debajo: $1 - 0{,}253 = 0{,}747$, el 75 %. Tres cuartas partes del aire están en la troposfera.` }
          ] },
        { id: "e3", nivel: 3, titulo: "La temperatura en la montaña",
          enunciado: R`<p>Una mañana de primavera, en Madrid (667 m) hay 12 °C. Supón el gradiente medio de la troposfera, 6,5 °C/km.</p>`,
          partes: [
            { id: "a", pregunta: "Temperatura esperada en el puerto de Navacerrada (1858 m).", tipo: "num", unidad: "°C", respuesta: 4.26, tol: 0.05,
              errores: [{ v: -0.08, msg: "Has aplicado el gradiente a toda la altitud del puerto. Solo cuenta el desnivel desde Madrid." }],
              pistas: ["Calcula primero el desnivel en kilómetros.", "Desnivel 1,191 km por 6,5 °C/km."],
              solucion: R`$\Delta z = 1{,}191$ km, $\Delta T = 6{,}5 \times 1{,}191 = 7{,}7$ °C. Queda $12 - 7{,}7 = 4{,}3$ °C.` },
            { id: "b", pregunta: "Con 15 °C a nivel del mar y la tropopausa a 11 km, ¿qué temperatura hay en la tropopausa?", tipo: "num", unidad: "°C", respuesta: -56.5, tol: 0.01,
              errores: [{ v: 86.5, msg: "El gradiente es una disminución: la temperatura baja con la altura." }],
              pistas: ["La temperatura baja 6,5 °C por cada kilómetro durante 11 km."],
              solucion: R`$15 - 6{,}5 \times 11 = 15 - 71{,}5 = -56{,}5$ °C, el valor de la Atmósfera Estándar.` },
            { id: "c", pregunta: "¿Por qué la temperatura aumenta con la altura en la estratosfera?", tipo: "opcion",
              opciones: ["Porque está más cerca del Sol.", "Porque el ozono absorbe la radiación ultravioleta y calienta el aire.", "Porque el aire de arriba se comprime al bajar.", "Porque allí se forman las nubes y liberan calor."],
              respuesta: 1,
              pistas: ["Piensa en qué gas abunda especialmente entre 15 y 35 km y qué absorbe."],
              solucion: R`El ozono absorbe el ultravioleta solar (entre 200 y 300 nm) y convierte esa energía en calor. La distancia al Sol no cambia de forma apreciable en unos kilómetros.` }
          ] }
      ] },

      { id: "practica", titulo: "Práctica", html: R`
<h3>Con el móvil: mide la presión con la altura</h3>
<p>Muchos móviles llevan un barómetro. Aplicaciones gratuitas como <em>phyphox</em> (de la Universidad RWTH Aquisgrán) muestran su lectura en hPa.</p>
<ol>
<li>Mide la presión en la planta baja de un edificio alto o al pie de una cuesta. Espera un minuto a que se estabilice.</li>
<li>Sube al último piso o a lo alto de la cuesta y mide otra vez.</li>
<li>Calcula el desnivel con $\Delta z = H \ln(p_1/p_2)$, o con la regla rápida de 8 m por hPa, y compáralo con la altura real.</li>
</ol>
<h3>Con el ordenador: un radiosondeo real</h3>
<p>Dos veces al día, a las 00 y a las 12 UTC, se lanzan globos sonda desde cientos de estaciones. La Universidad de Wyoming publica sus datos en <a href="https://weather.uwyo.edu/upperair/sounding.html" target="_blank" rel="noopener">weather.uwyo.edu/upperair</a>. Busca la estación de Madrid (08221) o la más cercana a ti y localiza la tropopausa: el nivel en el que la temperatura deja de bajar.</p>`,
        notas: [{ id: "barometro", label: "Tus dos presiones, el desnivel calculado y el real" }],
        tareasTitulo: "Lista",
        tareasIntro: "",
        tareas: [
          { id: "t1", texto: "Medir la presión en dos alturas distintas." },
          { id: "t2", texto: "Calcular el desnivel y compararlo con el real." },
          { id: "t3", texto: "Abrir un radiosondeo y anotar la altura y la temperatura de la tropopausa." }
        ],
        notas2: [{ id: "sondeo", label: "Radiosondeo: estación, fecha, altura y temperatura de la tropopausa" }] },

      { id: "resumen", titulo: "Resumen", puntos: [
        R`<strong>El aire seco es 78 % nitrógeno, 21 % oxígeno y 1 % argón.</strong> Los gases minoritarios (vapor, CO₂, ozono) son los que controlan la radiación.`,
        R`<strong>Ecuación de estado</strong> $p = \rho R_d T$ y <strong>equilibrio hidrostático</strong> $dp/dz = -\rho g$: las dos ecuaciones básicas.`,
        R`<strong>La presión cae de forma exponencial,</strong> $p = p_0 e^{-z/H}$ con $H \approx 8$ km. A 5,5 km queda la mitad del aire.`,
        R`<strong>Las capas se definen por la temperatura:</strong> troposfera (baja 6,5 °C/km), estratosfera (sube por el ozono), mesosfera y termosfera.`
      ] }
    ]
  },

  /* ───────────────────────── LECCIÓN 2 ───────────────────────── */
  {
    id: "met-2", n: 2, fase: 1, codigo: "M1.1",
    titulo: "Radiación, balance de energía y estaciones",
    sub: "De dónde sale la energía que mueve el tiempo, por qué hay efecto invernadero y por qué hay estaciones.",
    horas: "4 horas",
    contexto: "Cuerpo negro: Stefan-Boltzmann E = σT⁴ (σ = 5,67e-8), Wien λmax = 2898 µm·K / T. Constante solar 1361 W/m² (Kopp y Lean 2011). Temperatura de equilibrio Te = [S(1-α)/(4σ)]^(1/4) = 255 K con albedo 0,30; efecto invernadero de 33 K. Balance global de Trenberth, Fasullo y Kiehl (2009): 341 W/m² entrantes, 102 reflejados, 239 absorbidos y emitidos. Estaciones por la inclinación del eje (23,44°): declinación, altura del Sol a mediodía 90 - |φ - δ|, duración del día cos h0 = -tan φ tan δ, insolación diaria Q = (S0/π)(h0 sinφ sinδ + cosφ cosδ sin h0).",
    secciones: [
      { id: "intuicion", titulo: "Intuición", html: R`
<p class="lead">Todo el tiempo atmosférico es una máquina térmica que intenta repartir el calor que el Sol deja de forma desigual.</p>
<p>La Tierra recibe energía del Sol en forma de luz visible y la devuelve al espacio como radiación infrarroja. Si entra más de lo que sale, se calienta; si sale más, se enfría. A lo largo de un año la cuenta global sale casi a cero, pero no en cada sitio: el ecuador recibe mucha más energía de la que emite y los polos al revés. El viento y las corrientes oceánicas son la respuesta a ese desequilibrio.</p>
<p>Las estaciones no se deben a que la Tierra se acerque o se aleje del Sol. De hecho, la Tierra está más cerca del Sol a principios de enero. Se deben a que el eje está inclinado 23,44°: en verano el Sol sube más alto y está más horas sobre el horizonte, así que cada metro cuadrado recibe más energía.</p>
<div class="nota"><strong>Para un ingeniero.</strong> La luz que llega con un ángulo bajo se reparte sobre más superficie. Es el mismo factor coseno que aparece en la ganancia de una antena fuera de su eje o en la potencia que recibe un panel solar mal orientado.</div>
<p>Mueve el día del año y la latitud. Observa cómo cambian la zona iluminada, la altura del Sol y la energía diaria recibida.</p>
<div data-widget="estaciones3d"></div>` },

      { id: "desarrollo", titulo: "Desarrollo", html: R`
<h3>1. Radiación de cuerpo negro</h3>
<p>Todo cuerpo emite radiación según su temperatura. Un cuerpo negro ideal emite, por unidad de superficie, una potencia que crece con la cuarta potencia de la temperatura (ley de Stefan-Boltzmann):</p>
$$E = \sigma T^4, \qquad \sigma = 5{,}67 \times 10^{-8}\ \text{W m}^{-2}\text{K}^{-4}$$
<p>Y emite sobre todo alrededor de una longitud de onda que es inversamente proporcional a la temperatura (ley de Wien):</p>
$$\lambda_{\max} = \frac{2898\ \mu\text{m·K}}{T}$$
<p>El Sol, a 5772 K, emite con máximo en 0,5 µm (luz visible). La Tierra, a unos 288 K, emite con máximo en 10 µm (infrarrojo térmico). Por eso se habla de radiación de <em>onda corta</em> (la solar) y de <em>onda larga</em> (la terrestre): apenas se solapan, y la atmósfera las trata de forma muy distinta.</p>

<h3>2. La temperatura de equilibrio de un planeta</h3>
<p>Fuera de la atmósfera llegan $S_0 = 1361$ W/m² perpendiculares a los rayos (la <em>constante solar</em>). La Tierra intercepta esa luz con su sección, un círculo de área $\pi a^2$, pero la emite por toda su superficie, $4\pi a^2$. Además refleja una fracción $\alpha \approx 0{,}30$ (el <em>albedo</em>). Si lo absorbido iguala a lo emitido:</p>
$$S_0 (1-\alpha)\,\pi a^2 = \sigma T_e^4 \cdot 4\pi a^2 \quad\Longrightarrow\quad T_e = \left[\frac{S_0(1-\alpha)}{4\sigma}\right]^{1/4}$$
<p>Sale $T_e \approx 255$ K, es decir, −18 °C. La temperatura media real de la superficie es de unos 288 K (15 °C). La diferencia, 33 K, es el <strong>efecto invernadero</strong>: el vapor de agua, el CO₂ y otros gases dejan pasar casi toda la luz visible pero absorben buena parte del infrarrojo que emite el suelo, y lo reemiten en parte hacia abajo.</p>

<h3>3. El balance global de energía</h3>
<p>Promediado sobre todo el planeta y todo el año, entran $S_0/4 = 341$ W/m². Según la estimación de Trenberth, Fasullo y Kiehl (2009):</p>
<div class="tabla"><table>
<thead><tr><th>Flujo</th><th>W/m²</th></tr></thead>
<tbody>
<tr><td>Solar entrante en el tope de la atmósfera</td><td>341</td></tr>
<tr><td>Reflejado por nubes, aerosoles y superficie</td><td>102</td></tr>
<tr><td>Absorbido (atmósfera + superficie)</td><td>239</td></tr>
<tr><td>Infrarrojo emitido al espacio</td><td>239</td></tr>
<tr><td>Infrarrojo emitido por la superficie</td><td>396</td></tr>
<tr><td>Infrarrojo devuelto por la atmósfera a la superficie</td><td>333</td></tr>
</tbody></table></div>
<p>Fíjate en que la superficie emite 396 W/m², más que todo lo que llega del Sol. Puede hacerlo porque recibe 333 W/m² de la propia atmósfera. Medidas por satélite más recientes muestran un pequeño exceso de entrada, del orden de 1 W/m², que es el calentamiento global en curso.</p>

<h3>4. Por qué hay estaciones</h3>
<p>El eje de la Tierra forma 23,44° con la perpendicular a su órbita y apunta siempre hacia la misma dirección del espacio. A lo largo del año cambia la <em>declinación</em> $\delta$ del Sol: la latitud en la que el Sol pasa por el cénit a mediodía. Va de +23,44° (solsticio de junio) a −23,44° (solsticio de diciembre), pasando por 0° en los equinoccios.</p>
<p>A mediodía, el Sol está a una altura sobre el horizonte que depende de tu latitud $\varphi$:</p>
$$h_{\text{mediodía}} = 90^\circ - |\varphi - \delta|$$
<p>La duración del día sale del ángulo horario de la salida del Sol, $h_0$:</p>
$$\cos h_0 = -\tan\varphi\,\tan\delta, \qquad \text{horas de luz} = \frac{24}{\pi}\,h_0\ \ (h_0\ \text{en radianes})$$
<p>Y la energía media que llega en un día a una superficie horizontal en el tope de la atmósfera es:</p>
$$\overline{Q} = \frac{S_0}{\pi}\left(\frac{\bar d}{d}\right)^2 \left( h_0 \sin\varphi \sin\delta + \cos\varphi\cos\delta \sin h_0 \right)$$
<p>Los dos efectos van juntos: en verano el Sol está más alto (los rayos se concentran) y más horas. La distancia al Sol solo cambia la energía un ±3,3 %.</p>
<div class="nota"><strong>Un resultado que sorprende.</strong> En el solsticio de junio, el Polo Norte recibe en el tope de la atmósfera más energía diaria que el ecuador: unos 520 W/m² frente a unos 390. Tiene Sol las 24 horas. Aun así sigue siendo frío porque el hielo refleja mucha luz y la mayor parte del año recibe muy poca.</div>
` + fuentes([FUENTES.wh,
  R`<li>Trenberth, K. E., Fasullo, J. T. y Kiehl, J. (2009). Earth's global energy budget. <em>Bulletin of the American Meteorological Society</em>, 90, 311–324. <a href="https://doi.org/10.1175/2008BAMS2634.1" target="_blank" rel="noopener">doi:10.1175/2008BAMS2634.1</a></li>`,
  R`<li>Kopp, G. y Lean, J. L. (2011). A new, lower value of total solar irradiance. <em>Geophysical Research Letters</em>, 38, L01706. <a href="https://doi.org/10.1029/2010GL045777" target="_blank" rel="noopener">doi:10.1029/2010GL045777</a></li>`,
  FUENTES.stull]) },

      { id: "ejemplo", titulo: "Ejemplo resuelto", html: R`
<h3>¿Cuánto cambia el Sol en Madrid entre verano e invierno?</h3>
<p>Madrid está a $\varphi = 40{,}4°$ N. En el solsticio de junio, $\delta = +23{,}44°$:</p>
$$h = 90° - (40{,}4° - 23{,}44°) = 73{,}0°$$
<p>En el de diciembre, $\delta = -23{,}44°$:</p>
$$h = 90° - (40{,}4° + 23{,}44°) = 26{,}2°$$
<p>La energía que recibe una superficie horizontal es proporcional al seno de la altura del Sol, porque el mismo haz se reparte sobre un área $1/\sin h$ veces mayor:</p>
$$\frac{\sin 73{,}0°}{\sin 26{,}2°} = \frac{0{,}956}{0{,}442} = 2{,}17$$
<p>A mediodía, cada metro cuadrado recibe más del doble de energía en junio que en diciembre. A eso se suman las horas de luz. En junio:</p>
$$\cos h_0 = -\tan 40{,}4° \cdot \tan 23{,}44° = -0{,}851 \times 0{,}434 = -0{,}369 \;\Rightarrow\; h_0 = 111{,}7° = 1{,}949\ \text{rad}$$
$$\text{horas de luz} = \frac{24}{\pi} \times 1{,}949 = 14{,}9\ \text{h}$$
<p>En diciembre el signo cambia y salen 9,1 h. Comprueba ambos valores con la figura 3D.</p>` },

      { id: "ejercicios", titulo: "Ejercicios", ejercicios: [
        { id: "e1", nivel: 1, titulo: "Onda corta y onda larga",
          enunciado: R`<p>Usa la ley de Wien con la constante 2898 µm·K.</p>`,
          partes: [
            { id: "a", pregunta: "Longitud de onda del máximo de emisión del Sol (5772 K).", tipo: "num", unidad: "µm", respuesta: 0.502, tol: 0.02,
              pistas: ["λ = 2898 / T, con T en kelvin. Sale en micrómetros."],
              solucion: R`$\lambda = 2898/5772 = 0{,}502$ µm, en el verde-azul.` },
            { id: "b", pregunta: "Longitud de onda del máximo de emisión de la superficie terrestre (288 K).", tipo: "num", unidad: "µm", respuesta: 10.06, tol: 0.02,
              pistas: ["La misma fórmula con la temperatura de la superficie."],
              solucion: R`$\lambda = 2898/288 = 10{,}1$ µm, en el infrarrojo térmico. Es la banda que miden las cámaras térmicas y la que «ven» los satélites de noche.` },
            { id: "c", pregunta: "¿Cuántas veces más potencia emite cada m² de la superficie del Sol que cada m² de la Tierra?", tipo: "sci", respuesta: 1.61e5, tol: 0.03,
              errores: [{ v: 20.04, msg: "Ese es el cociente de temperaturas. La emisión va con la cuarta potencia." }, { v: 401.7, msg: "Has elevado al cuadrado. La ley de Stefan-Boltzmann usa la cuarta potencia." }],
              pistas: ["E = σT⁴, así que el cociente es (T_Sol / T_Tierra)⁴."],
              solucion: R`$(5772/288)^4 = 20{,}04^4 = 1{,}61 \times 10^{5}$.` }
          ] },
        { id: "e2", nivel: 2, titulo: "Temperatura de equilibrio",
          enunciado: R`<p>$T_e = [S(1-\alpha)/(4\sigma)]^{1/4}$ con $\sigma = 5{,}67 \times 10^{-8}$ W m⁻² K⁻⁴.</p>`,
          partes: [
            { id: "a", pregunta: R`Tierra: $S = 1361$ W/m², $\alpha = 0{,}30$.`, tipo: "num", unidad: "K", respuesta: 254.6, tol: 0.01,
              errores: [{ v: 360, msg: "Te falta el factor 4: la Tierra recibe luz por su sección pero emite por toda su superficie." }],
              pistas: ["Calcula primero 1361 × 0,70 / 4 = 238 W/m². Divide entre σ y haz la raíz cuarta."],
              solucion: R`$\dfrac{1361 \times 0{,}70}{4 \times 5{,}67 \times 10^{-8}} = 4{,}20 \times 10^{9}$ K⁴. Raíz cuarta: 254,6 K, unos −18,6 °C.` },
            { id: "b", pregunta: R`Si el albedo subiera a 0,35 (más nubes bajas), ¿cuál sería $T_e$?`, tipo: "num", unidad: "K", respuesta: 249.9, tol: 0.006,
              pistas: ["Puedes repetir la cuenta, o escalar: T_e va con (1 − α) elevado a 1/4."],
              solucion: R`$254{,}6 \times (0{,}65/0{,}70)^{1/4} = 254{,}6 \times 0{,}982 = 249{,}9$ K. Cinco centésimas de albedo enfrían casi 5 K: las nubes bajas son decisivas en el clima.` },
            { id: "c", pregunta: R`Marte: $S = 586$ W/m², $\alpha = 0{,}25$.`, tipo: "num", unidad: "K", respuesta: 209.8, tol: 0.01,
              pistas: ["La misma fórmula con los datos de Marte."],
              solucion: R`$\left[\dfrac{586 \times 0{,}75}{4 \times 5{,}67 \times 10^{-8}}\right]^{1/4} = 210$ K. La superficie marciana tiene una media de unos 215 K: su atmósfera fina apenas produce efecto invernadero.` }
          ] },
        { id: "e3", nivel: 3, titulo: "El invierno en Madrid",
          enunciado: R`<p>Madrid, $\varphi = 40{,}4°$ N, solsticio de diciembre, $\delta = -23{,}44°$.</p>`,
          partes: [
            { id: "a", pregunta: "Altura del Sol a mediodía.", tipo: "num", unidad: "°", respuesta: 26.16, tol: 0.01,
              pistas: ["h = 90° − |φ − δ|. Cuidado con el signo de δ."],
              solucion: R`$90° - |40{,}4° - (-23{,}44°)| = 90° - 63{,}84° = 26{,}2°$.` },
            { id: "b", pregunta: "Horas de luz ese día.", tipo: "num", unidad: "h", respuesta: 9.11, tol: 0.01,
              errores: [{ v: 14.89, msg: "Esas son las horas de junio. En diciembre δ es negativa y cambia el signo del producto." }],
              pistas: ["cos h₀ = −tan φ · tan δ. Con δ negativa, el coseno sale positivo.", "Pasa h₀ a radianes y multiplica por 24/π."],
              solucion: R`$\cos h_0 = -0{,}851 \times (-0{,}434) = 0{,}369$, $h_0 = 68{,}3° = 1{,}193$ rad. Horas: $\dfrac{24}{\pi} \times 1{,}193 = 9{,}1$ h.` },
            { id: "c", pregunta: "En enero la Tierra está unos 5 millones de km más cerca del Sol que en julio. ¿Por qué entonces hace frío en el hemisferio norte?", tipo: "opcion",
              opciones: ["Porque el efecto de la distancia se compensa con las nubes del invierno.", "Porque el Sol está bajo y pocas horas sobre el horizonte, y eso pesa mucho más que el ±3 % de la distancia.", "Porque en enero la Tierra gira más despacio.", "Porque la radiación solar es más débil en invierno."],
              respuesta: 1,
              pistas: ["Compara el factor 2 que has calculado en el ejemplo con el ±3,3 % de la distancia."],
              solucion: R`La geometría (altura del Sol y duración del día) cambia la energía diaria en un factor 3 o 4 en latitudes medias. La distancia solo la cambia un ±3,3 %.` }
          ] }
      ] },

      { id: "practica", titulo: "Práctica", html: R`
<h3>Mide la altura del Sol con una sombra</h3>
<p>Es el experimento de Eratóstenes, que no necesita más que un palo recto.</p>
<ol>
<li>Clava en vertical un palo de longitud conocida $L$ (o usa una escoba apoyada con una plomada) sobre suelo horizontal.</li>
<li>Cerca del mediodía solar (en España peninsular, hacia las 13:30 en invierno y las 14:30 en verano), marca cada cinco minutos el extremo de la sombra. La sombra más corta es la del mediodía.</li>
<li>Mide esa sombra $s$. La altura del Sol es $h = \arctan(L/s)$.</li>
<li>Compara con $90° - |\varphi - \delta|$ usando tu latitud y la declinación del día, que puedes leer en la figura de esta lección.</li>
</ol>`,
        notas: [{ id: "sombra", label: "Fecha, longitud del palo, sombra mínima, altura medida y calculada" }],
        tareasTitulo: "Lista",
        tareasIntro: "",
        tareas: [
          { id: "t1", texto: "Medir la sombra mínima de un palo un día soleado." },
          { id: "t2", texto: "Calcular la altura del Sol y compararla con la fórmula." },
          { id: "t3", texto: "Repetir la medida un mes después y explicar la diferencia." }
        ] },

      { id: "resumen", titulo: "Resumen", puntos: [
        R`<strong>Stefan-Boltzmann</strong> $E = \sigma T^4$ y <strong>Wien</strong> $\lambda_{\max} = 2898/T$ µm: el Sol emite en onda corta y la Tierra en onda larga.`,
        R`<strong>Sin atmósfera la Tierra estaría a 255 K.</strong> La superficie está a 288 K: 33 K de efecto invernadero.`,
        R`<strong>Balance global:</strong> 341 W/m² entran, 102 se reflejan y 239 se absorben y se emiten como infrarrojo.`,
        R`<strong>Las estaciones son geometría:</strong> la inclinación de 23,44° cambia la altura del Sol y las horas de luz. La distancia apenas influye.`
      ] }
    ]
  },

  /* ───────────────────────── LECCIÓN 3 ───────────────────────── */
  {
    id: "met-3", n: 3, fase: 2, codigo: "M2.1",
    titulo: "Humedad, estabilidad y nubes",
    sub: "Cómo se forma una nube cuando el aire sube, cuándo una nube crece hasta tormenta y qué es el efecto foehn.",
    horas: "4 a 5 horas",
    contexto: "Presión de vapor de saturación (fórmula de Bolton/Magnus es = 6,112 exp(17,67 T/(T+243,5)) hPa), humedad relativa HR = e/es, punto de rocío, razón de mezcla r = 0,622 e/(p-e). Gradiente adiabático seco Γd = g/cp = 9,8 °C/km. Nivel de condensación por ascenso NCA ≈ 125 m × (T - Td). Gradiente adiabático húmedo 4-7 °C/km. Estabilidad absoluta, condicional e inestabilidad. Diez géneros de nubes del Atlas Internacional de Nubes de la OMM. Efecto foehn.",
    secciones: [
      { id: "intuicion", titulo: "Intuición", html: R`
<p class="lead">Casi todas las nubes nacen igual: una porción de aire sube, se expande, se enfría y llega un momento en que no puede contener todo su vapor.</p>
<p>El aire caliente admite mucho más vapor de agua que el frío: casi el doble por cada 10 °C. Cuando una masa de aire sube, la presión a su alrededor baja, se expande y, al expandirse, se enfría sin intercambiar calor con el entorno. Es un enfriamiento <em>adiabático</em>, el mismo que notas al vaciar un espray. Si sube lo bastante, alcanza la saturación y el vapor se condensa en gotitas: ha nacido una nube.</p>
<p>Al condensarse, el vapor libera el calor que costó evaporarlo. Por eso el aire nuboso se enfría más despacio al subir. Si queda más caliente que el aire que lo rodea, flota y sigue subiendo, como un globo de aire caliente: así crecen los cúmulos de tormenta.</p>
<div class="nota"><strong>El foehn.</strong> Cuando el aire cruza una montaña, sube por un lado formando nubes y lluvia, y baja por el otro seco. Al bajar se calienta más deprisa de lo que se enfrió al subir, y llega al otro valle más caliente y mucho más seco. Es el viento sur de Santander, el foehn de los Alpes o el chinook de las Rocosas.</div>
<p>Cambia la temperatura, el punto de rocío y la altura de la montaña, y sigue la temperatura de la parcela.</p>
<div data-widget="foehn3d"></div>` },

      { id: "desarrollo", titulo: "Desarrollo", html: R`
<h3>1. Cuánto vapor cabe en el aire</h3>
<p>El vapor de agua ejerce su propia presión parcial, la <em>presión de vapor</em> $e$. Hay un máximo, la presión de vapor de saturación $e_s$, que solo depende de la temperatura. Sale de la ecuación de Clausius-Clapeyron, y en la práctica se usa esta aproximación (Bolton, 1980), con $T$ en °C:</p>
$$e_s(T) = 6{,}112\ \exp\!\left(\frac{17{,}67\,T}{T + 243{,}5}\right)\ \text{hPa}$$
<p>Crece de forma casi exponencial: alrededor de un 7 % por grado. A 20 °C vale 23,4 hPa; a 30 °C, 42,5 hPa.</p>
<p>Tres formas de expresar la humedad:</p>
<ul>
<li><strong>Humedad relativa:</strong> $HR = e/e_s(T)$. Depende de la temperatura, por eso sube de noche aunque no cambie el vapor.</li>
<li><strong>Punto de rocío $T_d$:</strong> la temperatura a la que habría que enfriar el aire para saturarlo, es decir, $e_s(T_d) = e$. Es una medida directa de cuánto vapor hay.</li>
<li><strong>Razón de mezcla:</strong> $r = 0{,}622\,e/(p - e)$, en kg de vapor por kg de aire seco. Se conserva mientras no haya condensación.</li>
</ul>

<h3>2. El gradiente adiabático seco</h3>
<p>Para una parcela que sube sin intercambiar calor, el primer principio de la termodinámica junto con el equilibrio hidrostático dan:</p>
$$c_p\,dT = \frac{1}{\rho}\,dp = -g\,dz \quad\Longrightarrow\quad \Gamma_d = -\frac{dT}{dz} = \frac{g}{c_p} = \frac{9{,}81}{1004} = 9{,}8\ \text{°C/km}$$
<p>Mientras no se sature, la parcela pierde 9,8 °C por kilómetro que sube y gana lo mismo al bajar. Su punto de rocío también baja, pero solo unos 1,8 °C/km, porque la presión de vapor baja con la presión total.</p>

<h3>3. El nivel de condensación</h3>
<p>La temperatura y el punto de rocío de la parcela se acercan a razón de $9{,}8 - 1{,}8 = 8$ °C/km. Se igualan, y la nube empieza, a una altura</p>
$$z_{\text{NCA}} \approx \frac{T - T_d}{8\ \text{°C/km}} = 125\ \text{m} \times (T - T_d)$$
<p>Es la <em>fórmula de Espy</em>. Con 20 °C y punto de rocío de 12 °C, la base de los cúmulos estará hacia 1000 m. Por eso todos los cúmulos de una tarde tienen la base plana y a la misma altura.</p>

<h3>4. El gradiente adiabático húmedo</h3>
<p>Por encima del NCA, cada gramo de vapor que se condensa libera $L_v = 2{,}5 \times 10^{6}$ J/kg. Ese calor frena el enfriamiento:</p>
$$\Gamma_m = g\,\frac{1 + \dfrac{L_v r_s}{R_d T}}{c_p + \dfrac{L_v^2 r_s \varepsilon}{R_d T^2}}$$
<p>No hace falta memorizarla. Lo importante: $\Gamma_m$ vale unos 4 °C/km en aire cálido y húmedo de los trópicos, unos 6 °C/km en latitudes medias, y se acerca a 9,8 °C/km en aire muy frío, que casi no tiene vapor. La figura la calcula paso a paso.</p>

<h3>5. Estabilidad</h3>
<p>Compara el gradiente real del entorno $\Gamma$ (lo que mide un radiosondeo) con los de la parcela:</p>
<div class="tabla"><table>
<thead><tr><th>Entorno</th><th>Estado</th><th>Qué pasa</th></tr></thead>
<tbody>
<tr><td>$\Gamma \lt \Gamma_m$</td><td>Absolutamente estable</td><td>Una parcela desplazada vuelve; nubes en capas (estratos) o cielo despejado</td></tr>
<tr><td>$\Gamma_m \lt \Gamma \lt \Gamma_d$</td><td>Condicionalmente inestable</td><td>Estable si el aire está seco; inestable si se satura. El caso más común</td></tr>
<tr><td>$\Gamma \gt \Gamma_d$</td><td>Absolutamente inestable</td><td>Solo cerca de un suelo muy caliente; se deshace enseguida por convección</td></tr>
</tbody></table></div>
<p>Una inversión térmica ($\Gamma \lt 0$, la temperatura sube con la altura) es extremadamente estable: atrapa la contaminación bajo ella, como en los episodios de boina de Madrid en invierno.</p>

<h3>6. Las nubes</h3>
<p>El Atlas Internacional de Nubes de la OMM las clasifica en diez géneros según su altura y su forma:</p>
<div class="tabla"><table>
<thead><tr><th>Piso</th><th>Géneros</th></tr></thead>
<tbody>
<tr><td>Alto (5–13 km)</td><td>Cirros (Ci), cirrocúmulos (Cc), cirrostratos (Cs)</td></tr>
<tr><td>Medio (2–7 km)</td><td>Altocúmulos (Ac), altostratos (As), nimbostratos (Ns)</td></tr>
<tr><td>Bajo (0–2 km)</td><td>Estratocúmulos (Sc), estratos (St)</td></tr>
<tr><td>Desarrollo vertical</td><td>Cúmulos (Cu), cumulonimbos (Cb)</td></tr>
</tbody></table></div>
<p>Las formas <em>cumuliformes</em> indican aire inestable con corrientes verticales; las <em>estratiformes</em>, aire estable que asciende de forma lenta y extensa.</p>
` + fuentes([FUENTES.stull, FUENTES.wh,
  R`<li>Bolton, D. (1980). The computation of equivalent potential temperature. <em>Monthly Weather Review</em>, 108, 1046–1053.</li>`,
  R`<li>Organización Meteorológica Mundial (2017). <a href="https://cloudatlas.wmo.int/en/clouds-genera.html" target="_blank" rel="noopener">Atlas Internacional de Nubes</a>.</li>`]) },

      { id: "ejemplo", titulo: "Ejemplo resuelto", html: R`
<h3>Efecto foehn en una montaña de 2500 m</h3>
<p>Al pie de barlovento, al nivel del mar, el aire está a 20 °C con un punto de rocío de 12 °C. Lo empuja el viento hacia una cordillera de 2500 m.</p>
<p><strong>Base de la nube.</strong> Con la fórmula de Espy:</p>
$$z_{\text{NCA}} = 125 \times (20 - 12) = 1000\ \text{m}$$
<p><strong>Subida seca hasta la base.</strong> Pierde 9,8 °C/km durante 1 km:</p>
$$T_{\text{NCA}} = 20 - 9{,}8 = 10{,}2\ \text{°C}$$
<p><strong>Subida húmeda hasta la cima.</strong> Quedan 1,5 km. Con un gradiente húmedo medio de unos 5,5 °C/km para estas temperaturas:</p>
$$T_{\text{cima}} = 10{,}2 - 5{,}5 \times 1{,}5 \approx 2\ \text{°C}$$
<p>Por el camino el vapor condensado ha caído como lluvia en barlovento.</p>
<p><strong>Bajada seca.</strong> El aire ya no tiene gotas que evaporar, así que se calienta al ritmo seco durante 2,5 km:</p>
$$T_{\text{sotavento}} = 2 + 9{,}8 \times 2{,}5 \approx 26{,}5\ \text{°C}$$
<p>El aire llega al otro lado 6,5 °C más caliente que al principio, y su humedad relativa baja del 60 % a menos del 30 %. La figura, que integra $\Gamma_m$ en pasos de 10 m, da 26,7 °C. La ganancia de calor procede del calor latente que se liberó al condensar el vapor y que la lluvia dejó atrás.</p>` },

      { id: "ejercicios", titulo: "Ejercicios", ejercicios: [
        { id: "e1", nivel: 1, titulo: "Saturación",
          enunciado: R`<p>Usa $e_s(T) = 6{,}112\,\exp\!\left(\dfrac{17{,}67\,T}{T + 243{,}5}\right)$ hPa con $T$ en °C.</p>`,
          partes: [
            { id: "a", pregunta: "Presión de vapor de saturación a 20 °C.", tipo: "num", unidad: "hPa", respuesta: 23.37, tol: 0.015,
              pistas: ["Calcula primero el exponente: 17,67 × 20 / 263,5."],
              solucion: R`Exponente $= 353{,}4/263{,}5 = 1{,}341$. $e_s = 6{,}112 \times e^{1{,}341} = 6{,}112 \times 3{,}824 = 23{,}4$ hPa.` },
            { id: "b", pregunta: "Si a 20 °C la presión de vapor es 14 hPa, ¿cuál es la humedad relativa?", tipo: "num", unidad: "%", respuesta: 59.9, tol: 0.02,
              pistas: ["HR = e / e_s, en porcentaje."],
              solucion: R`$HR = 14/23{,}4 = 0{,}60$, un 60 %.` },
            { id: "c", pregunta: R`¿Por qué factor se multiplica $e_s$ al pasar de 20 °C a 30 °C?`, tipo: "num", respuesta: 1.82, tol: 0.02,
              pistas: ["Calcula e_s a 30 °C y divide entre el valor a 20 °C."],
              solucion: R`$e_s(30) = 6{,}112\,e^{530{,}1/273{,}5} = 42{,}5$ hPa. $42{,}5/23{,}4 = 1{,}82$. Un mundo 1 °C más cálido puede contener un 7 % más de vapor, y eso intensifica los episodios de lluvia fuerte.` }
          ] },
        { id: "e2", nivel: 2, titulo: "La base de los cúmulos",
          enunciado: R`<p>Una tarde de verano, en el suelo hay 26 °C y un punto de rocío de 14 °C. Una burbuja de aire caliente empieza a subir.</p>`,
          partes: [
            { id: "a", pregunta: "Altura de la base de los cúmulos.", tipo: "num", unidad: "m", respuesta: 1500, tol: 0.02,
              errores: [{ v: 1.5, msg: "Ese valor está en kilómetros. Se pide en metros." }],
              pistas: ["Fórmula de Espy: 125 m por cada grado de diferencia entre T y Td."],
              solucion: R`$125 \times (26 - 14) = 1500$ m.` },
            { id: "b", pregunta: "Temperatura de la parcela en la base de la nube.", tipo: "num", unidad: "°C", respuesta: 11.3, tol: 0.02,
              errores: [{ v: 16.25, msg: "Has usado el gradiente medio de la atmósfera (6,5 °C/km). La parcela no saturada sigue el adiabático seco, 9,8 °C/km." }],
              pistas: ["Mientras no está saturada, la parcela pierde 9,8 °C por km."],
              solucion: R`$26 - 9{,}8 \times 1{,}5 = 11{,}3$ °C. Comprueba que coincide, aproximadamente, con el punto de rocío de la parcela a esa altura: $14 - 1{,}8 \times 1{,}5 = 11{,}3$ °C.` },
            { id: "c", pregunta: "Con un gradiente húmedo de 6 °C/km, ¿qué temperatura tiene la parcela a 3000 m?", tipo: "num", unidad: "°C", respuesta: 2.3, tol: 0.05,
              errores: [{ v: -3.4, msg: "Has aplicado el gradiente seco por encima de la base de la nube. Desde ahí se usa el húmedo." }],
              pistas: ["Desde la base (1500 m) hasta 3000 m hay 1,5 km de subida saturada."],
              solucion: R`$11{,}3 - 6 \times 1{,}5 = 2{,}3$ °C.` }
          ] },
        { id: "e3", nivel: 3, titulo: "Estabilidad y foehn",
          enunciado: R`<p>Toma $\Gamma_d = 9{,}8$ °C/km y $\Gamma_m = 6$ °C/km.</p>`,
          partes: [
            { id: "a", pregunta: "Un radiosondeo mide en los primeros 3 km un gradiente de 8 °C/km. ¿Cómo es la atmósfera?", tipo: "opcion",
              opciones: ["Absolutamente estable.", "Condicionalmente inestable: estable para aire seco, inestable para aire saturado.", "Absolutamente inestable.", "Neutra."],
              respuesta: 1,
              pistas: ["Sitúa 8 °C/km entre los dos gradientes de la parcela."],
              solucion: R`$6 \lt 8 \lt 9{,}8$: condicionalmente inestable. Si la parcela llega a saturarse, al seguir subiendo se enfría más despacio que el entorno, queda más caliente y flota. Es la situación típica de las tardes de tormenta.` },
            { id: "b", pregunta: "Junto al mar hay una montaña de 2000 m. En barlovento, a nivel del mar, el aire está a 15 °C con punto de rocío de 11 °C. ¿Qué temperatura tendrá al llegar al nivel del mar en sotavento?", tipo: "num", unidad: "°C", respuesta: 20.7, tol: 0.03,
              errores: [{ v: 15, msg: "Si subida y bajada fueran secas, no habría cambio. Pero la parcela se satura antes de llegar a la cima." }, { v: 13.1, msg: "Has bajado con el gradiente húmedo. Tras perder la lluvia, la bajada es adiabática seca." }],
              pistas: ["Calcula primero la base de la nube con la fórmula de Espy.", "Sube seco hasta la base, húmedo hasta la cima, y baja seco 2 km."],
              solucion: R`NCA $= 125 \times 4 = 500$ m. Base: $15 - 9{,}8 \times 0{,}5 = 10{,}1$ °C. Cima: $10{,}1 - 6 \times 1{,}5 = 1{,}1$ °C. Bajada: $1{,}1 + 9{,}8 \times 2 = 20{,}7$ °C. Casi 6 °C más que al empezar.` }
          ] }
      ] },

      { id: "practica", titulo: "Práctica", html: R`
<h3>Clasifica las nubes que ves</h3>
<p>Durante una semana, mira el cielo dos veces al día. Identifica el género con el <a href="https://cloudatlas.wmo.int/en/clouds-genera.html" target="_blank" rel="noopener">Atlas Internacional de Nubes</a>, que tiene fotografías de cada uno.</p>
<h3>Comprueba la fórmula de Espy</h3>
<p>Un día de cúmulos de buen tiempo, busca la temperatura y el punto de rocío de la estación de AEMET más cercana en <a href="https://www.aemet.es/es/eltiempo/observacion/ultimosdatos" target="_blank" rel="noopener">aemet.es → Observación → Últimos datos</a>. Calcula la altura de la base y compárala con la del informe METAR del aeropuerto más cercano (por ejemplo, LEMD para Madrid-Barajas), que indica la base de las nubes en pies (1 pie = 0,3048 m).</p>`,
        notas: [{ id: "espy", label: "Fecha, T, Td, base calculada y base del METAR" }],
        tareasTitulo: "Lista",
        tareasIntro: "",
        tareas: [
          { id: "t1", texto: "Identificar al menos cinco géneros de nubes distintos." },
          { id: "t2", texto: "Calcular la base de los cúmulos un día y compararla con un METAR." },
          { id: "t3", texto: "Ver un episodio de foehn en la previsión (viento del sur en el Cantábrico o en el norte de los Pirineos) y anotar las temperaturas a ambos lados." }
        ],
        notas2: [{ id: "nubes", label: "Diario de nubes: fecha, hora y géneros observados" }] },

      { id: "resumen", titulo: "Resumen", puntos: [
        R`<strong>La saturación depende solo de la temperatura:</strong> $e_s$ crece un 7 % por grado y casi se duplica cada 10 °C.`,
        R`<strong>El aire que sube sin saturar se enfría 9,8 °C/km;</strong> la base de la nube está a unos $125\ \text{m} \times (T - T_d)$.`,
        R`<strong>Por encima de la base se enfría solo 4 a 7 °C/km</strong> porque la condensación libera calor latente.`,
        R`<strong>La estabilidad sale de comparar el entorno con la parcela.</strong> Entre los dos gradientes, la atmósfera es condicionalmente inestable.`,
        R`<strong>Foehn:</strong> la lluvia en barlovento deja el calor latente en el aire, que baja seco y llega más caliente al otro lado.`
      ] }
    ]
  },

  /* ───────────────────────── LECCIÓN 4 ───────────────────────── */
  {
    id: "met-4", n: 4, fase: 3, codigo: "M3.1",
    titulo: "Presión y viento: Coriolis y viento geostrófico",
    sub: "Por qué el viento no va directo de las altas a las bajas presiones, sino que gira a su alrededor.",
    horas: "4 horas",
    contexto: "Fuerza de gradiente de presión por unidad de masa -(1/ρ)∇p. Fuerza de Coriolis 2Ω×v, módulo f·v con parámetro de Coriolis f = 2Ω sin φ, Ω = 7,292e-5 rad/s. Viento geostrófico Vg = (1/(ρf)) Δp/Δn, paralelo a las isobaras. Ley de Buys Ballot. Rozamiento en la capa límite: el viento cruza las isobaras hacia las bajas. Las borrascas giran en sentido antihorario en el hemisferio norte. Coriolis no decide el giro del agua en un lavabo.",
    secciones: [
      { id: "intuicion", titulo: "Intuición", html: R`
<p class="lead">El aire se mueve desde las altas presiones hacia las bajas, pero en cuanto se pone en marcha la rotación de la Tierra lo desvía, y termina soplando casi paralelo a las isobaras.</p>
<p>Imagina que lanzas una bola en línea recta sobre un tiovivo que gira. Desde fuera, la bola va recta. Pero tú, que giras con el tiovivo, la ves curvarse. No hay ninguna fuerza real que la empuje: es tu sistema de referencia el que gira debajo de ella. Esa desviación aparente es el <em>efecto Coriolis</em>, y nosotros vivimos sobre un tiovivo enorme: la Tierra.</p>
<p>En el hemisferio norte, cualquier cosa que se mueva libremente se desvía hacia la derecha; en el sur, hacia la izquierda. Para el aire, que recorre cientos de kilómetros durante días, el efecto es enorme. Para una bañera o un lavabo, es despreciable.</p>
<p>Prueba la figura: cambia entre la vista desde fuera y la vista girando con el disco, y entre los dos hemisferios.</p>
<div data-widget="coriolis3d"></div>` },

      { id: "desarrollo", titulo: "Desarrollo", html: R`
<h3>1. La fuerza del gradiente de presión</h3>
<p>Si la presión cambia de un punto a otro, el aire recibe un empuje neto desde donde hay más presión hacia donde hay menos. Por unidad de masa:</p>
$$\vec{F}_p = -\frac{1}{\rho}\nabla p, \qquad |F_p| \approx \frac{1}{\rho}\frac{\Delta p}{\Delta n}$$
<p>donde $\Delta n$ es la distancia entre dos isobaras medida en perpendicular. Isobaras juntas en un mapa significan viento fuerte, como curvas de nivel juntas significan pendiente fuerte.</p>

<h3>2. La fuerza de Coriolis</h3>
<p>En un sistema que gira con velocidad angular $\vec{\Omega}$, un cuerpo con velocidad $\vec{v}$ sufre una aceleración aparente $-2\vec{\Omega} \times \vec{v}$. Para movimientos horizontales, solo cuenta la componente vertical de la rotación terrestre, $\Omega \sin\varphi$, y el módulo de la aceleración es</p>
$$a_C = f\,v, \qquad f = 2\Omega \sin\varphi, \qquad \Omega = \frac{2\pi}{86\,164\ \text{s}} = 7{,}292 \times 10^{-5}\ \text{rad/s}$$
<p>$f$ es el <em>parámetro de Coriolis</em>. Vale cero en el ecuador y es máximo en los polos. El día que se usa es el sidéreo, 23 h 56 min, porque es lo que tarda la Tierra en girar respecto a las estrellas.</p>
<p>Tres propiedades clave: siempre es perpendicular a la velocidad (desvía, pero no acelera ni frena); es proporcional a la velocidad; y desvía a la derecha en el hemisferio norte y a la izquierda en el sur.</p>

<h3>3. El viento geostrófico</h3>
<p>Lejos del suelo, y para escalas grandes (más de unos 1000 km), las dos fuerzas se equilibran casi exactamente. El viento sopla paralelo a las isobaras, con una velocidad que se obtiene igualando sus módulos:</p>
$$f\,V_g = \frac{1}{\rho}\frac{\Delta p}{\Delta n} \quad\Longrightarrow\quad V_g = \frac{1}{\rho f}\,\frac{\Delta p}{\Delta n}$$
<p>De ahí sale la <strong>ley de Buys Ballot</strong> (1857): en el hemisferio norte, si te pones de espaldas al viento, las bajas presiones quedan a tu izquierda. Y por eso las borrascas giran en sentido antihorario en el hemisferio norte y los anticiclones en sentido horario. En el sur, al revés.</p>
<div class="nota"><strong>Por qué falla cerca del ecuador.</strong> Como $f \to 0$, el mismo gradiente de presión exigiría vientos enormes. En la realidad, cerca del ecuador el equilibrio geostrófico no se cumple y los gradientes de presión son muy débiles.</div>

<h3>4. El rozamiento en superficie</h3>
<p>En el primer kilómetro, la <em>capa límite</em>, el rozamiento con el suelo frena el viento. Con menos velocidad, la fuerza de Coriolis es menor y ya no compensa la de presión. El viento se tuerce hacia las bajas presiones y cruza las isobaras, con un ángulo de unos 10–20° sobre el mar y mayor sobre tierra rugosa. Por eso el aire converge en las borrascas, sube y forma nubes, y diverge en los anticiclones, que bajan aire seco y dan cielos despejados.</p>

<h3>5. Lavabos y bañeras</h3>
<p>En un lavabo, con $v \sim 0{,}1$ m/s, la aceleración de Coriolis es de unos $10^{-5}$ m/s², miles de veces menor que los efectos de la forma del recipiente o de cómo se llenó. Shapiro (1962) solo consiguió ver el efecto en un tanque de 1,8 m de diámetro tras dejar el agua reposar 24 horas.</p>
` + fuentes([FUENTES.holton, FUENTES.stull, FUENTES.ahrens,
  R`<li>Shapiro, A. H. (1962). Bath-tub vortex. <em>Nature</em>, 196, 1080–1081.</li>`]) },

      { id: "ejemplo", titulo: "Ejemplo resuelto", html: R`
<h3>El viento sobre Madrid en un mapa de isobaras</h3>
<p>En un mapa de superficie, las isobaras van de 4 en 4 hPa. Sobre el centro peninsular ($\varphi = 40{,}4°$) están separadas 300 km. Densidad del aire: 1,2 kg/m³.</p>
<p><strong>Parámetro de Coriolis.</strong></p>
$$f = 2 \times 7{,}292 \times 10^{-5} \times \sin 40{,}4° = 1{,}458 \times 10^{-4} \times 0{,}648 = 9{,}45 \times 10^{-5}\ \text{s}^{-1}$$
<p><strong>Gradiente de presión.</strong> 4 hPa son 400 Pa:</p>
$$\frac{\Delta p}{\Delta n} = \frac{400\ \text{Pa}}{3 \times 10^{5}\ \text{m}} = 1{,}33 \times 10^{-3}\ \text{Pa/m}$$
<p><strong>Viento geostrófico.</strong></p>
$$V_g = \frac{1{,}33 \times 10^{-3}}{1{,}2 \times 9{,}45 \times 10^{-5}} = 11{,}8\ \text{m/s} \approx 42\ \text{km/h}$$
<p>Ese sería el viento a uno o dos kilómetros de altura. En superficie, el rozamiento lo reduce a la mitad o menos y lo desvía hacia la baja presión.</p>` },

      { id: "ejercicios", titulo: "Ejercicios", ejercicios: [
        { id: "e1", nivel: 1, titulo: "El parámetro de Coriolis",
          enunciado: R`<p>$f = 2\Omega\sin\varphi$ con $\Omega = 7{,}292 \times 10^{-5}$ rad/s.</p>`,
          partes: [
            { id: "a", pregunta: "f a 45° de latitud.", tipo: "sci", unidad: "s⁻¹", respuesta: 1.031e-4, tol: 0.01,
              errores: [{ v: 5.156e-5, msg: "Te falta el factor 2 de la fórmula." }],
              pistas: ["sin 45° = 0,7071."],
              solucion: R`$f = 1{,}458 \times 10^{-4} \times 0{,}7071 = 1{,}03 \times 10^{-4}$ s⁻¹. Es el valor de referencia de latitudes medias.` },
            { id: "b", pregunta: "f a 10° de latitud.", tipo: "sci", unidad: "s⁻¹", respuesta: 2.532e-5, tol: 0.01,
              pistas: ["sin 10° = 0,1736."],
              solucion: R`$f = 1{,}458 \times 10^{-4} \times 0{,}1736 = 2{,}53 \times 10^{-5}$ s⁻¹.` },
            { id: "c", pregunta: "¿Cuántas veces mayor es f a 60° que a 10°?", tipo: "num", respuesta: 4.99, tol: 0.02,
              pistas: ["El factor 2Ω se cancela: basta dividir los senos."],
              solucion: R`$\sin 60°/\sin 10° = 0{,}866/0{,}174 = 5{,}0$.` }
          ] },
        { id: "e2", nivel: 2, titulo: "Viento geostrófico",
          enunciado: R`<p>Isobaras separadas 8 hPa en 500 km. Densidad 1,25 kg/m³.</p>`,
          partes: [
            { id: "a", pregunta: "Viento geostrófico a 50° de latitud.", tipo: "num", unidad: "m/s", respuesta: 11.46, tol: 0.02,
              errores: [{ v: 0.1146, msg: "Revisa las unidades de presión: 8 hPa son 800 Pa." }, { v: 11460, msg: "Revisa las unidades de distancia: 500 km son 5 × 10⁵ m." }],
              pistas: ["Pon el gradiente en Pa/m: 800 Pa entre 5 × 10⁵ m.", "Calcula f a 50° y aplica V = gradiente / (ρ f)."],
              solucion: R`Gradiente: $1{,}6 \times 10^{-3}$ Pa/m. $f = 1{,}117 \times 10^{-4}$ s⁻¹. $V_g = \dfrac{1{,}6 \times 10^{-3}}{1{,}25 \times 1{,}117 \times 10^{-4}} = 11{,}5$ m/s.` },
            { id: "b", pregunta: "Ese viento, en km/h.", tipo: "num", unidad: "km/h", respuesta: 41.2, tol: 0.02,
              pistas: ["1 m/s = 3,6 km/h."],
              solucion: R`$11{,}46 \times 3{,}6 = 41$ km/h.` },
            { id: "c", pregunta: "El mismo gradiente a 20° de latitud.", tipo: "num", unidad: "m/s", respuesta: 25.7, tol: 0.02,
              pistas: ["Solo cambia f: sin 20° = 0,342."],
              solucion: R`$f = 4{,}99 \times 10^{-5}$ s⁻¹ y $V_g = 25{,}7$ m/s. Más del doble: hacia el ecuador, el mismo gradiente exigiría vientos cada vez mayores, y por eso allí los gradientes reales son muy suaves.` }
          ] },
        { id: "e3", nivel: 3, titulo: "Leer un mapa",
          enunciado: R`<p>Razona con las fuerzas, no de memoria.</p>`,
          partes: [
            { id: "a", pregunta: "Estás en el hemisferio norte con el viento soplando a tu espalda. ¿Dónde está la baja presión?", tipo: "opcion",
              opciones: ["Delante de ti.", "A tu izquierda.", "A tu derecha.", "Detrás de ti."],
              respuesta: 1,
              pistas: ["En equilibrio geostrófico, Coriolis apunta a la derecha del viento y la fuerza de presión justo al contrario, hacia la baja."],
              solucion: R`Coriolis empuja a la derecha del movimiento; la fuerza de presión, que la equilibra, apunta a la izquierda, y apunta siempre hacia la baja presión. Es la ley de Buys Ballot.` },
            { id: "b", pregunta: "¿En qué sentido gira el viento alrededor de una borrasca en Australia?", tipo: "opcion",
              opciones: ["Antihorario, como en el hemisferio norte.", "Horario.", "Depende del océano.", "No gira: va directo al centro."],
              respuesta: 1,
              pistas: ["En el hemisferio sur, Coriolis desvía hacia la izquierda."],
              solucion: R`En el sur, el aire que va hacia la baja se desvía a la izquierda y gira en sentido horario. Los ciclones tropicales de Australia giran en sentido horario.` },
            { id: "c", pregunta: "Aceleración de Coriolis sobre un coche a 30 m/s en Madrid (40,4° N).", tipo: "sci", unidad: "m/s²", respuesta: 2.84e-3, tol: 0.02,
              pistas: ["a = f · v, con f a 40,4°, que ya calculaste en el ejemplo."],
              solucion: R`$a = 9{,}45 \times 10^{-5} \times 30 = 2{,}8 \times 10^{-3}$ m/s², unas 3500 veces menor que la gravedad. Imperceptible al volante, pero actúa durante días sobre el aire.` }
          ] }
      ] },

      { id: "practica", titulo: "Práctica", html: R`
<h3>Calcula el viento con un mapa real</h3>
<ol>
<li>Abre el mapa de análisis de superficie de AEMET en <a href="https://www.aemet.es/es/eltiempo/prediccion/mapa_frentes" target="_blank" rel="noopener">aemet.es → Predicción → Mapas de análisis</a>.</li>
<li>Elige un punto donde las isobaras sean casi rectas. Mide la distancia entre dos isobaras con la escala del mapa.</li>
<li>Calcula el viento geostrófico y compáralo con el viento a 850 hPa (unos 1500 m) que muestra <a href="https://www.windy.com" target="_blank" rel="noopener">Windy</a> para ese punto.</li>
<li>Comprueba también la ley de Buys Ballot: ¿la baja está a la izquierda del viento?</li>
</ol>`,
        notas: [{ id: "geo", label: "Lugar, separación de isobaras, Vg calculado y viento de Windy" }],
        tareasTitulo: "Lista",
        tareasIntro: "",
        tareas: [
          { id: "t1", texto: "Medir la separación de isobaras en un mapa de análisis." },
          { id: "t2", texto: "Calcular el viento geostrófico y compararlo con el viento a 850 hPa." },
          { id: "t3", texto: "Comprobar en superficie que el viento cruza las isobaras hacia la baja." }
        ] },

      { id: "resumen", titulo: "Resumen", puntos: [
        R`<strong>La fuerza de presión</strong> empuja de las altas a las bajas presiones, con módulo $\frac{1}{\rho}\frac{\Delta p}{\Delta n}$.`,
        R`<strong>Coriolis</strong> desvía a la derecha en el hemisferio norte con aceleración $f v$, donde $f = 2\Omega\sin\varphi$.`,
        R`<strong>Viento geostrófico:</strong> $V_g = \frac{1}{\rho f}\frac{\Delta p}{\Delta n}$, paralelo a las isobaras. Las borrascas giran en sentido antihorario en el norte.`,
        R`<strong>En superficie el rozamiento tuerce el viento hacia las bajas,</strong> lo que hace converger aire en las borrascas y divergir en los anticiclones.`
      ] }
    ]
  },

  /* ───────────────────────── LECCIÓN 5 ───────────────────────── */
  {
    id: "met-5", n: 5, fase: 3, codigo: "M3.2",
    titulo: "La circulación general de la atmósfera",
    sub: "El reparto del calor entre el ecuador y los polos: alisios, ponientes, células de Hadley y corrientes en chorro.",
    horas: "3 a 4 horas",
    contexto: "Exceso de radiación neta en los trópicos y déficit en los polos; transporte de energía hacia los polos con máximo de unos 5 PW hacia 35-40° (Trenberth y Caron 2001). Modelo de una célula de Hadley (1735). Modelo de tres células: Hadley (0-30°), Ferrel (30-60°), polar (60-90°). ZCIT, altas subtropicales (anticiclón de las Azores), bajas subpolares, alisios, ponientes, levantes polares. Conservación del momento angular u = Ωa sin²φ / cos φ (134 m/s a 30°); corriente en chorro subtropical y polar; papel de los remolinos (Held y Hou 1980).",
    secciones: [
      { id: "intuicion", titulo: "Intuición", html: R`
<p class="lead">El ecuador recibe más energía de la que emite y los polos menos. La atmósfera y el océano funcionan como una enorme cinta transportadora de calor entre ambos.</p>
<p>Si la Tierra no girara, la solución sería sencilla: el aire caliente subiría en el ecuador, viajaría por arriba hasta los polos, bajaría allí enfriado y volvería por la superficie. Una sola célula por hemisferio. Es lo que propuso George Hadley en 1735.</p>
<p>Pero la Tierra gira. El aire que sale del ecuador hacia el norte se desvía hacia el este, y para cuando llega a unos 30° de latitud va tan deprisa hacia el este que apenas avanza hacia el polo. Allí se acumula, baja y vuelve al ecuador. Esa célula más corta es la célula de Hadley real, y el aire que desciende a 30° crea los cinturones de altas presiones y los grandes desiertos: el Sahara, Arabia, Australia, el Kalahari.</p>
<div class="nota"><strong>España en el mapa.</strong> La península está justo en la frontera entre el cinturón subtropical de altas presiones (el anticiclón de las Azores) y la zona de los ponientes con sus borrascas. En verano el anticiclón sube hacia el norte y nos protege; en invierno baja y dejan pasar las borrascas atlánticas.</div>
<p>Compara las dos versiones. Los trazos sobre el globo son el viento en superficie, y la sección vertical a la derecha muestra el movimiento de las células.</p>
<div data-widget="circulacion3d"></div>` },

      { id: "desarrollo", titulo: "Desarrollo", html: R`
<h3>1. El desequilibrio de energía</h3>
<p>Promediado sobre el año, la radiación neta (solar absorbida menos infrarrojo emitido) es positiva entre el ecuador y unos 35–40° de latitud, y negativa más allá. Si no se transportara calor, los trópicos se calentarían y los polos se enfriarían sin límite. El transporte total hacia los polos, sumando atmósfera y océano, alcanza un máximo de unos 5 PW ($5 \times 10^{15}$ W) hacia los 35° de latitud, y la atmósfera se encarga de la mayor parte en latitudes medias.</p>

<h3>2. El modelo de tres células</h3>
<div class="tabla"><table>
<thead><tr><th>Célula</th><th>Latitudes</th><th>Superficie</th><th>Tipo</th></tr></thead>
<tbody>
<tr><td>Hadley</td><td>0–30°</td><td>Alisios: del NE en el hemisferio norte, del SE en el sur</td><td>Directa (térmica): sube el aire caliente y baja el frío</td></tr>
<tr><td>Ferrel</td><td>30–60°</td><td>Ponientes: del oeste o suroeste</td><td>Indirecta: la mueven los remolinos de latitudes medias</td></tr>
<tr><td>Polar</td><td>60–90°</td><td>Levantes polares: del este</td><td>Directa, débil</td></tr>
</tbody></table></div>
<p>Entre las células aparecen las bandas de presión:</p>
<ul>
<li><strong>Zona de convergencia intertropical (ZCIT):</strong> bajas presiones y tormentas cerca del ecuador, donde convergen los alisios. Se desplaza con el Sol, hacia el hemisferio de verano, y con ella las lluvias del monzón.</li>
<li><strong>Altas subtropicales, hacia 30°:</strong> aire que desciende, se calienta adiabáticamente y se seca. Anticiclones de las Azores, del Pacífico, de Santa Elena.</li>
<li><strong>Bajas subpolares, hacia 60°:</strong> borrascas de Islandia y de las Aleutianas, donde chocan el aire polar y el templado: el frente polar.</li>
</ul>
<p>La célula de Ferrel es la menos real de las tres. En latitudes medias, la mayor parte del calor no lo transporta una célula media, sino los propios remolinos: las borrascas y anticiclones que viajan hacia el este. La célula de Ferrel es lo que queda al promediar su efecto.</p>

<h3>3. Por qué la célula de Hadley se detiene en 30°</h3>
<p>Un anillo de aire que sale del ecuador en reposo respecto al suelo tiene momento angular por unidad de masa $\Omega a^2$, con $a = 6371$ km el radio terrestre. Si viaja hacia el polo sin rozamiento, conserva ese momento angular. A la latitud $\varphi$ su distancia al eje es $a\cos\varphi$, y su velocidad hacia el este relativa al suelo resulta</p>
$$\Omega a^2 = (\Omega a\cos\varphi + u)\,a\cos\varphi \quad\Longrightarrow\quad u = \Omega a\,\frac{\sin^2\varphi}{\cos\varphi}$$
<p>A 30° sale $u = 134$ m/s, y crece sin límite hacia el polo. Mucho antes de eso el flujo se vuelve inestable y se rompe en remolinos. Held y Hou (1980) mostraron con este argumento que la célula de Hadley debe acabar a una latitud finita, y su extensión depende del contraste de temperatura y de la rotación.</p>
<p>El chorro subtropical real, hacia 30° y 12 km de altura, sopla a 30–70 m/s: menos que los 134 m/s teóricos, porque los remolinos y el rozamiento le quitan momento angular.</p>

<h3>4. Las corrientes en chorro</h3>
<p>Hay dos: el <strong>chorro subtropical</strong>, en el borde de la célula de Hadley, y el <strong>chorro polar</strong>, sobre el frente polar, donde el contraste de temperatura es máximo. El chorro polar ondula en grandes meandros (ondas de Rossby) y guía a las borrascas. Cuando sus ondas se amplifican y se quedan quietas, aparecen los bloqueos: olas de calor o de frío que duran semanas.</p>
` + fuentes([FUENTES.wh, FUENTES.holton,
  R`<li>Hadley, G. (1735). Concerning the cause of the general trade-winds. <em>Philosophical Transactions of the Royal Society</em>, 39, 58–62.</li>`,
  R`<li>Held, I. M. y Hou, A. Y. (1980). Nonlinear axially symmetric circulations in a nearly inviscid atmosphere. <em>Journal of the Atmospheric Sciences</em>, 37, 515–533.</li>`,
  R`<li>Trenberth, K. E. y Caron, J. M. (2001). Estimates of meridional atmosphere and ocean heat transports. <em>Journal of Climate</em>, 14, 3433–3443.</li>`]) },

      { id: "ejemplo", titulo: "Ejemplo resuelto", html: R`
<h3>¿Qué viento tendría el aire ecuatorial al llegar a 30°?</h3>
<p>Primero, la velocidad de un punto del ecuador debida a la rotación:</p>
$$\Omega a = 7{,}292 \times 10^{-5} \times 6{,}371 \times 10^{6} = 465\ \text{m/s}$$
<p>Es la velocidad a la que te mueves, hacia el este, si estás en el ecuador. Ahora aplicamos la conservación del momento angular a 30°:</p>
$$u = 465 \times \frac{\sin^2 30°}{\cos 30°} = 465 \times \frac{0{,}25}{0{,}866} = 134\ \text{m/s}$$
<p>Casi 500 km/h hacia el este. Los chorros reales, de 30 a 70 m/s, son más lentos. La diferencia es la firma de los remolinos, que transportan momento angular.</p>
<h3>¿Por qué los alisios soplan del nordeste?</h3>
<p>En superficie, el aire vuelve hacia el ecuador desde los 30°. Al moverse hacia el sur en el hemisferio norte, Coriolis lo desvía a su derecha, es decir, hacia el oeste. El resultado es un viento que viene del nordeste. Por eso las rutas de los galeones españoles hacia América bajaban hasta Canarias antes de cruzar el Atlántico: buscaban los alisios.</p>` },

      { id: "ejercicios", titulo: "Ejercicios", ejercicios: [
        { id: "e1", nivel: 1, titulo: "La Tierra que gira",
          enunciado: R`<p>$\Omega = 7{,}292 \times 10^{-5}$ rad/s y $a = 6{,}371 \times 10^{6}$ m.</p>`,
          partes: [
            { id: "a", pregunta: "Velocidad de rotación de un punto del ecuador.", tipo: "num", unidad: "m/s", respuesta: 464.6, tol: 0.01,
              pistas: ["v = Ω · a."],
              solucion: R`$7{,}292 \times 10^{-5} \times 6{,}371 \times 10^{6} = 465$ m/s.` },
            { id: "b", pregunta: "Velocidad de rotación de Madrid (40,4° N).", tipo: "num", unidad: "m/s", respuesta: 353.8, tol: 0.01,
              errores: [{ v: 301, msg: "Has multiplicado por el seno. La distancia al eje es a · cos φ." }],
              pistas: ["La distancia al eje de rotación es a · cos φ."],
              solucion: R`$465 \times \cos 40{,}4° = 465 \times 0{,}761 = 354$ m/s, unos 1270 km/h.` }
          ] },
        { id: "e2", nivel: 2, titulo: "Conservación del momento angular",
          enunciado: R`<p>Aire que sale del ecuador en reposo y se mueve hacia el polo sin rozamiento: $u = \Omega a \sin^2\varphi / \cos\varphi$.</p>`,
          partes: [
            { id: "a", pregunta: "Viento del oeste que tendría a 15°.", tipo: "num", unidad: "m/s", respuesta: 32.2, tol: 0.02,
              pistas: ["sin 15° = 0,2588 y cos 15° = 0,9659."],
              solucion: R`$465 \times \dfrac{0{,}0670}{0{,}966} = 32$ m/s.` },
            { id: "b", pregunta: "Viento del oeste que tendría a 30°.", tipo: "num", unidad: "m/s", respuesta: 134.1, tol: 0.02,
              pistas: ["sin² 30° = 0,25 y cos 30° = 0,866."],
              solucion: R`$465 \times 0{,}25/0{,}866 = 134$ m/s.` },
            { id: "c", pregunta: "¿Por qué el chorro subtropical real es mucho más lento que ese valor?", tipo: "opcion",
              opciones: ["Porque la Tierra gira más despacio a esa latitud.", "Porque los remolinos de latitudes medias y el rozamiento extraen momento angular del flujo.", "Porque el aire se calienta al bajar.", "Porque la fuerza de Coriolis se anula a 30°."],
              respuesta: 1,
              pistas: ["La fórmula supone que no hay nada que quite momento angular al aire."],
              solucion: R`Las borrascas y anticiclones de latitudes medias transportan momento angular, y el rozamiento en superficie también lo intercambia con la Tierra. Sin ellos, el chorro sería mucho más intenso.` }
          ] },
        { id: "e3", nivel: 3, titulo: "Clima y circulación",
          enunciado: R`<p>Relaciona cada hecho con la circulación general.</p>`,
          partes: [
            { id: "a", pregunta: "¿Por qué están el Sahara y el desierto de Arabia hacia 20–30° N?", tipo: "opcion",
              opciones: ["Porque están lejos del mar.", "Porque allí desciende la rama de la célula de Hadley: aire que se calienta y se seca al bajar.", "Porque reciben menos radiación solar.", "Porque los alisios traen aire polar."],
              respuesta: 1,
              pistas: ["Piensa en qué hace el aire en el borde polar de la célula de Hadley y en lo que viste del calentamiento adiabático."],
              solucion: R`El aire que baja se comprime y se calienta a 9,8 °C/km, de modo que su humedad relativa cae. Sin ascenso no hay nubes. Los grandes desiertos subtropicales de ambos hemisferios están bajo esa rama descendente.` },
            { id: "b", pregunta: "¿Por qué el verano en la mayor parte de España es seco?", tipo: "opcion",
              opciones: ["Porque el anticiclón de las Azores se desplaza hacia el norte y bloquea el paso de las borrascas atlánticas.", "Porque la ZCIT llega hasta la península.", "Porque el chorro polar se sitúa sobre el Mediterráneo.", "Porque en verano no hay evaporación en el Atlántico."],
              respuesta: 0,
              pistas: ["Todo el sistema de células se desplaza hacia el hemisferio de verano."],
              solucion: R`En verano el cinturón subtropical sube unos grados de latitud. El anticiclón de las Azores se extiende sobre la península y el chorro polar y sus borrascas pasan más al norte. Es el clima mediterráneo: inviernos húmedos y veranos secos.` }
          ] }
      ] },

      { id: "practica", titulo: "Práctica", html: R`
<h3>Mira la circulación general en un mapa de viento global</h3>
<ol>
<li>Abre <a href="https://earth.nullschool.net/es/" target="_blank" rel="noopener">earth.nullschool.net</a> o <a href="https://www.windy.com" target="_blank" rel="noopener">Windy</a> y aleja el mapa hasta ver un océano entero.</li>
<li>En superficie, busca los alisios en el Atlántico tropical, el anticiclón de las Azores y las borrascas al norte.</li>
<li>Cambia al nivel de 250 hPa (unos 10 km) y localiza la corriente en chorro. Anota su velocidad máxima y si ondula mucho o poco.</li>
</ol>`,
        notas: [{ id: "global", label: "Qué has visto: alisios, anticiclón, chorro y su velocidad" }],
        tareasTitulo: "Lista",
        tareasIntro: "",
        tareas: [
          { id: "t1", texto: "Localizar los alisios del nordeste y del sudeste a ambos lados de la ZCIT." },
          { id: "t2", texto: "Localizar el anticiclón de las Azores y anotar su presión central." },
          { id: "t3", texto: "Encontrar la corriente en chorro a 250 hPa y anotar su velocidad." }
        ] },

      { id: "resumen", titulo: "Resumen", puntos: [
        R`<strong>Los trópicos tienen exceso de energía y los polos déficit.</strong> Atmósfera y océano transportan hasta 5 PW hacia los polos.`,
        R`<strong>Tres células por hemisferio:</strong> Hadley (0–30°), Ferrel (30–60°) y polar. En superficie, alisios, ponientes y levantes polares.`,
        R`<strong>A 30° desciende el aire:</strong> altas subtropicales y grandes desiertos. Hacia el ecuador, la ZCIT; hacia 60°, las bajas subpolares.`,
        R`<strong>La rotación limita la célula de Hadley:</strong> conservar el momento angular daría 134 m/s a 30°, y el flujo se rompe en remolinos mucho antes.`
      ] }
    ]
  },

  /* ───────────────────────── LECCIÓN 6 ───────────────────────── */
  {
    id: "met-6", n: 6, fase: 4, codigo: "M4.1",
    titulo: "Masas de aire, frentes y borrascas",
    sub: "Cómo chocan el aire frío y el cálido, qué tiempo trae cada frente y cómo nace y muere una borrasca.",
    horas: "4 horas",
    contexto: "Masas de aire: ártica (A), polar continental (cP), polar marítima (mP), tropical continental (cT), tropical marítima (mT). Frentes frío (pendiente 1:50 a 1:100, cumulonimbos, precipitación intensa y estrecha), cálido (1:150 a 1:300, secuencia Ci-Cs-As-Ns, lluvia continua y ancha), ocluido y estacionario. Modelo noruego de ciclón (Bjerknes y Solberg 1922). Ciclogénesis explosiva o bomba: caída de 24 hPa en 24 h a 60°, escalada por sin φ / sin 60° (Sanders y Gyakum 1980).",
    secciones: [
      { id: "intuicion", titulo: "Intuición", html: R`
<p class="lead">El tiempo de latitudes medias es, sobre todo, el choque entre aire frío del norte y aire cálido del sur. La línea donde se encuentran es un frente.</p>
<p>Una masa de aire es un volumen enorme de aire, de miles de kilómetros, con temperatura y humedad parecidas, que ha adquirido estando quieto sobre una región: el Ártico, Siberia, el Sahara, el Atlántico subtropical. Cuando se pone en marcha, lleva su carácter consigo.</p>
<p>Cuando dos masas distintas se encuentran no se mezclan fácilmente: el aire frío, más denso, se mete por debajo como una cuña, y el cálido sube por encima. Al subir, el aire cálido se enfría y forma nubes. Lo que cambia entre un frente frío y uno cálido es la pendiente de esa cuña: casi vertical en el frío, que trae chubascos violentos y breves, y muy tendida en el cálido, que trae lluvia suave durante horas.</p>
<p>Cambia de frente y gira la figura para ver la forma de la cuña fría y dónde se forman las nubes.</p>
<div data-widget="frente3d"></div>` },

      { id: "desarrollo", titulo: "Desarrollo", html: R`
<h3>1. Masas de aire</h3>
<p>Se nombran por la región de origen: <strong>c</strong> (continental, seca) o <strong>m</strong> (marítima, húmeda), y <strong>A</strong> (ártica), <strong>P</strong> (polar) o <strong>T</strong> (tropical).</p>
<div class="tabla"><table>
<thead><tr><th>Masa</th><th>Origen</th><th>Qué trae a la península</th></tr></thead>
<tbody>
<tr><td>Ártica (A)</td><td>Océano Ártico</td><td>Olas de frío intensas, nieve a cota baja en el norte</td></tr>
<tr><td>Polar continental (cP)</td><td>Siberia, Europa del este</td><td>Frío seco del este en invierno, cielos despejados y heladas</td></tr>
<tr><td>Polar marítima (mP)</td><td>Atlántico norte</td><td>Frescor, chubascos, nieve en montaña</td></tr>
<tr><td>Tropical marítima (mT)</td><td>Atlántico subtropical</td><td>Temperaturas suaves y humedad, lluvias en Galicia</td></tr>
<tr><td>Tropical continental (cT)</td><td>Sahara</td><td>Calor extremo y polvo en suspensión (calima)</td></tr>
</tbody></table></div>

<h3>2. Los frentes</h3>
<p>La superficie frontal no es vertical sino muy inclinada: el aire frío forma una cuña bajo el cálido. Su pendiente se mide como desnivel entre distancia horizontal.</p>
<p><strong>Frente frío.</strong> El aire frío avanza y empuja al cálido. Pendiente de 1:50 a 1:100. La cuña es empinada y levanta el aire cálido de golpe: cúmulos y cumulonimbos en una banda estrecha, con chubascos fuertes y a veces tormentas. Tras su paso, la temperatura y el punto de rocío caen, la presión sube y el viento rola (en el hemisferio norte, de suroeste a oeste o noroeste). El cielo se abre con buena visibilidad.</p>
<p><strong>Frente cálido.</strong> El aire cálido avanza sobre el frío, que se retira. Pendiente de 1:150 a 1:300. El ascenso es lento y extenso, y las nubes aparecen en una secuencia clásica: cirros muy por delante (hasta 1000 km), luego cirrostratos con halo alrededor del Sol, altostratos que dejan el Sol como tras un cristal esmerilado y, por último, nimbostratos con lluvia continua. Tras su paso sube la temperatura y el viento rola de sureste a suroeste.</p>
<p><strong>Frente ocluido.</strong> El frente frío, más rápido, alcanza al cálido y levanta del suelo todo el aire cálido. Es la fase madura y final de la borrasca. <strong>Frente estacionario:</strong> ninguna masa avanza.</p>

<h3>3. El ciclo de vida de una borrasca</h3>
<p>El <em>modelo noruego</em> de Vilhelm y Jacob Bjerknes, Halvor Solberg y Tor Bergeron (hacia 1919–1922) describe la vida de una borrasca de latitudes medias en cuatro fases:</p>
<ol>
<li><strong>Onda inicial:</strong> sobre un frente estacionario aparece una ondulación.</li>
<li><strong>Borrasca abierta:</strong> la presión cae en el vértice de la onda; se forman un frente cálido delante y uno frío detrás, con un «sector cálido» entre ambos.</li>
<li><strong>Oclusión:</strong> el frente frío alcanza al cálido.</li>
<li><strong>Disipación:</strong> la borrasca queda rodeada de aire frío y se rellena.</li>
</ol>
<p>La energía sale del contraste de temperatura: el aire cálido sube, el frío baja, y eso baja el centro de gravedad de la atmósfera y libera energía potencial que se convierte en viento. Hoy se sabe que la clave es el acoplamiento con una vaguada en altura, en el chorro polar, que el modelo noruego no conocía.</p>

<h3>4. Ciclogénesis explosiva</h3>
<p>Sanders y Gyakum (1980) llamaron <em>bomba</em> a una borrasca cuya presión central cae al menos 24 hPa en 24 horas a 60° de latitud. Como la intensidad del fenómeno depende de $f$, en otras latitudes el umbral se escala:</p>
$$\Delta p_{\text{umbral}} = 24\ \text{hPa} \times \frac{\sin\varphi}{\sin 60°}$$
<p>Su intensidad se mide en <em>bergerones</em>: la caída real dividida entre el umbral. Muchas de las borrascas con nombre que afectan a España y Portugal se profundizan de forma explosiva sobre el Atlántico.</p>
` + fuentes([FUENTES.ahrens, FUENTES.wh,
  R`<li>Bjerknes, J. y Solberg, H. (1922). Life cycle of cyclones and the polar front theory of atmospheric circulation. <em>Geofysiske Publikasjoner</em>, 3(1), 1–18.</li>`,
  R`<li>Sanders, F. y Gyakum, J. R. (1980). Synoptic-dynamic climatology of the "bomb". <em>Monthly Weather Review</em>, 108, 1589–1606.</li>`]) },

      { id: "ejemplo", titulo: "Ejemplo resuelto", html: R`
<h3>¿Con cuánta antelación avisan los cirros de un frente cálido?</h3>
<p>Un frente cálido tiene una pendiente de 1:150 y los cirros están a 8 km de altura sobre la superficie frontal. ¿A qué distancia por delante del frente aparecen?</p>
$$d = 8\ \text{km} \times 150 = 1200\ \text{km}$$
<p>Si el frente avanza a 25 km/h:</p>
$$t = \frac{1200\ \text{km}}{25\ \text{km/h}} = 48\ \text{h}$$
<p>Los cirros en forma de «colas de caballo» que se espesan hacia el oeste avisan de la lluvia con unos dos días de antelación. La sabiduría popular lo resume en refranes como «cielo empedrado, suelo mojado», que se refiere a los cirrocúmulos y altocúmulos que a menudo acompañan a esa llegada.</p>
<h3>¿Fue bomba una borrasca frente a Galicia?</h3>
<p>Una borrasca a 43° N pasa de 1000 hPa a 978 hPa en 24 horas. El umbral a esa latitud es</p>
$$24 \times \frac{\sin 43°}{\sin 60°} = 24 \times \frac{0{,}682}{0{,}866} = 18{,}9\ \text{hPa}$$
<p>Ha caído 22 hPa, por encima del umbral: es una ciclogénesis explosiva, de $22/18{,}9 = 1{,}16$ bergerones.</p>` },

      { id: "ejercicios", titulo: "Ejercicios", ejercicios: [
        { id: "e1", nivel: 1, titulo: "La geometría de los frentes",
          enunciado: R`<p>Recuerda: pendiente 1:N significa que la superficie sube 1 km por cada N km en horizontal.</p>`,
          partes: [
            { id: "a", pregunta: "Un frente frío tiene pendiente 1:80. ¿A qué altura está la superficie frontal 120 km por detrás del frente?", tipo: "num", unidad: "km", respuesta: 1.5, tol: 0.02,
              pistas: ["Altura = distancia / N."],
              solucion: R`$120/80 = 1{,}5$ km.` },
            { id: "b", pregunta: "Un frente cálido tiene pendiente 1:200 y hay cirros a 9 km. ¿A qué distancia por delante del frente están?", tipo: "num", unidad: "km", respuesta: 1800, tol: 0.02,
              pistas: ["Distancia = altura × N."],
              solucion: R`$9 \times 200 = 1800$ km.` },
            { id: "c", pregunta: "Si ese frente cálido avanza a 30 km/h, ¿cuántas horas tardará en llegar?", tipo: "num", unidad: "h", respuesta: 60, tol: 0.02,
              pistas: ["Tiempo = distancia / velocidad."],
              solucion: R`$1800/30 = 60$ h, dos días y medio.` }
          ] },
        { id: "e2", nivel: 2, titulo: "¿Bomba o no?",
          enunciado: R`<p>Umbral: $24\ \text{hPa} \times \sin\varphi / \sin 60°$ en 24 horas.</p>`,
          partes: [
            { id: "a", pregunta: "Umbral de ciclogénesis explosiva a 43° N.", tipo: "num", unidad: "hPa", respuesta: 18.9, tol: 0.02,
              pistas: ["sin 43° = 0,682 y sin 60° = 0,866."],
              solucion: R`$24 \times 0{,}682/0{,}866 = 18{,}9$ hPa.` },
            { id: "b", pregunta: "Una borrasca a 50° N pasa de 1000 a 975 hPa en 24 h. ¿Cuántos bergerones son?", tipo: "num", respuesta: 1.18, tol: 0.03,
              errores: [{ v: 1.04, msg: "Has dividido entre 24 hPa sin escalar por la latitud. A 50° el umbral es menor." }],
              pistas: ["Calcula el umbral a 50° y divide la caída real entre él."],
              solucion: R`Umbral: $24 \times 0{,}766/0{,}866 = 21{,}2$ hPa. Caída: 25 hPa. $25/21{,}2 = 1{,}18$ bergerones.` }
          ] },
        { id: "e3", nivel: 3, titulo: "Diagnóstico desde la ventana",
          enunciado: R`<p>Identifica qué ha pasado con las observaciones.</p>`,
          partes: [
            { id: "a", pregunta: "Tras una hora de chubasco fuerte con granizo, la temperatura baja 7 °C, el viento pasa de suroeste a noroeste, la presión sube y el cielo se abre. ¿Qué ha pasado?", tipo: "opcion",
              opciones: ["El paso de un frente cálido.", "El paso de un frente frío.", "La llegada de un anticiclón.", "Una ola de calor."],
              respuesta: 1,
              pistas: ["¿Qué frente trae precipitación breve e intensa y aire más frío detrás?"],
              solucion: R`Es la firma clásica de un frente frío: banda estrecha de convección, caída de temperatura, rolada del viento y subida de presión.` },
            { id: "b", pregunta: "Un día de agosto llega aire muy caliente y seco con polvo en suspensión desde el sur. ¿Qué masa de aire es?", tipo: "opcion",
              opciones: ["Polar marítima (mP).", "Tropical marítima (mT).", "Tropical continental (cT).", "Ártica (A)."],
              respuesta: 2,
              pistas: ["Caliente y seca: tropical y continental."],
              solucion: R`Tropical continental, de origen sahariano. La calima es polvo del desierto que viaja con ella.` },
            { id: "c", pregunta: "El cielo se cubre poco a poco: primero cirros, luego un halo alrededor del Sol y después un velo gris. ¿Qué esperas en las próximas horas?", tipo: "opcion",
              opciones: ["Un chubasco tormentoso breve.", "Lluvia débil y continua por la llegada de un frente cálido.", "Cielo despejado y heladas.", "Niebla de radiación."],
              respuesta: 1,
              pistas: ["Recuerda la secuencia Ci → Cs → As → Ns."],
              solucion: R`Es la secuencia del frente cálido: el aire cálido avanza en altura por delante del frente en superficie. Llegará lluvia moderada y persistente con nimbostratos.` }
          ] }
      ] },

      { id: "practica", titulo: "Práctica", html: R`
<h3>Sigue un frente por el mapa</h3>
<ol>
<li>Abre el mapa de análisis de AEMET con frentes en <a href="https://www.aemet.es/es/eltiempo/prediccion/mapa_frentes" target="_blank" rel="noopener">aemet.es → Mapas de análisis</a> o el de la Met Office.</li>
<li>Busca un frente frío que se acerque a la península y anota cuándo debería llegar a tu zona.</li>
<li>Ese día, anota cada hora la temperatura, el viento y la presión de tu estación de AEMET más cercana. Comprueba si cambian como dice el modelo.</li>
</ol>`,
        notas: [{ id: "frente", label: "Tabla horaria del paso del frente: hora, T, viento, presión, cielo" }],
        tareasTitulo: "Lista",
        tareasIntro: "",
        tareas: [
          { id: "t1", texto: "Localizar en un mapa un frente frío, uno cálido y uno ocluido." },
          { id: "t2", texto: "Registrar el paso de un frente con datos de una estación." },
          { id: "t3", texto: "Ver la secuencia de nubes de un frente cálido y fotografiarla." }
        ] },

      { id: "resumen", titulo: "Resumen", puntos: [
        R`<strong>Masas de aire:</strong> continental o marítima, y ártica, polar o tropical. Llevan consigo su temperatura y su humedad.`,
        R`<strong>Frente frío:</strong> cuña empinada (1:50–1:100), cumulonimbos, chubascos breves e intensos, bajada de temperatura.`,
        R`<strong>Frente cálido:</strong> cuña tendida (1:150–1:300), secuencia Ci → Cs → As → Ns, lluvia larga y suave, subida de temperatura.`,
        R`<strong>Una borrasca nace como onda en un frente, se abre, se ocluye y se rellena.</strong> Es explosiva si cae 24 hPa en 24 h (escalado por la latitud).`
      ] }
    ]
  },

  /* ───────────────────────── LECCIÓN 7 ───────────────────────── */
  {
    id: "met-7", n: 7, fase: 5, codigo: "M5.1",
    titulo: "Predicción numérica y caos",
    sub: "Cómo se calcula el tiempo de mañana con ecuaciones y por qué hay un límite a lo que se puede predecir.",
    horas: "3 a 4 horas",
    contexto: "Richardson (1922) y la primera predicción a mano; Charney, Fjørtoft y von Neumann (1950) en el ENIAC. Ecuaciones primitivas, malla, paso de tiempo, condición CFL, asimilación de datos. Lorenz (1963): sistema σ = 10, ρ = 28, β = 8/3, sensibilidad a las condiciones iniciales. Crecimiento exponencial del error con tiempo de duplicación de 1-2 días; límite de predecibilidad de unas dos semanas (Zhang et al. 2019). Predicción por conjuntos (ECMWF ENS, 51 miembros). Mejora de un día de antelación por década (Bauer, Thorpe y Brunet 2015). Modelos de IA: GraphCast (Lam et al. 2023), AIFS del ECMWF.",
    secciones: [
      { id: "intuicion", titulo: "Intuición", html: R`
<p class="lead">El tiempo de mañana se calcula. Se mide el estado actual de la atmósfera, se meten esos datos en las ecuaciones de la física y un superordenador avanza el reloj paso a paso.</p>
<p>La idea es la misma que la de cualquier simulación: divides la atmósfera en celdas, en cada una conoces temperatura, presión, viento y humedad, y usas las leyes de la física para calcular cómo cambian en el siguiente minuto. Repites el proceso miles de veces y tienes la previsión para dentro de diez días.</p>
<p>El problema es que nunca conoces el estado inicial perfectamente. Y en 1963 Edward Lorenz descubrió que en un sistema como la atmósfera los errores pequeños no se quedan pequeños: crecen de forma exponencial hasta que la previsión no se parece en nada a la realidad. Es el <em>efecto mariposa</em>.</p>
<div class="nota"><strong>Para un ingeniero.</strong> Es como un amplificador con realimentación positiva: el ruido de entrada, por pequeño que sea, se amplifica hasta saturar. Reducir el ruido inicial a la mitad solo retrasa la saturación un tiempo fijo, el tiempo de duplicación.</div>
<p>Las dos trayectorias de la figura empiezan separadas por una cantidad minúscula. Observa cuánto tardan en separarse y qué ocurre si bajas ρ por debajo de 24,74.</p>
<div data-widget="lorenz3d"></div>` },

      { id: "desarrollo", titulo: "Desarrollo", html: R`
<h3>1. Un poco de historia</h3>
<p>En 1922, Lewis Fry Richardson publicó el primer intento de predecir el tiempo resolviendo ecuaciones. Lo hizo a mano, durante semanas, para una previsión de 6 horas sobre Europa central. Su resultado fue un cambio de presión de 145 hPa en 6 horas, absurdo. Hoy sabemos que el error venía de no filtrar ondas rápidas en los datos iniciales, no del método. En 1950, Jule Charney, Ragnar Fjørtoft y John von Neumann hicieron en el ordenador ENIAC la primera predicción numérica con éxito, con un modelo muy simplificado.</p>

<h3>2. Las ecuaciones primitivas</h3>
<p>Un modelo meteorológico resuelve, en cada punto de una malla, un conjunto de ecuaciones que ya conoces en parte:</p>
<ul>
<li><strong>Movimiento</strong> (segunda ley de Newton en un sistema que gira): aceleración = fuerza de presión + Coriolis + gravedad + rozamiento.</li>
<li><strong>Equilibrio hidrostático</strong> en la vertical (en los modelos globales; los de alta resolución lo sustituyen por la ecuación vertical completa).</li>
<li><strong>Continuidad:</strong> la masa se conserva.</li>
<li><strong>Termodinámica:</strong> la temperatura cambia por expansión, radiación y calor latente.</li>
<li><strong>Agua:</strong> el vapor, las gotas y el hielo se transportan y cambian de fase.</li>
<li><strong>Ecuación de estado:</strong> $p = \rho R_d T$.</li>
</ul>
<p>Los procesos más pequeños que la celda (nubes convectivas, turbulencia, radiación en cada molécula) no se pueden resolver y se representan con <em>parametrizaciones</em>: fórmulas aproximadas que estiman su efecto medio. Son la principal fuente de error de los modelos, junto con el estado inicial.</p>

<h3>3. Malla y paso de tiempo</h3>
<p>El modelo determinista del Centro Europeo (ECMWF) usa una malla de unos 9 km en horizontal y 137 niveles en la vertical. El paso de tiempo no puede ser arbitrario: en un esquema explícito, una señal no puede cruzar más de una celda por paso. Es la <strong>condición de Courant-Friedrichs-Lewy (CFL)</strong>:</p>
$$\Delta t \le \frac{\Delta x}{c}$$
<p>donde $c$ es la velocidad de la señal más rápida que el modelo representa. Los modelos modernos usan esquemas semi-implícitos y semi-lagrangianos que permiten pasos mucho mayores.</p>

<h3>4. Asimilación de datos</h3>
<p>Cada día se usan decenas de millones de observaciones: estaciones, barcos, boyas, aviones, radiosondeos y, sobre todo, satélites. Pero no cubren todos los puntos de la malla. La <em>asimilación</em> combina las observaciones con la previsión anterior, pesando cada una por su incertidumbre, para obtener el mejor estado inicial posible. Matemáticamente es un problema de mínimos cuadrados, como un filtro de Kalman a escala gigantesca.</p>

<h3>5. Caos y límite de predecibilidad</h3>
<p>Lorenz (1963) redujo la convección a tres ecuaciones:</p>
$$\frac{dx}{dt} = \sigma (y - x), \qquad \frac{dy}{dt} = x(\rho - z) - y, \qquad \frac{dz}{dt} = xy - \beta z$$
<p>Con $\sigma = 10$, $\beta = 8/3$ y $\rho = 28$, la solución nunca se repite y dibuja la figura de mariposa: el <em>atractor de Lorenz</em>. Dos soluciones que empiezan casi iguales se separan como $\delta(t) \approx \delta_0\, e^{\lambda t}$, con $\lambda \approx 0{,}9$ para este sistema. Es la sensibilidad a las condiciones iniciales.</p>
<p>En la atmósfera real, los errores de escala sinóptica se duplican en uno o dos días. Los errores de escala pequeña crecen aún más deprisa y contagian a las grandes. Zhang y otros (2019) estimaron, con los mejores modelos, que el límite práctico de predecibilidad del tiempo en latitudes medias está en torno a dos semanas, por mucho que mejoren los modelos y las observaciones.</p>

<h3>6. Predicción por conjuntos</h3>
<p>Como el estado inicial es incierto, los centros meteorológicos no hacen una sola previsión, sino muchas: el ECMWF lanza 51 simulaciones con condiciones iniciales y física ligeramente distintas. Si todas coinciden, la previsión es fiable; si se abren en abanico, la atmósfera está en una situación poco predecible. La probabilidad de lluvia que ves en una aplicación sale de contar cuántos miembros dan lluvia.</p>

<h3>7. Cuánto hemos mejorado</h3>
<p>La previsión a 5 días de hoy es tan buena como la de 3 días de los años ochenta: se gana aproximadamente un día de antelación útil por década, gracias a más observaciones por satélite, mejor asimilación y más potencia de cálculo (Bauer, Thorpe y Brunet, 2015). Desde 2023, modelos de inteligencia artificial entrenados con décadas de reanálisis, como GraphCast de Google DeepMind, igualan o superan en muchas variables a los modelos físicos con un coste de cálculo mucho menor. El ECMWF ya mantiene uno operativo, el AIFS. Siguen dependiendo de la asimilación de datos tradicional para su estado inicial.</p>
` + fuentes([
  R`<li>Lorenz, E. N. (1963). Deterministic nonperiodic flow. <em>Journal of the Atmospheric Sciences</em>, 20, 130–141.</li>`,
  R`<li>Bauer, P., Thorpe, A. y Brunet, G. (2015). The quiet revolution of numerical weather prediction. <em>Nature</em>, 525, 47–55. <a href="https://doi.org/10.1038/nature14956" target="_blank" rel="noopener">doi:10.1038/nature14956</a></li>`,
  R`<li>Zhang, F. et al. (2019). What is the predictability limit of midlatitude weather? <em>Journal of the Atmospheric Sciences</em>, 76, 1077–1091.</li>`,
  R`<li>Lam, R. et al. (2023). Learning skillful medium-range global weather forecasting. <em>Science</em>, 382, 1416–1421. <a href="https://doi.org/10.1126/science.adi2336" target="_blank" rel="noopener">doi:10.1126/science.adi2336</a></li>`,
  R`<li>Lynch, P. (2008). The origins of computer weather prediction and climate modeling. <em>Journal of Computational Physics</em>, 227, 3431–3444.</li>`,
  FUENTES.holton]) },

      { id: "ejemplo", titulo: "Ejemplo resuelto", html: R`
<h3>¿Hasta cuándo sirve una previsión?</h3>
<p>Supón que el error de la previsión crece de forma exponencial y se duplica cada 2 días:</p>
$$\varepsilon(t) = \varepsilon_0 \cdot 2^{t/T_d}, \qquad T_d = 2\ \text{días}$$
<p>La previsión deja de tener valor cuando el error se hace igual a la diferencia típica entre dos días cualesquiera, el error de <em>saturación</em>. Si el error inicial es la décima parte de ese valor:</p>
$$10 = 2^{t/2} \quad\Longrightarrow\quad t = 2 \log_2 10 = 2 \times 3{,}32 = 6{,}6\ \text{días}$$
<p>Ahora supón que mejoramos las observaciones y el error inicial se divide entre 2. Como $\log_2 20 = \log_2 10 + 1$:</p>
$$t = 2 \log_2 20 = 6{,}6 + 2 = 8{,}6\ \text{días}$$
<p>Dividir el error inicial a la mitad solo añade un tiempo de duplicación, 2 días. Para ganar mucho hay que reducir el error en muchos factores 2. Por eso la mejora es lenta y por eso existe un límite: el error nunca puede ser cero.</p>` },

      { id: "ejercicios", titulo: "Ejercicios", ejercicios: [
        { id: "e1", nivel: 1, titulo: "El tamaño del problema",
          enunciado: R`<p>La superficie de la Tierra es de $5{,}1 \times 10^{8}$ km². El modelo usa celdas de 9 km × 9 km y 137 niveles.</p>`,
          partes: [
            { id: "a", pregunta: "¿Cuántas columnas tiene la malla?", tipo: "sci", respuesta: 6.30e6, tol: 0.02,
              errores: [{ v: 5.67e7, msg: "Has dividido entre 9 en lugar de entre 81 km². Cada celda mide 9 × 9 km." }],
              pistas: ["Área de una celda: 9 × 9 = 81 km²."],
              solucion: R`$5{,}1 \times 10^{8}/81 = 6{,}3 \times 10^{6}$ columnas.` },
            { id: "b", pregunta: "¿Cuántos puntos de malla tiene en total?", tipo: "sci", respuesta: 8.63e8, tol: 0.02,
              pistas: ["Multiplica las columnas por el número de niveles."],
              solucion: R`$6{,}3 \times 10^{6} \times 137 = 8{,}6 \times 10^{8}$ puntos, y en cada uno hay unas diez variables.` }
          ] },
        { id: "e2", nivel: 2, titulo: "Crecimiento del error",
          enunciado: R`<p>El error se duplica cada 1,8 días: $\varepsilon(t) = \varepsilon_0\, 2^{t/1{,}8}$.</p>`,
          partes: [
            { id: "a", pregunta: "Si el error inicial es el 1 % del de saturación, ¿cuántos días tarda en saturar?", tipo: "num", unidad: "días", respuesta: 11.96, tol: 0.02,
              errores: [{ v: 3.6, msg: "Has usado el logaritmo decimal. Con duplicaciones se usa log₂(100) = 6,64." }, { v: 8.29, msg: "Has usado el logaritmo natural. Con duplicaciones se usa log₂(100) = ln 100 / ln 2." }],
              pistas: ["Hay que crecer un factor 100. ¿Cuántas duplicaciones son? log₂(100) = ln(100)/ln(2)."],
              solucion: R`$t = 1{,}8 \log_2 100 = 1{,}8 \times 6{,}64 = 12{,}0$ días.` },
            { id: "b", pregunta: "¿Cuántos días se ganan si el error inicial se divide entre 2?", tipo: "num", unidad: "días", respuesta: 1.8, tol: 0.02,
              pistas: ["Un factor 2 más de crecimiento es una duplicación más."],
              solucion: R`Exactamente un tiempo de duplicación: 1,8 días.` },
            { id: "c", pregunta: "¿Por qué factor habría que reducir el error inicial para ganar una semana de previsión?", tipo: "num", respuesta: 14.8, tol: 0.03,
              pistas: ["Una semana son 7/1,8 duplicaciones. El factor es 2 elevado a eso."],
              solucion: R`$2^{7/1{,}8} = 2^{3{,}89} = 14{,}8$. Habría que medir la atmósfera unas 15 veces mejor, en todas partes y a todas las escalas.` }
          ] },
        { id: "e3", nivel: 3, titulo: "El paso de tiempo",
          enunciado: R`<p>Un modelo explícito con malla de 9 km tiene que representar ondas de gravedad que viajan a 300 m/s.</p>`,
          partes: [
            { id: "a", pregunta: "Paso de tiempo máximo según la condición CFL.", tipo: "num", unidad: "s", respuesta: 30, tol: 0.02,
              errores: [{ v: 0.03, msg: "Revisa las unidades: 9 km son 9000 m." }],
              pistas: ["Δt ≤ Δx / c, con Δx en metros."],
              solucion: R`$\Delta t = 9000/300 = 30$ s.` },
            { id: "b", pregunta: "¿Cuántos pasos de tiempo hacen falta para una previsión a 10 días?", tipo: "num", respuesta: 28800, tol: 0.02,
              pistas: ["10 días son 864 000 s."],
              solucion: R`$864\,000/30 = 28\,800$ pasos, cada uno sobre casi $10^{9}$ puntos. Por eso hacen falta superordenadores, y por eso los esquemas semi-implícitos, que permiten pasos de varios minutos, fueron un avance decisivo.` },
            { id: "c", pregunta: "En una predicción por conjuntos, los 51 miembros dan temperaturas máximas para dentro de 6 días que van de 12 °C a 24 °C. ¿Qué significa?", tipo: "opcion",
              opciones: ["Que el modelo tiene un error de programación.", "Que la situación es poco predecible y conviene dar la previsión en forma de probabilidades.", "Que la máxima será de 18 °C con seguridad.", "Que hay que fiarse solo del miembro de control."],
              respuesta: 1,
              pistas: ["¿Qué mide la dispersión de un conjunto?"],
              solucion: R`La dispersión mide la incertidumbre del propio estado de la atmósfera. Un abanico tan ancho indica que pequeñas diferencias iniciales llevan a situaciones distintas, por ejemplo, que una borrasca pase o no pase. Lo honrado es comunicar la probabilidad.` }
          ] }
      ] },

      { id: "practica", titulo: "Práctica", html: R`
<h3>Mira un conjunto de verdad</h3>
<ol>
<li>Abre los meteogramas del ECMWF en <a href="https://charts.ecmwf.int/" target="_blank" rel="noopener">charts.ecmwf.int</a> y busca «ENS meteogram» para tu ciudad.</li>
<li>Observa cómo se ensancha la dispersión de la temperatura con los días. Anota a partir de qué día el rango supera los 10 °C.</li>
<li>Durante una semana, apunta cada día la máxima prevista para el sábado siguiente y, al final, la real. Comprueba cómo converge la previsión.</li>
</ol>`,
        notas: [{ id: "ens", label: "Día a día: máxima prevista para el sábado y máxima real" }],
        tareasTitulo: "Lista",
        tareasIntro: "",
        tareas: [
          { id: "t1", texto: "Abrir un meteograma de conjunto y localizar dónde se abre el abanico." },
          { id: "t2", texto: "Seguir durante una semana la previsión para un mismo día." },
          { id: "t3", texto: "Jugar con la figura de Lorenz: comprobar que cada factor 10 menos de error inicial añade el mismo tiempo." }
        ] },

      { id: "resumen", titulo: "Resumen", puntos: [
        R`<strong>Predecir el tiempo es resolver las ecuaciones de la física</strong> en una malla, a partir de un estado inicial obtenido por asimilación de datos.`,
        R`<strong>Lo que no cabe en la malla se parametriza.</strong> El paso de tiempo está limitado por la condición CFL, $\Delta t \le \Delta x/c$.`,
        R`<strong>La atmósfera es caótica:</strong> los errores se duplican cada uno o dos días y hay un límite de unas dos semanas.`,
        R`<strong>Los conjuntos convierten la incertidumbre en probabilidades.</strong> Se gana un día de previsión útil por década, y los modelos de IA ya compiten con los físicos.`
      ] }
    ]
  }
];

window.METEO = {
  lang: "es",
  math: true,
  nombre: "Curso de Meteorología",
  inicio: "met-inicio",
  tutor: "Eres un tutor de meteorología y ciencias de la atmósfera para un ingeniero de telecomunicaciones que también estudia astronomía. Responde en español de España, con rigor y cercanía. Explica primero la intuición física y luego la fórmula, sin dar pasos por supuestos. Relaciona con ingeniería (señales, realimentación, antenas, dB) cuando ayude. Basa tus respuestas en conocimiento establecido de libros de texto como Wallace y Hobbs, Holton, Ahrens o Stull, y distingue lo establecido de lo que sigue en investigación. Escribe las fórmulas en LaTeX entre signos de dólar, por ejemplo $p = \\rho R_d T$. Sin encabezados ni listas con formato Markdown; párrafos cortos.",
  tutorPh: "Por ejemplo: ¿por qué el aire se enfría al subir si no pierde calor?",
  home: {
    eyebrow: "Meteorología · 7 lecciones",
    titulo: "Del aire que respiras a la previsión del tiempo",
    sub: "Cada lección sigue el mismo camino que el curso de astronomía: intuición, desarrollo paso a paso, un ejemplo resuelto, ejercicios que se corrigen al momento y una práctica con datos reales. Cada una incluye una animación 3D que puedes girar y manipular.",
    stat3: ["6 bloques", "de la atmósfera a la predicción"]
  },
  fases: [
    { n: 0, titulo: "La atmósfera", meta: "Lección 1", resumen: "Composición, presión, equilibrio hidrostático y las capas de la atmósfera.",
      proximas: ["Instrumentos: estaciones, radiosondas, radar y satélites"] },
    { n: 1, titulo: "Energía y temperatura", meta: "Lección 2", resumen: "Radiación solar y terrestre, efecto invernadero, balance de energía y estaciones.",
      proximas: ["El ciclo diario de la temperatura y las inversiones"] },
    { n: 2, titulo: "El agua en el aire", meta: "Lección 3", resumen: "Humedad, procesos adiabáticos, estabilidad, nubes y efecto foehn.",
      proximas: ["Precipitación: cómo crecen las gotas y los copos", "Nieblas"] },
    { n: 3, titulo: "El viento", meta: "Lecciones 4 y 5", resumen: "Fuerzas sobre el aire, Coriolis, viento geostrófico y circulación general.",
      proximas: ["Vientos locales: brisas, valle y montaña, cierzo y levante"] },
    { n: 4, titulo: "Los sistemas del tiempo", meta: "Lección 6", resumen: "Masas de aire, frentes, borrascas y ciclogénesis explosiva.",
      proximas: ["Tormentas, granizo y tornados", "Ciclones tropicales y danas"] },
    { n: 5, titulo: "Predicción y clima", meta: "Lección 7", resumen: "Modelos numéricos, caos, predicción por conjuntos e inteligencia artificial.",
      proximas: ["El sistema climático y el cambio climático (IPCC AR6)"] }
  ],
  lecciones: LESSONS
};
})();
