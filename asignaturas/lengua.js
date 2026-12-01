/* =========================================================================
   ASIGNATURA: LENGUA CASTELLANA · 4º PRIMARIA (asignaturas/lengua.js)
   - Integra el contenido de las 5 fichas del libro (palabras agudas, llanas,
     esdrújulas, demostrativos y posesivos) junto con los ejercicios del
     examen de repaso (sin dar pistas visuales de tilde en las opciones de
     elección cuando se pregunta por acentuación/tilde).
   - Incluye preguntas de tipo 'fill' (rellenar / escribir respuesta: poner
     tilde o escribir la palabra con su tilde correspondiente y clasificar
     el tipo: aguda, llana o esdrújula; completar determinantes demostrativos
     y posesivos, etc.) compatibles tanto con interfaces que rendericen
     inputs/campos de escritura como con las que usan opciones.
   - Al pulsar un tema o bloque ("Practicar este tema" o selección de tema),
     generateQuestion devuelve preguntas exclusivamente de ese tema/bloque
     y garantiza que la primera pregunta de la práctica corresponda al tema o
     bloque seleccionado.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.lengua = {
  id: 'lengua',
  name: 'Lengua',
  icon: '📝',
  desc: 'Tildes, diptongos, demostrativos, posesivos, verbos y sintaxis',
  bg: 'bg-lengua',

  studyTitle: '📝 Repaso de Lengua · 4º Primaria',
  studyBlocks: {
    acentuacion: {
      label: '🎯 Acentuación e Hiatos',
      title: '🎯 Reglas de acentuación, diptongos e hiatos',
      guide: {
        type: 'syllable-stress',
        caption: 'Esquema de sílaba tónica: AGUDAS (última) · LLANAS (penúltima) · ESDRÚJULAS (antepenúltima)',
        svg: '<svg viewBox="0 0 360 76" width="100%" height="76" role="img" aria-label="Esquema visual de sílaba tónica en agudas, llanas y esdrújulas"><rect x="6" y="8" width="108" height="60" rx="10" fill="#eef6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="60" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">AGUDA · ÚLTIMA</text><text x="34" y="46" text-anchor="middle" font-size="12" fill="#64748b">co</text><text x="56" y="46" text-anchor="middle" font-size="12" fill="#64748b">ra</text><rect x="70" y="33" width="34" height="20" rx="5" fill="#dbeafe" stroke="#2563eb"/><text x="87" y="47" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">ZÓN</text><text x="60" y="62" text-anchor="middle" font-size="9" fill="#1e40af">Tilde: vocal, -n, -s</text><rect x="126" y="8" width="108" height="60" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/><text x="180" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">LLANA · PENÚLTIMA</text><rect x="135" y="33" width="30" height="20" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="150" y="47" text-anchor="middle" font-size="12" font-weight="bold" fill="#14532d">CÉS</text><text x="182" y="46" text-anchor="middle" font-size="12" fill="#64748b">ped</text><text x="180" y="62" text-anchor="middle" font-size="9" fill="#166534">Tilde: NO -n, -s, vocal</text><rect x="246" y="8" width="108" height="60" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/><text x="300" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#a16207">ESDRÚJULA · ANTEP.</text><rect x="253" y="33" width="32" height="20" rx="5" fill="#fef08a" stroke="#ca8a04"/><text x="269" y="47" text-anchor="middle" font-size="12" font-weight="bold" fill="#713f12">BRÚ</text><text x="297" y="46" text-anchor="middle" font-size="12" fill="#64748b">ju</text><text x="320" y="46" text-anchor="middle" font-size="12" fill="#64748b">la</text><text x="300" y="62" text-anchor="middle" font-size="9" fill="#854d0e">Tilde: SIEMPRE</text></svg>'
      },
      items: [
        { es: 'Agudas · Regla con tilde', va: 'Llevan tilde si acaban en vocal, -n o -s (regalo/regaló, celebracion/celebración, yoyo/yoyó, corazon/corazón, bambu/bambú, desvan/desván, almacen/almacén, menu/menú, pantalon/pantalón, cinturon/cinturón, boton/botón, calcetin/calcetín, melocoton/melocotón, esqui/esquí, balon/balón, baston/bastón, camion/camión, sofa/sofá)' },
        { es: 'Agudas · Regla sin tilde', va: 'No llevan tilde si terminan en otra consonante (amistad, color, andador, cortes, pared, reloj)' },
        { es: 'Llanas · Regla con tilde', va: 'Llevan tilde si terminan en consonante distinta de -n o -s (azucar/azúcar, arbol/árbol, debil/débil, nectar/néctar, portatil/portátil, torax/tórax, alcazar/alcázar, carcel/cárcel, versatil/versátil, futbol/fútbol, album/álbum, crater/cráter, comic/cómic, lapiz/lápiz, facil/fácil)' },
        { es: 'Llanas · Regla sin tilde', va: 'No llevan tilde si terminan en vocal, -n o -s (amarillo, servilleta, elegante, jueves, tomate, col, queso, uvas, examen, margen, joven, resumen, cuaderno, mesa)' },
        { es: 'Apellidos llanos con tilde', va: 'Llevan tilde por acabar en -z: Ramirez/Ramírez, Lopez/López, Fernandez/Fernández, Martinez/Martínez' },
        { es: 'Singular de llanas en plural', va: 'Al pasar del plural al singular se comprueba la terminación: lapices -> lapiz (con tilde), mastiles -> mastil (con tilde), margenes -> margen (sin tilde), jovenes -> joven (sin tilde), automoviles -> automovil (con tilde), resumenes -> resumen (sin tilde), cocteles -> coctel (con tilde), marmoles -> marmol (con tilde), carceles -> carcel (con tilde), fosiles -> fosil (con tilde)' },
        { es: 'Esdrújulas · Regla general', va: 'Llevan tilde SIEMPRE en la antepenúltima sílaba (exotico/exótico, brujula/brújula, helicoptero/helicóptero, telefono/teléfono, lampara/lámpara, semaforo/semáforo, fantasticos/fantásticos, magnificos/magníficos, libelula/libélula, publico/público, sabado/sábado, pajaro/pájaro, jovenes/jóvenes, musica/música)' },
        { es: 'Nombres propios esdrújulos', va: 'Llevan tilde SIEMPRE: Alvaro/Álvaro, Monica/Mónica, Angeles/Ángeles, Iñigo/Íñigo, Barbara/Bárbara, Merida/Mérida, Atlantida/Atlántida, Belen/Belén (aguda con tilde)' },
        { es: 'Vocales abiertas vs cerradas', va: 'Abiertas: a, e, o  ·  Cerradas: i, u' },
        { es: 'Diptongo (dos vocales juntas)', va: 'Se pronuncian en la misma sílaba (cie-lo, cui-da-do, ciu-dad, puer-ta, pei-ne, hue-vo)' },
        { es: 'Hiato (dos vocales separadas)', va: 'Se separan en sílabas distintas (a-e-re-o, ri-o/rí-o, pa-is/pa-ís, po-e-ta, te-a-tro, a-le-gri-a/a-le-grí-a)' },
        { es: 'Hiato con vocal cerrada tónica', va: 'Siempre lleva tilde (Ma-ri-a/Ma-rí-a, ba-ul/ba-úl, gru-a/grú-a, pa-is/pa-ís)' }
      ]
    },
    ortografia: {
      label: '✍️ Ortografía 4º',
      title: '✍️ Uso de B/V, G/J, H, LL/Y y signos de puntuación',
      guide: {
        type: 'orthography-compass',
        caption: 'Esquema de ortografía: terminaciones clave, puntuación y pares que suenan igual',
        svg: '<svg viewBox="0 0 360 66" width="100%" height="66" role="img" aria-label="Esquema visual de ortografía"><rect x="8" y="8" width="168" height="50" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/><text x="92" y="27" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">B / V / G / J / H</text><text x="92" y="45" text-anchor="middle" font-size="10" fill="#475569">-bir (B) · -avo/-ivo (V) · -aje (J)</text><rect x="184" y="8" width="168" height="50" rx="10" fill="#fdf4ff" stroke="#c084fc" stroke-width="1.5"/><text x="268" y="27" text-anchor="middle" font-size="11" font-weight="bold" fill="#6b21a8">PUNTUACIÓN Y HOMÓFONAS</text><text x="268" y="45" text-anchor="middle" font-size="10" fill="#7e22ce">Saludo carta -> : · tubo / tuvo</text></svg>'
      },
      items: [
        { es: 'Verbos acabados en -bir', va: 'Con B (escribir, recibir, subir) excepto hervir, servir y vivir' },
        { es: 'Adjetivos acabados en -avo, -ave, -ivo', va: 'Con V (suave, nuevo, deportivo, octavo)' },
        { es: 'Terminaciones -aje y -eje', va: 'Con J (equipaje, garaje, viaje, despeje)' },
        { es: 'Verbos acabados en -ger / -gir', va: 'Con G (coger, proteger, dirigir) excepto tejer y crujir' },
        { es: 'Palabras con bu-, bur-, bus-', va: 'Con B (bufanda, burbuja, buscar)' },
        { es: 'Palabras con hum-, horm-, hist-', va: 'Con H (humo, hormiga, historia)' },
        { es: 'Dos puntos (:)', va: 'Antes de una enumeración o tras el saludo de una carta' }
      ]
    },
    gramatica: {
      label: '🧩 Gramática y Oración',
      title: '🧩 Demostrativos, posesivos, clases de palabras, verbos y sintaxis',
      guide: {
        type: 'demonstratives-and-possessives-scheme',
        caption: 'Esquema de Demostrativos (Cercanía · Distancia media · Lejanía · Singular/Plural) y Posesivos',
        svg: '<svg viewBox="0 0 360 112" width="100%" height="112" role="img" aria-label="Esquema de demostrativos por distancia, género y número"><rect x="6" y="6" width="348" height="72" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="122" y="21" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">SINGULAR (Masc. / Fem.)</text><text x="276" y="21" text-anchor="middle" font-size="10" font-weight="bold" fill="#15803d">PLURAL (Masc. / Fem.)</text><rect x="12" y="26" width="336" height="15" rx="4" fill="#e0f2fe"/><text x="18" y="37" font-size="9.5" font-weight="bold" fill="#0c4a6e">CERCANÍA</text><text x="122" y="37" text-anchor="middle" font-size="9.5" fill="#0c4a6e">este · esta</text><text x="276" y="37" text-anchor="middle" font-size="9.5" fill="#0c4a6e">estos · estas</text><rect x="12" y="43" width="336" height="15" rx="4" fill="#fef3c7"/><text x="18" y="54" font-size="9.5" font-weight="bold" fill="#78350f">DIST. MEDIA</text><text x="122" y="54" text-anchor="middle" font-size="9.5" fill="#78350f">ese · esa</text><text x="276" y="54" text-anchor="middle" font-size="9.5" fill="#78350f">esos · esas</text><rect x="12" y="60" width="336" height="15" rx="4" fill="#fce7f3"/><text x="18" y="71" font-size="9.5" font-weight="bold" fill="#831843">LEJANÍA</text><text x="122" y="71" text-anchor="middle" font-size="9.5" fill="#831843">aquel · aquella</text><text x="276" y="71" text-anchor="middle" font-size="9.5" fill="#831843">aquellos · aquellas</text><rect x="6" y="83" width="348" height="23" rx="8" fill="#eef2ff" stroke="#818cf8" stroke-width="1.2"/><text x="180" y="98" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#3730a3">POSESIVOS: mi/mis · tu/tus · su/sus · nuestro/a/os/as · vuestro/a/os/as · mío/tuyo/suyo</text></svg>'
      },
      items: [
        { es: 'Demostrativos · Cercanía', va: 'Singular: este (masculino), esta (femenino) · Plural: estos (masculino), estas (femenino)' },
        { es: 'Demostrativos · Distancia media', va: 'Singular: ese (masculino), esa (femenino) · Plural: esos (masculino), esas (femenino)' },
        { es: 'Demostrativos · Lejanía', va: 'Singular: aquel (masculino), aquella (femenino) · Plural: aquellos (masculino), aquellas (femenino)' },
        { es: 'Concordancia y análisis de demostrativos', va: 'Concuerdan en género y número con el sustantivo y son determinantes delante de él (ejemplos: estos guantes -> masc., plural, cercanía; esas camisetas -> fem., plural, dist. media; aquellas cigueñas -> fem., plural, lejanía; esta bicicleta -> fem., singular, cercanía; aquel regalo -> masc., singular, lejanía; ese monopatin -> masc., singular, dist. media; este libro -> masc., singular, cercanía; aquellas montañas -> fem., plural, lejanía; ese balon -> masc., singular, distancia media; estas zapatillas -> fem., plural, cercanía)' },
        { es: 'Posesivos · Singular', va: 'Masculino: mi, tu, su, nuestro, vuestro, mio, tuyo, suyo · Femenino: mi, tu, su, nuestra, vuestra, mia, tuya, suya' },
        { es: 'Posesivos · Plural', va: 'Masculino: mis, tus, sus, nuestros, vuestros, mios, tuyos, suyos · Femenino: mis, tus, sus, nuestras, vuestras, mias, tuyas, suyas' },
        { es: 'Posesivos con sustantivos (ficha y examen)', va: 'Expresan a qué persona o personas pertenece un ser u objeto (ejemplos: nuestro colegio, mi maleta, tu idea, nuestro viaje, amiga tuya, vecina nuestra, vuestras bicicletas, mi jardin, sus ojos, su pelo, mi clase, nuestra proxima salida, sus obras, nuestros artistas, sus mochilas, tu estuche, nuestra casa, su chaqueta)' },
        { es: 'Posesivo vs. Pronombre personal', va: 'El posesivo expresa pertenencia/acompaña al sustantivo (Tu perro es muy cariñoso; Tu hermano juega en el equipo; Me gusta mi bicicleta nueva; Han llamado a mi puerta); el pronombre personal sustituye al nombre (Tu tienes un perro cariñoso; Tu juegas en el equipo; A mi me gusta la bicicleta nueva; Me han llamado a mi)' },
        { es: 'Pronombres personales', va: 'Yo, tu, el/ella, nosotros/as, vosotros/as, ellos/as' },
        { es: 'Adverbios (palabras invariables)', va: 'Lugar (aqui), tiempo (ayer), modo (bien), cantidad (mucho)' },
        { es: 'Preposiciones más usadas', va: 'A, ante, bajo, con, contra, de, desde, en, entre, hacia, hasta, para, por, sin, sobre' },
        { es: 'Sujeto de la oración', va: 'Persona, animal o cosa que realiza la acción (concuerda con el verbo)' },
        { es: 'Predicado de la oración', va: 'Lo que se dice del sujeto (su núcleo siempre es un verbo)' }
      ]
    },
    vocabulario: {
      label: '📚 Vocabulario y Literatura',
      title: '📚 Polisemia, homófonas, prefijos/sufijos y recursos literarios',
      items: [
        { es: 'Palabras polisémicas', va: 'Tienen varios significados (banco, hoja, sierra, cresta)' },
        { es: 'Palabras homófonas', va: 'Suenan igual pero se escriben distinto (hola/ola, tubo/tuvo, vaca/baca)' },
        { es: 'Prefijos (van delante)', va: 're-, des-, in-/im-, sub- (rehacer, desorden, imposible)' },
        { es: 'Sufijos (van detrás)', va: '-ero, -ista, -eria, -ito (panadero, artista, libreria)' },
        { es: 'Comparación o símil', va: 'Relaciona dos cosas usando "como" (Sus ojos brillan como estrellas)' },
        { es: 'Personificación', va: 'Da cualidades humanas a animales u objetos (El viento cantaba)' }
      ]
    }
  },

  topicOptions: [
    { id: 'acentuacion', label: '🎯 Acentuación e Hiatos (todas)' },
    { id: 'agudas', label: '⚡ Palabras agudas' },
    { id: 'llanas', label: '📐 Palabras llanas y apellidos' },
    { id: 'esdrujulas', label: '✨ Palabras esdrújulas' },
    { id: 'diptongos_hiatos', label: '🔤 Diptongos e hiatos' },
    { id: 'ortografia', label: '✍️ Ortografía 4º' },
    { id: 'gramatica', label: '🧩 Gramática y Oración (todas)' },
    { id: 'demostrativos', label: '📍 Los demostrativos' },
    { id: 'posesivos', label: '🎒 Los posesivos' },
    { id: 'verbos_sintaxis', label: '🗣️ Verbos, pronombres y sintaxis' },
    { id: 'vocabulario', label: '📚 Vocabulario y Literatura' }
  ],

  _questionBank: [
    // --- PALABRAS AGUDAS (con preguntas 'fill' para que el alumno escriba la palabra con tilde y/o el tipo) ---
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'balon',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "balon" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['balon', 'balón'],
      acceptTypes: ['aguda'],
      ok: 'balón — aguda',
      bad: ['balon — llana', 'balón — esdrújula', 'balon — aguda'],
      e: '"Balon" (balón) es una palabra aguda (sílaba tónica en la última) y lleva tilde porque termina en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'camion',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "camion" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['camion', 'camión'],
      acceptTypes: ['aguda'],
      ok: 'camión — aguda',
      bad: ['camion — llana', 'camión — esdrújula', 'camion — aguda'],
      e: '"Camion" (camión) es aguda y lleva tilde por terminar en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'reloj',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "reloj" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['reloj'],
      acceptTypes: ['aguda'],
      ok: 'reloj — aguda',
      bad: ['relój — aguda', 'reloj — llana', 'reloj — esdrújula'],
      e: '"Reloj" es aguda (fuerza en la última sílaba) y no lleva tilde porque termina en -j (no en vocal, -n ni -s).'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'sofa',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "sofa" con su tilde correspondiente e indica qué tipo de palabra es:',
      acceptWords: ['sofa', 'sofá'],
      acceptTypes: ['aguda'],
      ok: 'sofá — aguda',
      bad: ['sofa — llana', 'sofá — esdrújula', 'sofa — aguda'],
      e: '"Sofa" (sofá) es aguda y lleva tilde porque termina en vocal (-a).'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'pared',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "pared" (sin tilde porque acaba en -d) e indica qué tipo de palabra es:',
      acceptWords: ['pared'],
      acceptTypes: ['aguda'],
      ok: 'pared — aguda',
      bad: ['paréd — aguda', 'pared — llana', 'pared — esdrújula'],
      e: '"Pared" es aguda y no lleva tilde porque termina en -d.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: '¿Qué regla siguen las palabras agudas para llevar tilde?',
      ok: 'Llevan tilde cuando terminan en vocal, -n o -s',
      bad: ['Llevan tilde siempre en la ultima silaba', 'Llevan tilde solo cuando terminan en consonante distinta de -n o -s', 'Nunca llevan tilde en nombres propios'],
      e: 'Las palabras agudas tienen la silaba tonica en la ultima silaba y llevan tilde si acaban en vocal, -n o -s (regalo -> regaló, celebracion -> celebración, yoyo -> yoyó, corazon -> corazón, bambu -> bambú, camion -> camión, balon -> balón).'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'En el examen ("balon", "camion", "reloj"), ¿cuáles son palabras agudas que DEBEN llevar tilde?',
      ok: 'balon y camion (reloj termina en -j y no lleva tilde)',
      bad: ['balon, camion y reloj', 'solo reloj', 'ninguna de las tres lleva tilde'],
      e: '"Balon" (balón) y "camion" (camión) son agudas terminadas en -n y llevan tilde; "reloj" es aguda terminada en -j y no lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Completa la oración del examen: "En el ___ guardamos las cajas." (palabra aguda que lleva tilde)',
      ok: 'almacen',
      bad: ['alcazar', 'cuaderno', 'reloj'],
      e: '"Almacen" (almacén) es palabra aguda terminada en -n y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: '¿Cuál de estas palabras agudas de la ficha DEBE llevar tilde al escribirla bien?',
      ok: 'corazon',
      bad: ['amistad', 'color', 'andador'],
      e: '"Corazon" (corazón) es aguda y acaba en -n, por lo que lleva tilde. "Amistad", "color" y "andador" acaban en consonante distinta de -n o -s.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'En la ficha "De postre hay ___ en almibar / Belen perdio un ___ en la nieve", ¿que pareja de palabras agudas con tilde debe llevarla?',
      ok: 'melocoton y esqui',
      bad: ['amistad y pared', 'andador y cortes', 'color y pared'],
      e: '"Melocoton" (melocotón, acaba en -n) y "esqui" (esquí, acaba en vocal) son palabras agudas con tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: '¿Qué grupo contiene palabras agudas que DEBEN llevar tilde en las fichas de ropa?',
      ok: 'pantalon, cinturon, boton y calcetin',
      bad: ['amistad, cortes, color y pared', 'andador, pared, cortes y amistad', 'cortes, color, pared y andador'],
      e: '"Pantalon" (pantalón), "cinturon" (cinturón), "boton" (botón) y "calcetin" (calcetín) son agudas terminadas en -n y llevan tilde.'
    },

    // --- PALABRAS LLANAS (con preguntas 'fill' + elección) ---
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'arbol',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "arbol" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['arbol', 'árbol'],
      acceptTypes: ['llana'],
      ok: 'árbol — llana',
      bad: ['arbol — aguda', 'árbol — esdrújula', 'arbol — llana'],
      e: '"Arbol" (árbol) es llana (sílaba tónica en la penúltima) y lleva tilde por acabar en -l (consonante distinta de -n o -s).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'cuaderno',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "cuaderno" (sin tilde porque acaba en vocal) e indica de qué tipo es:',
      acceptWords: ['cuaderno'],
      acceptTypes: ['llana'],
      ok: 'cuaderno — llana',
      bad: ['cuadérno — llana', 'cuaderno — aguda', 'cuaderno — esdrújula'],
      e: '"Cuaderno" es llana y no lleva tilde porque termina en vocal (-o).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'lapiz',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "lapiz" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['lapiz', 'lápiz'],
      acceptTypes: ['llana'],
      ok: 'lápiz — llana',
      bad: ['lapiz — aguda', 'lápiz — esdrújula', 'lapiz — llana'],
      e: '"Lapiz" (lápiz) es llana y lleva tilde por terminar en -z.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'facil',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "facil" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['facil', 'fácil'],
      acceptTypes: ['llana'],
      ok: 'fácil — llana',
      bad: ['facil — aguda', 'fácil — esdrújula', 'facil — llana'],
      e: '"Facil" (fácil) es llana y lleva tilde por terminar en -l.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'mesa',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "mesa" (sin tilde porque acaba en vocal) e indica qué tipo de palabra es:',
      acceptWords: ['mesa'],
      acceptTypes: ['llana'],
      ok: 'mesa — llana',
      bad: ['mésa — llana', 'mesa — aguda', 'mesa — esdrújula'],
      e: '"Mesa" es llana y no lleva tilde porque termina en vocal (-a).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: '¿Cuándo llevan tilde las palabras llanas?',
      ok: 'Cuando terminan en consonante que no sea -n ni -s',
      bad: ['Cuando terminan en vocal, -n o -s', 'Siempre, en todas las palabras llanas', 'Solo cuando terminan en vocal'],
      e: 'Las palabras llanas tienen la silaba tonica en la penultima silaba y llevan tilde si acaban en consonante distinta de -n o -s (azucar -> azúcar, arbol -> árbol, debil -> débil).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: 'Completa la oración del examen: "Mi primo juega muy bien al ___." (palabra llana con tilde)',
      ok: 'futbol',
      bad: ['balon', 'reloj', 'sabado'],
      e: '"Futbol" (fútbol) es palabra llana terminada en -l y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: '¿Cuáles de estas palabras llanas de la ficha DEBEN llevar tilde?',
      ok: 'nectar, portatil, torax, alcazar, carcel y versatil',
      bad: ['amarillo, servilleta, elegante y jueves', 'tomate, col, queso y uvas', 'jueves, amarillo, elegante y servilleta'],
      e: 'Terminan en consonante distinta de -n o -s (-r, -l, -x): néctar, portátil, tórax, alcázar, cárcel y versátil.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Apellidos',
      q: '¿Qué grupo de apellidos llanos de la ficha DEBE llevar tilde en la penúltima sílaba?',
      ok: 'Ramirez, Lopez, Fernandez y Martinez',
      bad: ['Ninguno de estos apellidos lleva tilde', 'Solo los que terminan en vocal', 'Solo los que terminan en -s'],
      e: 'Ramírez, López, Fernández y Martínez son palabras llanas acabadas en -z (consonante distinta de -n o -s) y llevan tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Singular de plurales',
      q: 'Al pasar al SINGULAR las palabras "lapices", "mastiles" y "automoviles", ¿cuáles deben llevar tilde?',
      ok: 'Todas (lapiz, mastil y automovil)',
      bad: ['Ninguna (lapiz, mastil y automovil sin tilde)', 'Solo lapiz y mastil', 'Solo automovil'],
      e: 'En singular acaban en -z o -l (consonantes distintas de -n o -s) y son llanas: lápiz, mástil y automóvil llevan tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Singular de plurales',
      q: 'Al pasar al SINGULAR las palabras "margenes", "jovenes" y "resumenes", ¿cómo quedan respecto a la tilde?',
      ok: 'Sin tilde (margen, joven y resumen), porque terminan en -n',
      bad: ['Con tilde (margen, joven y resumen), porque son llanas', 'Solo margen lleva tilde', 'Solo joven lleva tilde'],
      e: 'En singular terminan en -n (margen, joven, resumen) y las palabras llanas acabadas en -n no llevan tilde.'
    },

    // --- PALABRAS ESDRÚJULAS (con preguntas 'fill' + elección) ---
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'lampara',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "lampara" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['lampara', 'lámpara'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'lámpara — esdrújula',
      bad: ['lampara — llana', 'lámpara — aguda', 'lampara — esdrújula'],
      e: '"Lampara" (lámpara) es esdrújula (antepenúltima sílaba tónica) y lleva tilde siempre.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'pajaro',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "pajaro" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['pajaro', 'pájaro'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'pájaro — esdrújula',
      bad: ['pajaro — llana', 'pájaro — aguda', 'pajaro — esdrújula'],
      e: '"Pajaro" (pájaro) es esdrújula y lleva tilde siempre en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'sabado',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "sabado" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['sabado', 'sábado'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'sábado — esdrújula',
      bad: ['sabado — aguda', 'sábado — llana', 'sabado — esdrújula'],
      e: '"Sabado" (sábado) es esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'jovenes',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "jovenes" con tilde si corresponde e indica de qué tipo es (aguda, llana o esdrújula):',
      acceptWords: ['jovenes', 'jóvenes'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'jóvenes — esdrújula',
      bad: ['jovenes — llana', 'jóvenes — aguda', 'jovenes — esdrújula'],
      e: '"Jovenes" (jóvenes) es esdrújula (jo-ve-nes) y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'musica',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "musica" con su tilde correspondiente e indica qué tipo de palabra es:',
      acceptWords: ['musica', 'música'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'música — esdrújula',
      bad: ['musica — aguda', 'música — llana', 'musica — esdrújula'],
      e: '"Musica" (música) es esdrújula y todas las palabras esdrújulas llevan tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: '¿Cuándo llevan tilde las palabras esdrújulas?',
      ok: 'Siempre, sobre la vocal de la antepenultima silaba',
      bad: ['Solo cuando terminan en vocal, -n o -s', 'Solo cuando terminan en consonante distinta de -n o -s', 'Unicamente en nombres comunes'],
      e: 'Todas las palabras esdrujulas llevan tilde sin excepcion en la antepenultima silaba (exotico -> exótico, brujula -> brújula, Merida -> Mérida).'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Completa la oración del examen: "El ___ aterrizo en la pista." (palabra esdrujula con tilde)',
      ok: 'helicoptero',
      bad: ['avion', 'balon', 'arbol'],
      e: '"Helicoptero" (helicóptero) es palabra esdrújula y lleva tilde en la antepenultima silaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: '¿Qué nombres de objetos de la ficha son palabras esdrújulas y, por tanto, llevan tilde?',
      ok: 'helicoptero, telefono, lampara y semaforo',
      bad: ['pantalon, cinturon, boton y calcetin', 'nectar, portatil, torax y carcel', 'amistad, color, pared y andador'],
      e: 'He-li-cop-te-ro (helicóptero), te-le-fo-no (teléfono), lam-pa-ra (lámpara) y se-ma-fo-ro (semáforo) son esdrújulas.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas · Nombres propios',
      q: '¿Cuáles de estos nombres propios de la ficha son esdrújulos y deben llevar tilde?',
      ok: 'Alvaro, Monica, Angeles, Iñigo y Barbara',
      bad: ['Ninguno lleva tilde por ser nombre propio', 'Solo Alvaro y Monica', 'Solo Iñigo y Barbara'],
      e: 'Álvaro, Mónica, Ángeles, Íñigo y Bárbara son nombres propios esdrújulos y llevan tilde siempre.'
    },

    // --- DIPTONGOS E HIATOS ---
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: '¿Por qué lleva tilde la palabra "pais" (país)?',
      ok: 'Porque hay un hiato formado por vocal abierta + vocal cerrada tonica',
      bad: ['Porque es aguda acabada en -s', 'Porque es esdrujula', 'Porque tiene un diptongo'],
      e: 'Pa-is (pa-ís) separa las dos vocales en silabas distintas (hiato) y la i tonica lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: '¿Cuál de estas palabras contiene un DIPTONGO (dos vocales en la misma sílaba)?',
      ok: 'ciudad',
      bad: ['poeta', 'teatro', 'alegria'],
      e: 'Ciu-dad une dos vocales cerradas (i + u) en una sola silaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: '¿Cuál de estas palabras contiene un HIATO (vocales en sílabas separadas)?',
      ok: 'baul',
      bad: ['puerta', 'peine', 'huevo'],
      e: 'Ba-ul (ba-úl) tiene vocal abierta (a) y vocal cerrada tonica (u), por lo que se separan.'
    },

    // --- ORTOGRAFÍA (block: ortografia) ---
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Qué palabra está escrita correctamente?',
      ok: 'equipaje',
      bad: ['equipage', 'ekipaje', 'equipagje'],
      e: 'Las palabras acabadas en -aje y -eje se escriben con j: equipaje, viaje, garaje.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Cuál de estos verbos es una EXCEPCIÓN a la regla de los acabados en -bir?',
      ok: 'hervir',
      bad: ['escribir', 'recibir', 'subir'],
      e: 'Todos los verbos acabados en -bir se escriben con b excepto hervir, servir y vivir.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Qué adjetivo está escrito correctamente?',
      ok: 'deportivo',
      bad: ['deportibo', 'deportibbo', 'deportiuo'],
      e: 'Los adjetivos acabados en -avo, -ave, -evo, -ivo se escriben con v.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: 'Elige la opción correcta: "Ayer mi hermano ___ que ir al dentista."',
      ok: 'tuvo',
      bad: ['tubo', 'tuvoo', 'tubbo'],
      e: '"Tuvo" (con v) es del verbo tener; "tubo" (con b) es una pieza cilindrica hueca.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Qué verbo se escribe con G?',
      ok: 'proteger',
      bad: ['tejer', 'crujir', 'empujar'],
      e: 'Los verbos acabados en -ger y -gir se escriben con g (proteger, dirigir), salvo tejer y crujir.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Qué signo de puntuación se escribe justo después del saludo en una carta (ej. "Querida abuela___")?',
      ok: 'Dos puntos (:)',
      bad: ['Punto y coma (;)', 'Signo de cierre (?)', 'Comillas ("")'],
      e: 'Tras el encabezado o saludo de una carta se escriben dos puntos (:).'
    },

    // --- LOS DEMOSTRATIVOS ---
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: '¿Cuáles son los demostrativos de CERCANÍA en singular y plural?',
      ok: 'Singular: este, esta · Plural: estos, estas',
      bad: ['Singular: ese, esa · Plural: esos, esas', 'Singular: aquel, aquella · Plural: aquellos, aquellas', 'Singular: este, ese · Plural: estos, esos'],
      e: 'Cercania: este (masc. sing.), esta (fem. sing.), estos (masc. pl.), estas (fem. pl.).'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: '¿Cuáles son los demostrativos de DISTANCIA MEDIA en singular y plural?',
      ok: 'Singular: ese, esa · Plural: esos, esas',
      bad: ['Singular: este, esta · Plural: estos, estas', 'Singular: aquel, aquella · Plural: aquellos, aquellas', 'Singular: esa, aquella · Plural: esas, aquellas'],
      e: 'Distancia media: ese (masc. sing.), esa (fem. sing.), esos (masc. pl.), esas (fem. pl.).'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: '¿Cuáles son los demostrativos de LEJANÍA en singular y plural?',
      ok: 'Singular: aquel, aquella · Plural: aquellos, aquellas',
      bad: ['Singular: este, esta · Plural: estos, estas', 'Singular: ese, esa · Plural: esos, esas', 'Singular: aquel, ese · Plural: aquellos, esos'],
      e: 'Lejania: aquel (masc. sing.), aquella (fem. sing.), aquellos (masc. pl.), aquellas (fem. pl.).'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "este libro":',
      ok: 'Determinante demostrativo, masculino, singular, cercania',
      bad: ['Determinante demostrativo, femenino, plural, lejania', 'Determinante demostrativo, masculino, singular, distancia media', 'Determinante posesivo, masculino, singular'],
      e: '"Este" acompana a "libro" (masculino, singular) e indica cercania.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "aquellas montañas":',
      ok: 'Determinante demostrativo, femenino, plural, lejania',
      bad: ['Determinante demostrativo, masculino, plural, cercania', 'Determinante demostrativo, femenino, singular, distancia media', 'Determinante demostrativo, femenino, plural, cercania'],
      e: '"Aquellas" concuerda con "montañas" (femenino, plural) e indica lejania.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "ese balon":',
      ok: 'Determinante demostrativo, masculino, singular, distancia media',
      bad: ['Determinante demostrativo, masculino, singular, cercania', 'Determinante demostrativo, femenino, singular, lejania', 'Determinante demostrativo, masculino, plural, distancia media'],
      e: '"Ese" acompana a "balon" (masculino, singular) e indica distancia media.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "estas zapatillas":',
      ok: 'Determinante demostrativo, femenino, plural, cercania',
      bad: ['Determinante demostrativo, femenino, plural, lejania', 'Determinante demostrativo, masculino, plural, cercania', 'Determinante demostrativo, femenino, singular, distancia media'],
      e: '"Estas" concuerda con "zapatillas" (femenino, plural) e indica cercania.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: '¿Qué oración cumple la condición del examen (demostrativo de lejania + palabra esdrujula)?',
      ok: 'Aquel arbol tiene hojas verdes el sabado por la mañana.',
      bad: ['Este libro esta sobre la mesa.', 'Esas zapatillas son nuevas.', 'Mi hermano juega en el parque.'],
      e: '"Aquel" es demostrativo de lejania y "sabado" (sábado) es una palabra esdrujula.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'En "Este gato negro es Eclipse, esa gata blanca es Luna y aquel gatito es Trasto", ¿qué distancia indica cada demostrativo?',
      ok: 'este = cercania, esa = distancia media, aquel = lejania',
      bad: ['este = lejania, esa = cercania, aquel = distancia media', 'este = distancia media, esa = lejania, aquel = cercania', 'todos indican cercania'],
      e: '"Este" senala cercania, "esa" distancia media y "aquel" lejania.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el sintagma "aquellas cigueñas":',
      ok: 'Demostrativo, femenino, plural, expresa lejania',
      bad: ['Demostrativo, masculino, plural, expresa cercania', 'Demostrativo, femenino, singular, expresa distancia media', 'Demostrativo, masculino, singular, expresa lejania'],
      e: '"Aquellas" concuerda con "cigueñas" (femenino, plural) e indica lejania.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'En "estos guantes", "aquel regalo" y "ese monopatin", ¿qué demostrativo expresa distancia media?',
      ok: 'ese (masculino, singular, distancia media)',
      bad: ['estos (masculino, plural, distancia media)', 'aquel (masculino, singular, distancia media)', 'ninguno expresa distancia media'],
      e: '"Ese" indica distancia media; "estos" indica cercania y "aquel" indica lejania.'
    },

    // --- LOS POSESIVOS ---
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: '¿Cuáles son las formas femeninas singulares de los posesivos en la ficha?',
      ok: 'mi, tu, su, nuestra, vuestra, mia, tuya, suya',
      bad: ['mis, tus, sus, nuestras, vuestras, mias, tuyas, suyas', 'mi, tu, su, nuestro, vuestro, mio, tuyo, suyo', 'este, esta, ese, esa, aquel, aquella'],
      e: 'En femenino singular aparecen mi, tu, su, nuestra, vuestra, mia, tuya y suya.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'Completa las oraciones del examen: "Ayer vimos a Carlos y a Jimena con ___ mochilas / En ___ casa tenemos un perro."',
      ok: 'sus y nuestra',
      bad: ['nuestros y tu', 'tu y sus', 'misa y vuestro'],
      e: 'Con "mochilas" (de ellos/ellas) corresponde "sus"; con "casa" (de nosotros) corresponde "nuestra".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'Completa las oraciones del examen: "¿Has traido ___ estuche? / Marta perdio ___ chaqueta azul."',
      ok: 'tu y su',
      bad: ['nuestros y mi', 'vuestras y tu', 'sus y nuestros'],
      e: 'Con "estuche" (de ti) corresponde "tu"; con "chaqueta" (de ella) corresponde "su".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'En el examen ("Tu hermano juega en el equipo" / "Tu juegas en el equipo"), ¿cuál contiene un determinante posesivo?',
      ok: '"Tu hermano juega en el equipo" (posesivo: tu)',
      bad: ['"Tu juegas en el equipo" (posesivo: tu)', 'Ninguna de las dos tiene posesivo', 'Las dos tienen determinante posesivo'],
      e: 'En "Tu hermano", "tu" es determinante posesivo porque acompana al sustantivo "hermano"; en "Tu juegas", "tu" es pronombre personal.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'En el examen ("Me gusta mi bicicleta nueva" / "A mi me gusta la bicicleta nueva"), ¿cuál contiene un determinante posesivo?',
      ok: '"Me gusta mi bicicleta nueva" (posesivo: mi)',
      bad: ['"A mi me gusta la bicicleta nueva" (posesivo: mi)', 'Ninguna de las dos tiene posesivo', 'Las dos tienen determinante posesivo'],
      e: 'En "mi bicicleta", "mi" es determinante posesivo delante de "bicicleta"; en "A mi", "mi" es pronombre personal.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: '¿Qué oración cumple la condición del examen (determinante posesivo plural + palabra aguda con tilde)?',
      ok: 'Nuestros amigos llegaron en camion puntual.',
      bad: ['Mi hermano juega en el parque.', 'Aquel arbol tiene hojas verdes.', 'Estas zapatillas son azules.'],
      e: '"Nuestros" es determinante posesivo plural y "camion" (camión) es palabra aguda con tilde.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'En "Dejad vuestras bicicletas en mi jardin", ¿cuáles son los posesivos?',
      ok: 'vuestras y mi',
      bad: ['dejad y jardin', 'bicicletas y en', 'vuestras y jardin'],
      e: '"Vuestras" y "mi" expresan pertenencia y acompanan a los sustantivos "bicicletas" y "jardin".'
    },

    // --- VERBOS, PRONOMBRES, ADVERBIOS, PREPOSICIONES Y SINTAXIS ---
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'En "Nosotros llegaremos mañana", ¿qué clase de palabra es "Nosotros"?',
      ok: 'Pronombre personal',
      bad: ['Sustantivo comun', 'Adjetivo', 'Preposicion'],
      e: '"Nosotros" sustituye al nombre de las personas que hablan: es un pronombre personal.'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: '¿En qué tiempo verbal está la forma "estudiabamos"?',
      ok: 'Pasado (preterito imperfecto)',
      bad: ['Presente', 'Futuro', 'Infinitivo'],
      e: '"Estudiabamos" expresa una accion ocurrida en el pasado.'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: '¿Cuál de estas palabras es un ADVERBIO de tiempo?',
      ok: 'ayer',
      bad: ['rapido', 'mesa', 'desde'],
      e: '"Ayer" indica cuando ocurre la accion y es invariable: adverbio de tiempo.'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: '¿Cuál de estas palabras es una PREPOSICIÓN?',
      ok: 'hacia',
      bad: ['alli', 'alegre', 'cantar'],
      e: '"Hacia" es una preposicion (a, ante, bajo, con, de, desde, en, hacia, para, por...).'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'En "Mis abuelos viven en Alicante", ¿cuál es el SUJETO de la oración?',
      ok: 'Mis abuelos',
      bad: ['viven en Alicante', 'en Alicante', 'viven'],
      e: '¿Quienes viven en Alicante? Mis abuelos (sujeto).'
    },

    // --- VOCABULARIO, LITERATURA Y MORFOLOGÍA (block: vocabulario) ---
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué prefijo debemos añadir a "hacer" para indicar que se vuelve a hacer?',
      ok: 're- (rehacer)',
      bad: ['des- (deshacer)', 'in- (inhacer)', 'sub- (subhacer)'],
      e: 'El prefijo re- indica repeticion: rehacer = volver a hacer.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Cuál es la palabra PRIMITIVA de la familia: "panadero, panaderia, empanada, panecillo"?',
      ok: 'pan',
      bad: ['panadero', 'panaderia', 'empanada'],
      e: 'Todas derivan de la palabra primitiva "pan".'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué significa que "ola" y "hola" son palabras homófonas?',
      ok: 'Que se pronuncian igual pero se escriben distinto y tienen distinto significado',
      bad: ['Que significan exactamente lo mismo', 'Que son antonimos', 'Que son palabras esdrujulas'],
      e: 'Homofonas = igual sonido (homo- igual, -fono sonido), distinta escritura y significado.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué recurso literario aparece en: "Sus dientes eran como perlas blancas"?',
      ok: 'Comparacion (o simil)',
      bad: ['Personificacion', 'Onomatopeya', 'Trabalenguas'],
      e: 'Compara los dientes con perlas utilizando el nexo "como".'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué recurso literario aparece en: "Los arboles bailaban alegres con la brisa"?',
      ok: 'Personificacion',
      bad: ['Comparacion', 'Adivinanza', 'Refran'],
      e: 'Atribuye una accion humana (bailar alegres) a los arboles.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Morfología y Sílabas',
      q: '¿Cuál es el femenino de "actor"?',
      ok: 'actriz',
      bad: ['actora', 'actrisa', 'actrizza'],
      e: 'El femenino irregular de actor es actriz.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Morfología y Sílabas',
      q: '¿Cuál es el superlativo de "fuerte"?',
      ok: 'fortisimo / muy fuerte',
      bad: ['mas fuerte que', 'menos fuerte', 'fuertito'],
      e: 'El grado superlativo expresa la cualidad en su grado maximo (fortisimo).'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Morfología y Sílabas',
      q: '¿Cuál de estas palabras es un sustantivo COLECTIVO (en singular nombra un conjunto)?',
      ok: 'rebaño',
      bad: ['ovejas', 'perro', 'arboles'],
      e: '"Rebaño" esta en singular pero designa un conjunto de ovejas.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Morfología y Sílabas',
      q: '¿Qué palabra está bien dividida en sílabas?',
      ok: 'mur-cie-la-go',
      bad: ['mur-ci-e-la-go', 'murc-ie-la-go', 'mur-cie-lag-o'],
      e: 'Cie forma un diptongo (vocal cerrada + abierta tonica), asi que no se separa.'
    }
  ],

  _lastFilterKey: '',
  _seenByFilter: {},

  _normalizeFilterKey: function (filterInput) {
    if (!filterInput) return '__all__';
    if (typeof filterInput === 'string') {
      const s = filterInput.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return s || '__all__';
    }
    if (typeof filterInput === 'object') {
      const parts = [filterInput.subtopic, filterInput.topicId, filterInput.block, filterInput.topic]
        .filter(Boolean)
        .map(v => String(v).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
      return parts.join('|') || '__all__';
    }
    return '__all__';
  },

  _resolvePool: function (filterInput) {
    const bank = this._questionBank;
    let rawFilter = '';
    if (typeof filterInput === 'string') {
      rawFilter = filterInput.trim().toLowerCase();
    } else if (filterInput && typeof filterInput === 'object') {
      rawFilter = String(
        filterInput.subtopic || filterInput.topicId || filterInput.block || filterInput.topic || ''
      ).trim().toLowerCase();
    }

    if (!rawFilter || rawFilter === 'all' || rawFilter === 'todos') {
      return bank;
    }

    const norm = rawFilter
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (['agudas', 'palabras agudas', 'acentuacion de palabras agudas'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'agudas');
    }
    if (['llanas', 'palabras llanas', 'acentuacion de palabras llanas', 'apellidos', 'singular de llanas'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'llanas');
    }
    if (['esdrujulas', 'palabras esdrujulas', 'acentuacion de palabras esdrujulas', 'nombres propios esdrujulos'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'esdrujulas');
    }
    if (['diptongos', 'hiatos', 'diptongos_hiatos', 'diptongos e hiatos'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'diptongos_hiatos');
    }
    if (['acentuacion', 'acentuacion e hiatos', 'reglas de acentuacion, diptongos e hiatos'].includes(norm)) {
      return bank.filter(item => item.block === 'acentuacion');
    }
    if (['ortografia', 'ortografia 4o', 'ortografia 4º', 'uso de b/v, g/j, h, ll/y y signos de puntuacion'].includes(norm)) {
      return bank.filter(item => item.block === 'ortografia');
    }
    if (['demostrativos', 'los demostrativos', 'cercania', 'distancia media', 'lejania'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'demostrativos');
    }
    if (['posesivos', 'los posesivos'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'posesivos');
    }
    if (['verbos_sintaxis', 'verbos', 'sintaxis', 'verbos, pronombres y sintaxis', 'pronombres', 'adverbios', 'preposiciones', 'sujeto y predicado'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'verbos_sintaxis');
    }
    if (['gramatica', 'gramatica y oracion', 'demostrativos, posesivos, clases de palabras, verbos y sintaxis'].includes(norm)) {
      return bank.filter(item => item.block === 'gramatica');
    }
    if (['vocabulario', 'vocabulario y literatura', 'literatura', 'morfologia', 'morfologia y silabas', 'silabas'].includes(norm)) {
      return bank.filter(item => item.block === 'vocabulario');
    }

    const matched = bank.filter(item => {
      const b = item.block.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const s = item.subtopic.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const t = item.topic.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const q = item.q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return b.includes(norm) || s.includes(norm) || t.includes(norm) || q.includes(norm);
    });

    return matched.length > 0 ? matched : bank;
  },

  startTopicPractice: function (filterInput) {
    const key = this._normalizeFilterKey(filterInput);
    this._lastFilterKey = key;
    this._seenByFilter[key] = new Set();
    return this.generateQuestion(filterInput);
  },

  getQuestionsByTopic: function (filterInput) {
    return this._resolvePool(filterInput).slice();
  },

  checkFillAnswer: function (question, userWord, userType) {
    const norm = v => String(v || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    const wOk = Array.isArray(question.acceptWords) && question.acceptWords.length > 0
      ? question.acceptWords.map(norm).includes(norm(userWord))
      : true;
    const tOk = Array.isArray(question.acceptTypes) && question.acceptTypes.length > 0
      ? question.acceptTypes.map(norm).includes(norm(userType))
      : true;

    return {
      correct: wOk && tOk,
      wordCorrect: wOk,
      typeCorrect: tOk,
      expected: question.ok,
      explanation: question.explanation
    };
  },

  generateQuestion: function (filterInput) {
    const { pick, shuffle } = window.APP_UTILS;
    const pool = this._resolvePool(filterInput);
    const key = this._normalizeFilterKey(filterInput);

    if (key !== this._lastFilterKey) {
      this._lastFilterKey = key;
      this._seenByFilter[key] = new Set();
    }

    const seen = this._seenByFilter[key];
    let candidates = pool.filter((_, idx) => !seen.has(idx));
    if (candidates.length === 0) {
      seen.clear();
      candidates = pool;
    }

    const it = pick(candidates);
    const poolIdx = pool.indexOf(it);
    if (poolIdx !== -1) {
      seen.add(poolIdx);
    }

    if (it.type === 'fill') {
      return {
        subject: 'lengua',
        block: it.block,
        subtopic: it.subtopic,
        type: 'fill',
        topic: it.topic,
        prompt: it.prompt,
        placeholderWord: it.placeholderWord || 'Escribe la palabra',
        placeholderType: it.placeholderType || 'aguda, llana o esdrújula',
        acceptWords: it.acceptWords || [],
        acceptTypes: it.acceptTypes || [],
        q: it.q,
        answer: it.ok,
        explanation: it.e
      };
    }

    const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
    return {
      subject: 'lengua',
      block: it.block,
      subtopic: it.subtopic,
      type: 'choice',
      topic: it.topic,
      q: it.q,
      options: opts,
      answer: opts.indexOf(it.ok),
      explanation: it.e
    };
  }
};
