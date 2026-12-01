/* =========================================================================
   ASIGNATURA: LENGUA CASTELLANA · 4º PRIMARIA (asignaturas/lengua.js)
   - Acentuación (agudas, llanas, esdrújulas), diptongos e hiatos, ortografía
     (b/v, g/j, h, ll/y, puntuación), categorías gramaticales (demostrativos,
     posesivos, pronombres, adverbios, preposiciones), verbo (presente,
     pasado, futuro), sujeto y predicado, polisemia, homófonas,
     prefijos/sufijos y recursos literarios.
   - Incluye bloques visuales con orientación/esquemas para repaso por temas y
     ejercicios inspirados en las 5 páginas de 4º Primaria sin perder el
     contenido original existente.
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
        { es: 'Agudas · Regla con tilde', va: 'Llevan tilde si acaban en vocal, -n o -s (regaló, celebración, yoyó, corazón, bambú, desván, almacén, menú, pantalón, cinturón, botón, calcetín, melocotón, esquí, balón, bastón)' },
        { es: 'Agudas · Regla sin tilde', va: 'No llevan tilde si terminan en otra consonante (amistad, color, andador, cortes, pared)' },
        { es: 'Llanas · Regla con tilde', va: 'Llevan tilde si terminan en consonante distinta de -n o -s (azúcar, árbol, débil, néctar, portátil, tórax, alcázar, cárcel, versátil, fútbol, álbum, cráter, cómic)' },
        { es: 'Llanas · Regla sin tilde', va: 'No llevan tilde si terminan en vocal, -n o -s (amarillo, servilleta, elegante, jueves, tomate, col, queso, uvas, examen, margen, joven, resumen)' },
        { es: 'Apellidos llanos con tilde', va: 'Llevan tilde por acabar en -z: Ramírez, López, Fernández, Martínez' },
        { es: 'Singular de llanas en plural', va: 'Al pasar del plural al singular se comprueba la terminación: lápices → lápiz (con tilde), mástiles → mástil (con tilde), márgenes → margen (sin tilde), jóvenes → joven (sin tilde), automóviles → automóvil (con tilde), resúmenes → resumen (sin tilde), cócteles → cóctel (con tilde), mármoles → mármol (con tilde), cárceles → cárcel (con tilde), fósiles → fósil (con tilde)' },
        { es: 'Esdrújulas · Regla general', va: 'Llevan tilde SIEMPRE en la antepenúltima sílaba (exótico, brújula, helicóptero, teléfono, lámpara, semáforo, fantásticos, magníficos, libélula, público, sábado)' },
        { es: 'Nombres propios esdrújulos', va: 'Llevan tilde SIEMPRE: Álvaro, Mónica, Ángeles, Íñigo, Bárbara, Mérida, Atlántida, Belén (aguda con tilde)' },
        { es: 'Vocales abiertas vs cerradas', va: 'Abiertas: a, e, o  ·  Cerradas: i, u' },
        { es: 'Diptongo (dos vocales juntas)', va: 'Se pronuncian en la misma sílaba (cie-lo, cui-da-do, ciu-dad, puer-ta, pei-ne, hue-vo)' },
        { es: 'Hiato (dos vocales separadas)', va: 'Se separan en sílabas distintas (a-é-re-o, rí-o, pa-ís, po-e-ta, te-a-tro, a-le-grí-a)' },
        { es: 'Hiato con vocal cerrada tónica', va: 'Siempre lleva tilde (Ma-rí-a, ba-úl, grú-a, pa-ís)' }
      ]
    },
    ortografia: {
      label: '✍️ Ortografía 4º',
      title: '✍️ Uso de B/V, G/J, H, LL/Y y signos de puntuación',
      guide: {
        type: 'orthography-compass',
        caption: 'Esquema de ortografía: terminaciones clave, puntuación y pares que suenan igual',
        svg: '<svg viewBox="0 0 360 66" width="100%" height="66" role="img" aria-label="Esquema visual de ortografía"><rect x="8" y="8" width="168" height="50" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/><text x="92" y="27" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">B / V / G / J / H</text><text x="92" y="45" text-anchor="middle" font-size="10" fill="#475569">-bir (B) · -avo/-ivo (V) · -aje (J)</text><rect x="184" y="8" width="168" height="50" rx="10" fill="#fdf4ff" stroke="#c084fc" stroke-width="1.5"/><text x="268" y="27" text-anchor="middle" font-size="11" font-weight="bold" fill="#6b21a8">PUNTUACIÓN Y HOMÓFONAS</text><text x="268" y="45" text-anchor="middle" font-size="10" fill="#7e22ce">Saludo carta → : · tubo / tuvo</text></svg>'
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
        { es: 'Concordancia y análisis de demostrativos', va: 'Concuerdan en género y número con el sustantivo y son determinantes delante de él (ejemplos: estos guantes → masc., plural, cercanía; esas camisetas → fem., plural, dist. media; aquellas cigüeñas → fem., plural, lejanía; esta bicicleta → fem., singular, cercanía; aquel regalo → masc., singular, lejanía; ese monopatín → masc., singular, dist. media)' },
        { es: 'Posesivos · Singular', va: 'Masculino: mi, tu, su, nuestro, vuestro, mío, tuyo, suyo · Femenino: mi, tu, su, nuestra, vuestra, mía, tuya, suya' },
        { es: 'Posesivos · Plural', va: 'Masculino: mis, tus, sus, nuestros, vuestros, míos, tuyos, suyos · Femenino: mis, tus, sus, nuestras, vuestras, mías, tuyas, suyas' },
        { es: 'Posesivos con sustantivos (ficha)', va: 'Expresan a qué persona o personas pertenece un ser u objeto (ejemplos: nuestro colegio, mi maleta, tu idea, nuestro viaje, amiga tuya, vecina nuestra, vuestras bicicletas, mi jardín, sus ojos, su pelo, mi clase, nuestra próxima salida, sus obras, nuestros artistas)' },
        { es: 'Posesivo vs. Pronombre personal', va: 'El posesivo expresa pertenencia/acompaña al sustantivo (Tu perro es muy cariñoso; Han llamado a mi puerta); el pronombre personal sustituye al nombre (Tú tienes un perro cariñoso; Me han llamado a mí)' },
        { es: 'Pronombres personales', va: 'Yo, tú, él/ella, nosotros/as, vosotros/as, ellos/as' },
        { es: 'Adverbios (palabras invariables)', va: 'Lugar (aquí), tiempo (ayer), modo (bien), cantidad (mucho)' },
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
        { es: 'Sufijos (van detrás)', va: '-ero, -ista, -ería, -ito (panadero, artista, librería)' },
        { es: 'Comparación o símil', va: 'Relaciona dos cosas usando "como" (Sus ojos brillan como estrellas)' },
        { es: 'Personificación', va: 'Da cualidades humanas a animales u objetos (El viento cantaba)' }
      ]
    }
  },

  generateQuestion: function () {
    const { randInt, pick, shuffle } = window.APP_UTILS;
    const cat = randInt(1, 5);

    if (cat === 1) {
      const items = [
        { q: '¿Por qué lleva tilde la palabra "césped"?', ok: 'Porque es llana y no acaba en vocal, -n ni -s', bad: ['Porque es aguda acabada en d', 'Porque es esdrújula', 'Porque tiene un hiato'], e: 'Cés-ped es llana y termina en consonante distinta de -n o -s.' },
        { q: '¿Por qué lleva tilde la palabra "país"?', ok: 'Porque hay un hiato formado por vocal abierta + cerrada tónica', bad: ['Porque es aguda acabada en -s', 'Porque es esdrújula', 'Porque tiene un diptongo'], e: 'Pa-ís separa las dos vocales en sílabas distintas (hiato) y la í tónica lleva tilde.' },
        { q: '¿Cuál de estas palabras contiene un DIPTONGO (dos vocales en la misma sílaba)?', ok: 'ciudad', bad: ['poeta', 'teatro', 'alegría'], e: 'Ciu-dad une dos vocales cerradas (i + u) en una sola sílaba.' },
        { q: '¿Cuál de estas palabras contiene un HIATO (vocales en sílabas separadas)?', ok: 'baúl', bad: ['puerta', 'peine', 'huevo'], e: 'Ba-úl tiene vocal abierta (a) y vocal cerrada tónica (ú), por lo que se separan.' },
        { q: '¿Cuál de estas palabras es AGUDA y debe llevar tilde?', ok: 'corazón', bad: ['examen', 'volumen', 'reloj'], e: 'Co-ra-zón es aguda y acaba en -n, así que lleva tilde.' },
        { q: '¿Cuál de estas palabras es AGUDA y NO lleva tilde?', ok: 'amistad', bad: ['bambú', 'menú', 'desván'], e: 'A-mis-tad es aguda y termina en -d (no en vocal, -n ni -s), por eso no lleva tilde.' },
        { q: '¿Cuál de estas palabras es LLANA sin tilde?', ok: 'examen', bad: ['árbol', 'azúcar', 'fácil'], e: 'E-xa-men es llana y acaba en -n, por lo tanto NO lleva tilde.' },
        { q: '¿Cuál de estas palabras LLANAS debe llevar tilde?', ok: 'néctar', bad: ['amarillo', 'servilleta', 'jueves'], e: 'Néc-tar es llana y acaba en -r (distinta de -n o -s), así que lleva tilde.' },
        { q: '¿Qué apellido llano está bien escrito con tilde?', ok: 'Fernández', bad: ['Fernandez', 'Fernandéz', 'Férnandez'], e: 'Fer-nán-dez es palabra llana acabada en -z (distinta de -n o -s), por lo que lleva tilde.' },
        { q: '¿Cuál es el SINGULAR de la palabra llana "lápices"?', ok: 'lápiz', bad: ['lapiz', 'lápice', 'lápices'], e: 'El singular de "lápices" es "lápiz", palabra llana acabada en -z que lleva tilde.' },
        { q: '¿Cuál de estas palabras es ESDRÚJULA (y lleva tilde siempre)?', ok: 'helicóptero', bad: ['camioneta', 'ordenador', 'pantalón'], e: 'He-li-cóp-te-ro tiene la sílaba tónica en la antepenúltima posición: es esdrújula.' },
        { q: '¿Qué nombre propio está bien escrito con tilde por ser esdrújulo?', ok: 'Mónica', bad: ['Monica', 'Moníca', 'Móníca'], e: 'Mó-ni-ca es esdrújula y todos los nombres esdrújulos llevan tilde.' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Acentuación · Agudas, Llanas, Esdrújulas e Hiatos',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else if (cat === 2) {
      const items = [
        { q: '¿Qué palabra está escrita correctamente?', ok: 'equipaje', bad: ['equipage', 'ekipaje', 'equipagje'], e: 'Las palabras acabadas en -aje y -eje se escriben con j: equipaje, viaje, garaje.' },
        { q: '¿Cuál de estos verbos es una EXCEPCIÓN a la regla de los acabados en -bir?', ok: 'hervir', bad: ['escribir', 'recibir', 'subir'], e: 'Todos los verbos acabados en -bir se escriben con b excepto hervir, servir y vivir.' },
        { q: '¿Qué adjetivo está escrito correctamente?', ok: 'deportivo', bad: ['deportibo', 'deportibbo', 'deportiuo'], e: 'Los adjetivos acabados en -avo, -ave, -evo, -ivo se escriben con v.' },
        { q: 'Elige la opción correcta: "Ayer mi hermano ___ que ir al dentista."', ok: 'tuvo', bad: ['tubo', 'tuvoo', 'tubbo'], e: '"Tuvo" (con v) es del verbo tener; "tubo" (con b) es una pieza cilíndrica hueca.' },
        { q: '¿Qué verbo se escribe con G?', ok: 'proteger', bad: ['tejer', 'crujir', 'empujar'], e: 'Los verbos acabados en -ger y -gir se escriben con g (proteger, dirigir), salvo tejer y crujir.' },
        { q: '¿Qué signo de puntuación se escribe justo después del saludo en una carta (ej. "Querida abuela___")?', ok: 'Dos puntos (:)', bad: ['Punto y coma (;)', 'Signo de cierre (?)', 'Comillas ("")'], e: 'Tras el encabezado o saludo de una carta se escriben dos puntos (:).' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Ortografía · 4º Primaria',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else if (cat === 3) {
      const items = [
        { q: 'En la oración "Aquellos perros ladran mucho", ¿qué clase de palabra es "Aquellos"?', ok: 'Determinante demostrativo', bad: ['Determinante posesivo', 'Adverbio', 'Preposición'], e: '"Aquellos" indica lejanía respecto al sustantivo: es un determinante demostrativo.' },
        { q: 'En el sintagma "esta bicicleta", ¿qué expresa el demostrativo "esta"?', ok: 'Cercanía, femenino, singular', bad: ['Lejanía, femenino, singular', 'Distancia media, masculino, plural', 'Cercanía, masculino, singular'], e: '"Esta" acompaña a "bicicleta" (femenino singular) e indica cercanía.' },
        { q: 'En el sintagma "esas camisetas", ¿qué expresa el demostrativo "esas"?', ok: 'Distancia media, femenino, plural', bad: ['Cercanía, femenino, plural', 'Lejanía, masculino, plural', 'Distancia media, masculino, singular'], e: '"Esas" acompaña a "camisetas" (femenino plural) e indica distancia media.' },
        { q: '¿Qué demostrativo corresponde a distancia media, masculino y plural?', ok: 'esos', bad: ['aquellos', 'estos', 'esas'], e: 'Cercanía: estos · Distancia media: esos · Lejanía: aquellos.' },
        { q: 'En "Dejad vuestras bicicletas en mi jardín", ¿cuáles son los posesivos?', ok: 'vuestras y mi', bad: ['dejad y jardín', 'bicicletas y en', 'vuestras y jardín'], e: '"Vuestras" y "mi" expresan pertenencia y acompañan a los sustantivos "bicicletas" y "jardín".' },
        { q: '¿En qué oración aparece un POSESIVO y no un pronombre personal?', ok: 'Tu perro es muy cariñoso.', bad: ['Tú tienes un perro cariñoso.', 'Me han llamado a mí.', 'Él salió temprano.'], e: 'En "Tu perro", "tu" es un determinante posesivo; en "Tú tienes", "tú" es un pronombre personal.' },
        { q: 'En "Nosotros llegaremos mañana", ¿qué clase de palabra es "Nosotros"?', ok: 'Pronombre personal', bad: ['Sustantivo común', 'Adjetivo', 'Preposición'], e: '"Nosotros" sustituye al nombre de las personas que hablan: es un pronombre personal.' },
        { q: '¿En qué tiempo verbal está la forma "estudiábamos"?', ok: 'Pasado (pretérito imperfecto)', bad: ['Presente', 'Futuro', 'Infinitivo'], e: '"Estudiábamos" expresa una acción ocurrida en el pasado.' },
        { q: '¿Cuál de estas palabras es un ADVERBIO de tiempo?', ok: 'ayer', bad: ['rápido', 'mesa', 'desde'], e: '"Ayer" indica cuándo ocurre la acción y es invariable: adverbio de tiempo.' },
        { q: '¿Cuál de estas palabras es una PREPOSICIÓN?', ok: 'hacia', bad: ['allí', 'alegre', 'cantar'], e: '"Hacia" es una preposición (a, ante, bajo, con, de, desde, en, hacia, para, por...).' },
        { q: 'En "Mis abuelos viven en Alicante", ¿cuál es el SUJETO de la oración?', ok: 'Mis abuelos', bad: ['viven en Alicante', 'en Alicante', 'viven'], e: '¿Quiénes viven en Alicante? Mis abuelos (sujeto).' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Gramática, Demostrativos, Posesivos y Sintaxis',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else if (cat === 4) {
      const items = [
        { q: '¿Qué prefijo debemos añadir a "hacer" para indicar que se vuelve a hacer?', ok: 're- (rehacer)', bad: ['des- (deshacer)', 'in- (inhacer)', 'sub- (subhacer)'], e: 'El prefijo re- indica repetición: rehacer = volver a hacer.' },
        { q: '¿Cuál es la palabra PRIMITIVA de la familia: "panadero, panadería, empanada, panecillo"?', ok: 'pan', bad: ['panadero', 'panadería', 'empanada'], e: 'Todas derivan de la palabra primitiva "pan".' },
        { q: '¿Qué significa que "ola" y "hola" son palabras homófonas?', ok: 'Que se pronuncian igual pero se escriben distinto y tienen distinto significado', bad: ['Que significan exactamente lo mismo', 'Que son antónimos', 'Que son palabras esdrújulas'], e: 'Homófonas = igual sonido (homo- igual, -fono sonido), distinta escritura y significado.' },
        { q: '¿Qué recurso literario aparece en: "Sus dientes eran como perlas blancas"?', ok: 'Comparación (o símil)', bad: ['Personificación', 'Onomatopeya', 'Trabalenguas'], e: 'Compara los dientes con perlas utilizando el nexo "como".' },
        { q: '¿Qué recurso literario aparece en: "Los árboles bailaban alegres con la brisa"?', ok: 'Personificación', bad: ['Comparación', 'Adivinanza', 'Refrán'], e: 'Atribuye una acción humana (bailar alegres) a los árboles.' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Vocabulario y Literatura',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else {
      const plurals = [
        { q: '¿Cuál es el femenino de "actor"?', ok: 'actriz', bad: ['actora', 'actrisa', 'actrizza'], e: 'El femenino irregular de actor es actriz.' },
        { q: '¿Cuál es el superlativo de "fuerte"?', ok: 'fortísimo / muy fuerte', bad: ['más fuerte que', 'menos fuerte', 'fuertito'], e: 'El grado superlativo expresa la cualidad en su grado máximo (fortísimo).' },
        { q: '¿Cuál de estas palabras es un sustantivo COLECTIVO (en singular nombra un conjunto)?', ok: 'rebaño', bad: ['ovejas', 'perro', 'árboles'], e: '"Rebaño" está en singular pero designa un conjunto de ovejas.' },
        { q: '¿Qué palabra está bien dividida en sílabas?', ok: 'mur-cié-la-go', bad: ['mur-ci-é-la-go', 'murc-ié-la-go', 'mur-cié-lag-o'], e: 'Cié forma un diptongo (vocal cerrada + abierta tónica), así que no se separa.' }
      ];
      const it = pick(plurals);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Morfología y Sílabas',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    }
  }
};
