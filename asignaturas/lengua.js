/* =========================================================================
   ASIGNATURA: LENGUA CASTELLANA · 4º PRIMARIA (asignaturas/lengua.js)
   - Integra el contenido de las 5 fichas del libro (palabras agudas, llanas,
     esdrújulas, demostrativos y posesivos) junto con los ejercicios del
     examen de repaso y un amplio banco de juegos de ortografía, acentuación,
     diptongos/hiatos, demostrativos, posesivos, sintaxis y vocabulario.
   - Soporta preguntas de tipo 'fill' (escribir/rellenar palabra y tipo:
     aguda, llana o esdrújula; o escribir la forma correcta de ortografía,
     demostrativo, posesivo o sujeto) y preguntas de elección múltiple
     ('choice') con juegos variados.
   - Al pulsar un tema o bloque, generateQuestion devuelve preguntas de ese
     tema/bloque y evita repetir hasta agotar el bloque.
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
    // =====================================================================
    // 1. PALABRAS AGUDAS (ESCRIBIR + CLASIFICAR + JUEGOS DE REGLAS Y HUECOS)
    // =====================================================================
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
      type: 'fill',
      prompt: 'almacen',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "almacen":',
      acceptWords: ['almacen', 'almacén'],
      acceptTypes: ['aguda'],
      ok: 'almacén — aguda',
      bad: ['almacen — llana', 'almacén — esdrújula', 'almacen — aguda'],
      e: '"Almacen" (almacén) es aguda y lleva tilde por terminar en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'corazon',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "corazon":',
      acceptWords: ['corazon', 'corazón'],
      acceptTypes: ['aguda'],
      ok: 'corazón — aguda',
      bad: ['corazon — llana', 'corazón — esdrújula', 'corazon — aguda'],
      e: '"Corazon" (corazón) es aguda y lleva tilde por terminar en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'bambu',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "bambu":',
      acceptWords: ['bambu', 'bambú'],
      acceptTypes: ['aguda'],
      ok: 'bambú — aguda',
      bad: ['bambu — llana', 'bambú — esdrújula', 'bambu — aguda'],
      e: '"Bambu" (bambú) es aguda y lleva tilde porque termina en vocal (-u).'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'calcetin',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "calcetin":',
      acceptWords: ['calcetin', 'calcetín'],
      acceptTypes: ['aguda'],
      ok: 'calcetín — aguda',
      bad: ['calcetin — llana', 'calcetín — esdrújula', 'calcetin — aguda'],
      e: '"Calcetin" (calcetín) es aguda y lleva tilde porque acaba en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'amistad',
      placeholderWord: 'Escribe la palabra (sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "amistad" (sin tilde porque acaba en -d) e indica de qué tipo es:',
      acceptWords: ['amistad'],
      acceptTypes: ['aguda'],
      ok: 'amistad — aguda',
      bad: ['amistád — aguda', 'amistad — llana', 'amistad — esdrújula'],
      e: '"Amistad" es aguda (a-mis-TAD) y no lleva tilde por terminar en -d.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: '¿Qué regla siguen las palabras agudas para llevar tilde?',
      ok: 'Llevan tilde cuando terminan en vocal, -n o -s',
      bad: ['Llevan tilde siempre en la ultima silaba', 'Llevan tilde solo cuando terminan en consonante distinta de -n o -s', 'Nunca llevan tilde en nombres propios'],
      e: 'Las palabras agudas tienen la silaba tonica en la ultima silaba y llevan tilde si acaban en vocal, -n o -s.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego de reglas: ¿Por qué "sofá" lleva tilde y "pared" NO?',
      ok: '"Sofá" es aguda y termina en vocal; "pared" es aguda y termina en -d',
      bad: ['"Sofá" es llana y "pared" es esdrújula', 'Porque "pared" termina en vocal y "sofá" en consonante', 'Las dos son esdrújulas'],
      e: 'Las agudas llevan tilde si terminan en vocal, -n o -s ("sofá" acaba en -a); "pared" acaba en -d y no lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Completa la oración del examen: "En el ___ guardamos las cajas."',
      ok: 'almacén',
      bad: ['alcázar', 'fútbol', 'helicóptero'],
      e: '"Almacén" es aguda terminada en -n y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego caza-agudas: ¿Cuál de estas palabras es AGUDA y lleva tilde?',
      ok: 'pantalón',
      bad: ['lápiz', 'árbol', 'brújula'],
      e: '"Pantalón" tiene la sílaba tónica en la última sílaba y acaba en -n, por lo que es aguda con tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego de clasificación: ¿Qué tipo de palabra es "cinturón"?',
      ok: 'Aguda con tilde (acaba en -n)',
      bad: ['Llana con tilde', 'Esdrújula', 'Aguda sin tilde'],
      e: 'Cin-tu-RÓN tiene la sílaba tónica en la última sílaba y termina en -n: aguda con tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego de la intrusa: ¿Cuál de estas palabras NO es aguda?',
      ok: 'lámpara',
      bad: ['camión', 'reloj', 'sofá'],
      e: '"Lámpara" es esdrújula (LÁM-pa-ra); "camión", "reloj" y "sofá" son agudas.'
    },

    // =====================================================================
    // 2. PALABRAS LLANAS Y APELLIDOS (ESCRIBIR + CLASIFICAR + SINGULAR/PLURAL)
    // =====================================================================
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
      e: '"Arbol" (árbol) es llana y lleva tilde por acabar en -l.'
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
      type: 'fill',
      prompt: 'futbol',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "futbol":',
      acceptWords: ['futbol', 'fútbol'],
      acceptTypes: ['llana'],
      ok: 'fútbol — llana',
      bad: ['futbol — aguda', 'fútbol — esdrújula', 'futbol — llana'],
      e: '"Futbol" (fútbol) es llana y lleva tilde por terminar en -l.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'azucar',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "azucar":',
      acceptWords: ['azucar', 'azúcar'],
      acceptTypes: ['llana'],
      ok: 'azúcar — llana',
      bad: ['azucar — aguda', 'azúcar — esdrújula', 'azucar — llana'],
      e: '"Azucar" (azúcar) es llana y lleva tilde porque termina en -r.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'album',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "album":',
      acceptWords: ['album', 'álbum'],
      acceptTypes: ['llana'],
      ok: 'álbum — llana',
      bad: ['album — aguda', 'álbum — esdrújula', 'album — llana'],
      e: '"Album" (álbum) es llana y lleva tilde porque termina en -m.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'examen',
      placeholderWord: 'Escribe la palabra (sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "examen" (sin tilde porque acaba en -n) e indica de qué tipo es:',
      acceptWords: ['examen'],
      acceptTypes: ['llana'],
      ok: 'examen — llana',
      bad: ['exámen — llana', 'examen — aguda', 'examen — esdrújula'],
      e: '"Examen" es llana y no lleva tilde porque termina en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: '¿Cuándo llevan tilde las palabras llanas?',
      ok: 'Cuando terminan en consonante que no sea -n ni -s',
      bad: ['Cuando terminan en vocal, -n o -s', 'Siempre, en todas las palabras llanas', 'Solo cuando terminan en vocal'],
      e: 'Las palabras llanas llevan tilde si acaban en consonante distinta de -n o -s.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: 'Juego de reglas: ¿Por qué "fácil" lleva tilde y "mesa" NO?',
      ok: '"Fácil" es llana y acaba en -l (no -n ni -s); "mesa" es llana y acaba en vocal',
      bad: ['"Fácil" es aguda y "mesa" es esdrújula', 'Porque las palabras llanas llevan tilde si acaban en vocal', 'Porque "mesa" termina en -s'],
      e: '"Fácil" es llana y acaba en -l; "mesa" es llana y acaba en vocal (-a).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: 'Completa la oración del examen: "Mi primo juega muy bien al ___."',
      ok: 'fútbol',
      bad: ['almacén', 'helicóptero', 'sofá'],
      e: '"Fútbol" es palabra llana terminada en -l y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Apellidos',
      q: 'Juego de apellidos: ¿Cuál de estos apellidos es LLANO y lleva tilde?',
      ok: 'Fernández',
      bad: ['Belén', 'Álvaro', 'Mónica'],
      e: 'Fer-NÁN-dez es palabra llana terminada en -z y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Singular de plurales',
      q: 'Juego singular/plural: Si pasas "márgenes" al singular ("margen"), ¿lleva tilde?',
      ok: 'No, porque "margen" es llana y termina en -n',
      bad: ['Sí, porque todas las llanas llevan tilde', 'Sí, porque en plural llevaba tilde', 'No, porque es aguda'],
      e: 'Al pasar a "margen", es una palabra llana acabada en -n, por lo que no lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Singular de plurales',
      q: 'Juego singular/plural: Si pasas "mástiles" al singular ("mástil"), ¿lleva tilde?',
      ok: 'Sí, porque "mástil" es llana y termina en -l',
      bad: ['No, porque termina en -l', 'No, porque es aguda', 'Solo en plural'],
      e: '"Mástil" es palabra llana acabada en consonante distinta de -n o -s (-l), así que lleva tilde.'
    },

    // =====================================================================
    // 3. PALABRAS ESDRÚJULAS (ESCRIBIR + CLASIFICAR + JUEGOS)
    // =====================================================================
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
      e: '"Lampara" (lámpara) es esdrújula y lleva tilde siempre.'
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
      e: '"Jovenes" (jóvenes) es esdrújula y lleva tilde en la antepenúltima sílaba.'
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
      type: 'fill',
      prompt: 'brujula',
      placeholderWord: 'Escribe la palabra con tilde',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "brujula" con su tilde e indica qué tipo de palabra es:',
      acceptWords: ['brujula', 'brújula'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'brújula — esdrújula',
      bad: ['brujula — aguda', 'brújula — llana', 'brujula — esdrújula'],
      e: '"Brujula" (brújula) es palabra esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: '¿Cuándo llevan tilde las palabras esdrújulas?',
      ok: 'Siempre, sobre la vocal de la antepenultima silaba',
      bad: ['Solo cuando terminan en vocal, -n o -s', 'Solo cuando terminan en consonante distinta de -n o -s', 'Unicamente en nombres comunes'],
      e: 'Todas las palabras esdrújulas llevan tilde sin excepción en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Juego de reglas: ¿Por qué "música" siempre lleva tilde?',
      ok: 'Porque es esdrújula y todas las palabras esdrújulas llevan tilde',
      bad: ['Porque termina en vocal como las agudas', 'Porque termina en -a como las llanas sin tilde', 'Solo cuando va en plural'],
      e: '"Música" es palabra esdrújula y todas las esdrújulas llevan tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Completa la oración del examen: "El ___ aterrizó en la pista."',
      ok: 'helicóptero',
      bad: ['fútbol', 'almacén', 'lápiz'],
      e: '"Helicóptero" es palabra esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Juego caza-esdrújulas: ¿Cuál de estas palabras es ESDRÚJULA?',
      ok: 'semáforo',
      bad: ['camión', 'fútbol', 'reloj'],
      e: 'Se-MÁ-fo-ro tiene la sílaba tónica en la antepenúltima sílaba: es esdrújula y lleva tilde.'
    },

    // =====================================================================
    // 4. DIPTONGOS, HIATOS Y ORTOGRAFÍA (JUEGOS + RELLENAR)
    // =====================================================================
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: '¿Por qué lleva tilde la palabra "pais" (país)?',
      ok: 'Porque hay un hiato formado por vocal abierta + vocal cerrada tonica',
      bad: ['Porque es aguda acabada en -s', 'Porque es esdrujula', 'Porque tiene un diptongo'],
      e: 'Pa-ís separa las dos vocales en sílabas distintas (hiato) y la í tónica lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Cuál de estas palabras tiene un DIPTONGO?',
      ok: 'cuidado',
      bad: ['país', 'baúl', 'poeta'],
      e: 'Cui-da-do pronuncia "ui" en la misma sílaba (diptongo).'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Qué ocurre en la palabra "baúl"?',
      ok: 'Hay un hiato (ba-úl) y lleva tilde en la vocal cerrada tónica',
      bad: ['Hay un diptongo y no lleva tilde', 'Es esdrújula', 'Se pronuncia en una sola sílaba'],
      e: 'En "baúl" las vocales se separan en dos sílabas (ba-úl): es un hiato con tilde en la ú.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'equipaje',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Juego de ortografía: Escribe correctamente la palabra terminada en -aje que significa maletas o bultos:',
      acceptWords: ['equipaje'],
      acceptTypes: [],
      ok: 'equipaje',
      bad: ['equipage', 'ekipaje', 'equipagje'],
      e: 'Las palabras acabadas en -aje y -eje se escriben con j: equipaje.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'escribir',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Juego de ortografía: Escribe el verbo acabado en -bir que significa redactar en papel o pantalla:',
      acceptWords: ['escribir'],
      acceptTypes: [],
      ok: 'escribir',
      bad: ['escrivir', 'eskribir', 'escribír'],
      e: 'Los verbos acabados en -bir se escriben con b (salvo hervir, servir y vivir).'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Qué palabra está escrita correctamente?',
      ok: 'equipaje',
      bad: ['equipage', 'ekipaje', 'equipagje'],
      e: 'Las palabras acabadas en -aje y -eje se escriben con j.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: 'Juego de puntuación: ¿Qué signo se escribe tras el saludo de una carta ("Querida Ana___")?',
      ok: 'Dos puntos (:)',
      bad: ['Punto y coma (;)', 'Signo de exclamación único', 'Comillas'],
      e: 'Tras el saludo de una carta se escriben dos puntos (:) y se empieza en la línea siguiente.'
    },

    // =====================================================================
    // 5. DEMOSTRATIVOS (ANÁLISIS + JUEGOS DE COMPLETAR Y DISTANCIAS)
    // =====================================================================
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "este libro":',
      ok: 'Determinante demostrativo, masculino, singular, cercania',
      bad: ['Determinante demostrativo, femenino, plural, lejania', 'Determinante demostrativo, masculino, singular, distancia media', 'Determinante posesivo, masculino, singular'],
      e: '"Este" acompaña a "libro" (masculino, singular) e indica cercanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "aquellas montañas":',
      ok: 'Determinante demostrativo, femenino, plural, lejania',
      bad: ['Determinante demostrativo, masculino, plural, cercania', 'Determinante demostrativo, femenino, singular, distancia media', 'Determinante demostrativo, femenino, plural, cercania'],
      e: '"Aquellas" concuerda con "montañas" (femenino, plural) e indica lejanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "ese balon":',
      ok: 'Determinante demostrativo, masculino, singular, distancia media',
      bad: ['Determinante demostrativo, masculino, singular, cercania', 'Determinante demostrativo, femenino, singular, lejania', 'Determinante demostrativo, masculino, plural, distancia media'],
      e: '"Ese" acompaña a "balón" (masculino, singular) e indica distancia media.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en el examen "estas zapatillas":',
      ok: 'Determinante demostrativo, femenino, plural, cercania',
      bad: ['Determinante demostrativo, femenino, plural, lejania', 'Determinante demostrativo, masculino, plural, cercania', 'Determinante demostrativo, femenino, singular, distancia media'],
      e: '"Estas" concuerda con "zapatillas" (femenino, plural) e indica cercanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "___ libro que tengo aquí en la mano es nuevo."',
      ok: 'Este (masculino, singular, cercanía)',
      bad: ['Aquellas (femenino, plural, lejanía)', 'Ese (masculino, singular, distancia media)', 'Estas (femenino, plural, cercanía)'],
      e: '"Este" indica cercanía y concuerda en masculino singular con "libro".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "Mira ___ montañas tan lejanas al fondo."',
      ok: 'aquellas (femenino, plural, lejanía)',
      bad: ['este (masculino, singular, cercanía)', 'ese (masculino, singular, distancia media)', 'estas (femenino, plural, cercanía)'],
      e: '"Aquellas" indica lejanía y concuerda en femenino plural con "montañas".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "Pásame ___ balón que está cerca de ti."',
      ok: 'ese (masculino, singular, distancia media)',
      bad: ['aquellas (femenino, plural, lejanía)', 'estas (femenino, plural, cercanía)', 'aquel (masculino, singular, lejanía)'],
      e: '"Ese" indica distancia media y concuerda en masculino singular con "balón".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "___ zapatillas que llevo puestas son muy cómodas."',
      ok: 'Estas (femenino, plural, cercanía)',
      bad: ['Aquel (masculino, singular, lejanía)', 'Ese (masculino, singular, distancia media)', 'Este (masculino, singular, cercanía)'],
      e: '"Estas" indica cercanía y concuerda en femenino plural con "zapatillas".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de distancias: ¿Qué demostrativo indica LEJANÍA en masculino singular?',
      ok: 'aquel',
      bad: ['este', 'ese', 'aquellas'],
      e: '"Aquel" es demostrativo de lejanía, masculino y singular.'
    },

    // =====================================================================
    // 6. POSESIVOS (HUECOS + RELLENAR + CAZAR POSESIVO VS PRONOMBRE)
    // =====================================================================
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'sus',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco del examen: "Ayer vimos a Carlos y a Jimena con ___ (de ellos/ellas) mochilas."',
      acceptWords: ['sus'],
      acceptTypes: [],
      ok: 'sus',
      bad: ['nuestra', 'tu', 'mis'],
      e: 'Para varios poseedores de tercera persona (ellos/ellas) delante de "mochilas" corresponde "sus".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'tu',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco del examen: "¿Has traído ___ (de ti) estuche de colores?"',
      acceptWords: ['tu'],
      acceptTypes: [],
      ok: 'tu',
      bad: ['su', 'nuestra', 'vuestros'],
      e: 'Para un poseedor de segunda persona (tú) delante de "estuche" corresponde "tu".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'nuestra',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco del examen: "En ___ (de nosotros) casa tenemos un perro muy juguetón."',
      acceptWords: ['nuestra'],
      acceptTypes: [],
      ok: 'nuestra',
      bad: ['tu', 'sus', 'vuestro'],
      e: 'Para varios poseedores (nosotros) delante de "casa" (femenino singular) corresponde "nuestra".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'su',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco del examen: "Marta perdió ___ (de ella) chaqueta azul en el patio."',
      acceptWords: ['su'],
      acceptTypes: [],
      ok: 'su',
      bad: ['tu', 'nuestra', 'mis'],
      e: 'Para un poseedor de tercera persona (ella) delante de "chaqueta" corresponde "su".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'Juego de cazar el posesivo: ¿En cuál de estas oraciones "tu" es un DETERMINANTE POSESIVO?',
      ok: 'Tu hermano juega en el equipo.',
      bad: ['Tú juegas en el equipo.', 'Tú corres muy rápido.', '¿Vienes tú mañana?'],
      e: 'En "Tu hermano", "tu" acompaña al sustantivo "hermano"; en "Tú juegas", es pronombre personal.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'Juego de cazar el posesivo: ¿En cuál de estas oraciones "mi" es un DETERMINANTE POSESIVO?',
      ok: 'Me gusta mi bicicleta nueva.',
      bad: ['A mí me gusta la bicicleta nueva.', 'Ese regalo es para mí.', '¿Lo traes para mí?'],
      e: 'En "mi bicicleta", "mi" es determinante posesivo delante de "bicicleta"; en "A mí", es pronombre personal.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: '¿Qué oración cumple la condición del examen (determinante posesivo plural + palabra aguda con tilde)?',
      ok: 'Nuestros amigos llegaron en camion puntual.',
      bad: ['Mi hermano juega en el parque.', 'Aquel arbol tiene hojas verdes.', 'Estas zapatillas son azules.'],
      e: '"Nuestros" es determinante posesivo plural y "camión" es palabra aguda con tilde.'
    },

    // =====================================================================
    // 7. VERBOS, SINTAXIS Y VOCABULARIO (JUEGOS + RELLENAR SUJETO)
    // =====================================================================
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      type: 'fill',
      prompt: 'Mis abuelos',
      placeholderWord: 'Escribe el sujeto',
      placeholderType: '',
      q: 'Juego de sintaxis: Escribe el SUJETO de la oración "Mis abuelos viven en Alicante":',
      acceptWords: ['mis abuelos', 'abuelos'],
      acceptTypes: [],
      ok: 'Mis abuelos',
      bad: ['viven en Alicante', 'Alicante', 'viven'],
      e: '¿Quiénes viven en Alicante? Mis abuelos (sujeto).'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'En "Mis abuelos viven en Alicante", ¿cuál es el SUJETO de la oración?',
      ok: 'Mis abuelos',
      bad: ['viven en Alicante', 'en Alicante', 'viven'],
      e: '¿Quiénes viven en Alicante? Mis abuelos (sujeto).'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'Juego de clases de palabras: ¿Cuál de estas palabras es un ADVERBIO de lugar?',
      ok: 'aquí',
      bad: ['perro', 'saltar', 'bonita'],
      e: '"Aquí" indica lugar y es un adverbio invariable.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué recurso literario aparece en: "Los arboles bailaban alegres con la brisa"?',
      ok: 'Personificacion',
      bad: ['Comparacion', 'Adivinanza', 'Refran'],
      e: 'Atribuye una acción humana (bailar alegres) a los árboles.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: 'Juego de recursos literarios: ¿Qué recurso aparece en "Sus ojos brillaban como estrellas"?',
      ok: 'Comparacion (símil)',
      bad: ['Personificacion', 'Trabalenguas', 'Acróstico'],
      e: 'Compara los ojos con estrellas utilizando el nexo "como".'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Cómo se separa en sílabas la palabra "teatro"?',
      ok: 'te-a-tro (hiato)',
      bad: ['tea-tro (diptongo)', 'teat-ro (diptongo)', 'te-at-ro (esdrújula)'],
      e: 'La "e" y la "a" son dos vocales abiertas y se separan en sílabas distintas: te-a-tro (hiato).'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Cuál de estas palabras contiene un DIPTONGO?',
      ok: 'puerta',
      bad: ['poeta', 'aéreo', 'baúl'],
      e: 'Puer-ta une "ue" en una misma sílaba formando un diptongo.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en "aquel regalo":',
      ok: 'Determinante demostrativo, masculino, singular, lejanía',
      bad: ['Determinante demostrativo, femenino, singular, cercanía', 'Determinante demostrativo, masculino, plural, distancia media', 'Determinante posesivo, masculino, singular'],
      e: '"Aquel" acompaña a "regalo" (masculino, singular) e indica lejanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: '¿Cuál es el determinante posesivo femenino plural de varios poseedores (nosotros)?',
      ok: 'nuestras',
      bad: ['nuestros', 'vuestro', 'sus'],
      e: '"Nuestras" concuerda en género femenino y número plural (ej.: nuestras amigas).'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'En la oración "Los alumnos leen un cuento", ¿cuál es el NÚCLEO del predicado?',
      ok: 'leen',
      bad: ['Los alumnos', 'un cuento', 'cuento'],
      e: 'El núcleo del predicado es siempre el verbo de la oración: "leen".'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: 'Juego de vocabulario: ¿Qué par de palabras son HOMÓFONAS?',
      ok: 'tubo / tuvo',
      bad: ['rápido / veloz', 'alto / bajo', 'sol / luna'],
      e: '"Tubo" y "tuvo" suenan igual al pronunciarse, pero se escriben distinto y tienen distinto significado.'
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
