// Contenido editorial fijo de las páginas principales de dondeaprender.
// Está separado de los datos de cursos y artículos (src/data) para que estos
// puedan sustituirse por una fuente real (por ejemplo, Supabase) sin tocar
// estos textos. Los enlaces usan la sintaxis [texto](/ruta) y se renderizan
// con el componente RichText (rutas internas con <Link>, externas con <a>).

export const LAST_UPDATED = { iso: '2026-12-27', label: '27 de diciembre de 2026' }

export const images = {
  inicio: { src: '/images/fotos/aprender-en-internet-a-cualquier-edad.webp', width: 1120, height: 840, alt: 'Un niño y una mujer mayor sonríen mientras miran juntos una tablet, con un cuaderno y lápices de colores sobre la mesa' },
  ia: { src: '/images/fotos/usar-inteligencia-artificial-en-el-portatil.webp', width: 1120, height: 840, alt: 'Una persona escribe a un asistente de inteligencia artificial en su computadora portátil' },
  programacion: { src: '/images/fotos/programadora-escribiendo-codigo.webp', width: 1120, height: 840, alt: 'Una mujer programa en un escritorio con dos monitores llenos de código' },
  emprendimiento: { src: '/images/fotos/emprender-preparando-pedidos.webp', width: 1120, height: 840, alt: 'Una mujer sonríe mientras revisa su teléfono y prepara cajas con pedidos' },
  cursos: { src: '/images/fotos/estudiar-un-curso-online-en-casa.webp', width: 1120, height: 840, alt: 'Un joven sonríe mientras estudia en casa con un cuaderno y una computadora portátil' },
  categorias: { src: '/images/fotos/aprender-en-grupo-con-portatiles.webp', width: 1120, height: 840, alt: 'Tres personas ríen mientras aprenden juntas con sus computadoras portátiles' },
  // Fotos de tarjetas (16:9).
  ingresoExtra: { src: '/images/fotos/taller-de-ceramica.webp', width: 800, height: 450, alt: 'Una mujer da forma a una pieza de cerámica en un taller' },
  servicio: { src: '/images/fotos/peluquera-con-clienta.webp', width: 800, height: 450, alt: 'Una peluquera prepara a su clienta y ambas sonríen' },
  negocio: { src: '/images/fotos/duenos-de-cafeteria.webp', width: 800, height: 450, alt: 'Un hombre y una mujer con delantal sonríen detrás del mostrador de una cafetería' },
  iaTrabajo: { src: '/images/fotos/companeros-con-portatil-en-la-oficina.webp', width: 800, height: 450, alt: 'Dos compañeros conversan en una oficina con una computadora portátil' },
  iaAplicaciones: { src: '/images/fotos/desarrolladora-con-dos-pantallas.webp', width: 800, height: 450, alt: 'Una desarrolladora trabaja con código en dos pantallas' },
  iaDatos: { src: '/images/fotos/analizar-graficos-en-una-tableta.webp', width: 800, height: 450, alt: 'Una persona analiza gráficos en una tableta' },
  necesidad: { src: '/images/fotos/pensar-que-aprender.webp', width: 800, height: 450, alt: 'Una mujer piensa frente a su cuaderno y su computadora portátil' },
  gratis: { src: '/images/fotos/aprender-gratis-con-videos.webp', width: 800, height: 450, alt: 'Un joven con auriculares mira la pantalla de su computadora portátil' },
  comparar: { src: '/images/fotos/comparar-cursos-entre-dos.webp', width: 800, height: 450, alt: 'Dos mujeres miran juntas la pantalla de una computadora portátil' },
  sobreNosotros: { src: '/images/ilustraciones/proyecto-independiente-dondeaprender.svg', width: 560, height: 420, alt: 'Ilustración de una brújula sobre un mapa con caminos que llevan a distintos temas' },
}

export const ogImages = {
  default: '/images/og/dondeaprender-og.png',
  categorias: '/images/og/categorias-ia-y-programacion-og.png',
  'inteligencia-artificial': '/images/og/aprender-inteligencia-artificial-og.png',
  programacion: '/images/og/aprender-programacion-og.png',
  emprendimiento: '/images/og/aprender-a-emprender-og.png',
  cursos: '/images/og/cursos-ia-programacion-og.png',
  'sobre-nosotros': '/images/og/sobre-dondeaprender-og.png',
}

// ─────────────────────────────── INICIO ───────────────────────────────
export const home = {
  meta: {
    title: 'Dónde aprender gratis o con cursos online | dondeaprender',
    description: '¿Dónde aprender lo que te interesa? Sitios gratuitos según tu objetivo: estudios, trabajo, idiomas, IA o emprender, con opciones del Perú y guías para empezar.',
  },
  hero: {
    eyebrow: 'Guía independiente en español',
    title: 'Dónde aprender en internet lo que te interesa',
    text: 'Un oficio creativo, una habilidad para tu trabajo o un tema que te da curiosidad: te contamos qué necesitas saber, cómo empezar y en qué lugares de internet puedes aprenderlo.',
    primary: { label: 'Leer las guías', to: '/blog' },
    secondary: { label: 'Cómo elegir un curso', to: '/cursos' },
  },
  places: {
    title: 'Dónde aprender según lo que buscas',
    text: 'Sitios para empezar hoy. Todos se pueden usar gratis, salvo los talleres presenciales, que tienen su propio precio.',
    caption: 'Dónde aprender según tu objetivo',
    headers: ['Quieres…', 'Dónde aprender', 'Qué encontrarás'],
    rows: [
      ['Reforzar materias del colegio', '[Khan Academy](https://es.khanacademy.org/)', 'Lecciones y ejercicios de matemáticas, ciencias y otras materias, en español.'],
      ['Mejorar tu perfil laboral en el Perú', '[Capacíta-T](https://capacitacionlaboral.trabajo.gob.pe/)', 'Más de 200 cursos virtuales del Ministerio de Trabajo, con certificado gratuito si apruebas. Compara [siete sitios con certificado gratis](/blog/cursos-gratis-con-certificado-peru/).'],
      ['Aprender un oficio o emprender', '[Capacítate para el empleo](https://capacitateparaelempleo.org/)', 'Cursos en línea de la Fundación Carlos Slim. Compleméntalos con nuestra [guía para emprender](/categoria/emprendimiento).'],
      ['Empezar un idioma', '[Duolingo](https://es.duolingo.com/)', 'Lecciones cortas en forma de juego, útiles para crear el hábito.'],
      ['Entender la inteligencia artificial', '[Elements of AI](https://www.elementsofai.com/es)', 'Curso introductorio de la Universidad de Helsinki, sin programar. Mira también nuestra [guía de IA](/categoria/inteligencia-artificial).'],
      ['Crear páginas web', '[MDN](https://developer.mozilla.org/es/docs/Learn_web_development)', 'Ruta de HTML, CSS y JavaScript, con parte del contenido en español. Antes, lee nuestra [guía de programación](/categoria/programacion).'],
      ['Tomar clases de arte en Lima', '[MALI Educación](https://educacion.mali.pe/)', 'Talleres del Museo de Arte de Lima. Revisa sede, horario y precio en su web.'],
    ],
    note: 'Enlaces consultados el 27 de diciembre de 2026. Ninguno es de afiliado.',
  },
  about: {
    title: '¿Qué es dondeaprender?',
    text: 'dondeaprender es una página informativa sobre los lugares de internet donde puedes aprender distintos temas. No vendemos cursos ni damos clases: resolvemos tus dudas con guías claras y te mostramos dónde seguir, desde recursos gratuitos hasta cursos online.',
    points: [
      { title: 'Primero, la respuesta', text: 'Cada guía resuelve la duda con la que llegas. Después te muestra dónde seguir aprendiendo, si quieres ir más lejos.' },
      { title: 'Criterios a la vista', text: 'Cuando recomendamos un curso, explicamos por qué: temario, nivel, opiniones, idioma y condiciones de la plataforma.' },
    ],
  },
  categories: {
    title: 'Elige un tema para empezar',
    description: 'Cada tema reúne sus guías, conceptos clave y recursos.',
  },
  steps: {
    title: 'Cómo usar dondeaprender',
    description: 'Un recorrido sencillo para pasar de la curiosidad a empezar a aprender.',
    items: [
      { title: 'Parte de una necesidad', image: images.necesidad, text: 'Emprender desde casa, mejorar en tu trabajo o aprender por gusto piden caminos distintos. Busca en [el blog](/blog) la guía que responde a la tuya.' },
      { title: 'Prueba con lo gratuito', image: images.gratis, text: 'Las guías explican lo básico y señalan recursos sin costo para dar los primeros pasos y saber si el tema es para ti.' },
      { title: 'Compara antes de inscribirte', image: images.comparar, text: 'Revisa [cómo elegir un curso](/cursos) y usa nuestros criterios para decidir si una opción gratuita o de pago encaja contigo.' },
    ],
  },
  courses: {
    title: 'Análisis de cursos',
    description: 'Fichas con la información práctica para comparar cursos: nivel, duración, temario y a quién se dirigen.',
    linkText: 'Ver todos los cursos',
    empty: { title: 'Estamos preparando los primeros análisis', text: 'Mientras tanto, puedes leer nuestra guía para elegir un curso online y comparar cualquier opción con los mismos criterios que usamos nosotros.', cta: { label: 'Cómo elegir un curso', to: '/cursos' } },
  },
  articles: {
    title: 'Del blog',
    description: 'Explicaciones, comparativas y guías prácticas para seguir aprendiendo.',
    linkText: 'Ir al blog',
    empty: { title: 'Pronto publicaremos los primeros artículos', text: 'Mientras tanto, puedes leer cómo elegir un curso online con criterios claros.', cta: { label: 'Cómo elegir un curso', to: '/cursos' } },
  },
  trust: {
    title: 'Un proyecto nuevo, independiente y transparente',
    text: 'dondeaprender acaba de empezar y lo gestiona una sola persona. No tenemos acuerdos con plataformas que condicionen lo que publicamos y explicamos abiertamente cómo se financia el sitio.',
    links: [{ label: 'Sobre dondeaprender', to: '/informacion/sobre-nosotros' }],
  },
  faq: {
    title: 'Preguntas frecuentes sobre dondeaprender',
    items: [
      { question: '¿Dónde puedo aprender gratis por internet?', answer: 'Depende de tu objetivo. Khan Academy sirve para materias escolares; Capacítate para el empleo, para oficios y negocios; Duolingo, para idiomas; Elements of AI, para inteligencia artificial, y MDN, para crear páginas web. Todos permiten empezar sin pagar.' },
      { question: '¿Dónde estudiar gratis con certificado en el Perú?', answer: 'En Capacíta-T, la plataforma virtual del Ministerio de Trabajo y Promoción del Empleo. Ofrece más de 200 cursos, y tanto la formación como el certificado son gratuitos. Debes crear una cuenta y aprobar el curso.' },
      { question: '¿dondeaprender vende cursos?', answer: 'No. dondeaprender no vende cursos ni imparte clases. Es una página informativa que responde dudas y señala en qué lugares de internet puedes aprender cada tema.' },
      { question: '¿Tiene algún costo usar dondeaprender?', answer: 'No. Todo el contenido del sitio es gratuito y no necesitas registrarte para leerlo.' },
      { question: '¿Necesito conocimientos previos para usar las guías?', answer: 'No. Las guías están pensadas para personas que empiezan desde cero y explican cada concepto clave antes de avanzar.' },
    ],
  },
}

// ───────────────────────────── CATEGORÍAS ─────────────────────────────
export const categoriesPage = {
  meta: {
    title: 'Temas para aprender en internet',
    description: 'Temas que puedes aprender en internet y qué tipo de lugar te conviene para cada objetivo: videos, cursos gratuitos, documentación oficial o cursos de pago.',
  },
  title: 'Temas para aprender en internet',
  intro: 'Casi cualquier tema se puede empezar a aprender en internet. Lo que cambia es el lugar que te conviene: depende de lo que quieras lograr, del tiempo que tengas y de cuánta guía necesites.',
  empty: { title: 'Estamos preparando los primeros temas', text: 'Mientras tanto, en el blog encontrarás guías e ideas para empezar a aprender algo nuevo.', cta: { label: 'Ir al blog', to: '/blog' } },
  compare: {
    title: '¿Dónde te conviene aprender?',
    text: 'Esta tabla resume un buen punto de partida para cada objetivo.',
    caption: 'Lugar recomendado para empezar según tu objetivo',
    headers: ['Si tu objetivo es…', 'Empieza por…', 'Por qué'],
    rows: [
      ['Saber si un tema te gusta', 'Videos y artículos gratuitos', 'Pruebas sin gastar ni comprometerte con un programa largo.'],
      ['Resolver una duda concreta', 'Guías y documentación oficial', 'Vas directo a la respuesta y la información suele estar al día.'],
      ['Aprender una habilidad con orden', 'Un curso con temario y ejercicios', 'Alguien ya decidió la secuencia y puedes practicar en cada paso.'],
      ['Obtener un certificado', 'Programas de instituciones o plataformas reconocidas', 'El valor del certificado depende de quién lo emite.'],
    ],
  },
  relation: {
    title: 'Cómo combinar recursos gratuitos y cursos',
    paragraphs: [
      'Lo gratuito y lo de pago no compiten. Los recursos gratuitos sirven para explorar y practicar lo básico; un curso tiene sentido cuando ya sabes qué quieres lograr y te falta orden, práctica guiada o alguien que resuelva tus dudas.',
      'Una buena forma de avanzar es hacer primero algo pequeño por tu cuenta. Si te gusta y te quedan preguntas concretas, sabrás mucho mejor qué pedirle a un curso.',
    ],
  },
  next: 'Cuando tengas claro el tema, consulta [cómo elegir un curso](/cursos) para comparar opciones con criterios objetivos.',
}

// ──────────────────────── CATEGORÍAS INDIVIDUALES ────────────────────────
export const categoryGuides = {
  'inteligencia-artificial': {
    name: 'Inteligencia artificial',
    summary: 'Qué es la IA, conceptos clave como el aprendizaje automático y la IA generativa, y una ruta para empezar desde cero.',
    image: images.ia,
    og: ogImages['inteligencia-artificial'],
    meta: {
      title: 'Aprender inteligencia artificial desde cero',
      description: 'Qué es la inteligencia artificial, conceptos clave (aprendizaje automático, IA generativa, LLM) y una ruta en cuatro etapas para aprender IA desde cero.',
    },
    title: 'Aprender inteligencia artificial desde cero',
    intro: 'Una guía para entender qué es la inteligencia artificial, qué conceptos conviene dominar primero y qué camino seguir según lo que quieras hacer con ella, aunque nunca hayas programado.',
    definition: {
      title: '¿Qué es la inteligencia artificial?',
      paragraphs: [
        'La inteligencia artificial (IA) es el campo que desarrolla sistemas informáticos capaces de realizar tareas que asociamos con la inteligencia humana, como reconocer imágenes, entender textos, hacer predicciones o generar contenido.',
        'Según la definición actualizada de la OCDE, un sistema de IA es un sistema basado en máquinas que, a partir de los datos que recibe, infiere cómo generar resultados —predicciones, contenido, recomendaciones o decisiones— para cumplir objetivos definidos por personas, con distintos grados de autonomía. ([Fuente: OECD.AI](https://oecd.ai/en/wonk/ai-system-definition-update))',
      ],
    },
    concepts: {
      title: 'Conceptos clave de la inteligencia artificial',
      items: [
        { term: 'Aprendizaje automático (machine learning)', text: 'Rama de la IA en la que los sistemas aprenden patrones a partir de datos, en lugar de seguir reglas escritas una por una. Es la base de la mayoría de aplicaciones actuales de IA.' },
        { term: 'Aprendizaje profundo (deep learning)', text: 'Tipo de aprendizaje automático que usa redes neuronales con muchas capas. Ha impulsado avances en reconocimiento de voz, visión por computadora y generación de texto.' },
        { term: 'IA generativa', text: 'Sistemas de IA que crean contenido nuevo —texto, imágenes, audio, video o código— a partir de instrucciones. Los asistentes conversacionales son su ejemplo más conocido.' },
        { term: 'Modelo de lenguaje grande (LLM)', text: 'Modelo de IA entrenado con enormes cantidades de texto para predecir y generar lenguaje. Es la tecnología detrás de los asistentes de chat.' },
        { term: 'Prompt', text: 'La instrucción o pregunta que escribes a una herramienta de IA generativa. Saber redactar buenos prompts mejora mucho los resultados.' },
        { term: 'Datos de entrenamiento', text: 'Ejemplos con los que se entrena un modelo. Su calidad y sus sesgos influyen directamente en lo que el modelo aprende.' },
      ],
    },
    path: {
      title: 'Por dónde empezar: una ruta en cuatro etapas',
      text: 'No hace falta recorrer todas las etapas. Avanza hasta donde lo necesite tu objetivo.',
      steps: [
        { title: 'Usa herramientas de IA con criterio', text: 'Aprende a trabajar con asistentes de IA generativa: redactar prompts claros, verificar las respuestas, reconocer errores y cuidar la información personal o confidencial.' },
        { title: 'Comprende los fundamentos', text: 'Entiende qué es un modelo, cómo aprende a partir de datos, qué son el sesgo y la alucinación, y qué puede y qué no puede hacer la IA hoy.' },
        { title: 'Aprende Python y manejo de datos', text: 'Si quieres crear tus propias soluciones, necesitarás programar. Python es el lenguaje más usado en IA; nuestra guía de [programación](/categoria/programacion) te ayuda a empezar.' },
        { title: 'Practica aprendizaje automático', text: 'Con bases de programación y algo de estadística, podrás entrenar modelos sencillos, evaluarlos y avanzar hacia proyectos más complejos.' },
      ],
    },
    goals: {
      title: 'Qué formación buscar según tu objetivo',
      items: [
        { title: 'Aplicar la IA en tu trabajo o estudios', image: images.iaTrabajo, text: 'Busca cursos prácticos de IA generativa y productividad, con ejercicios aplicados a tareas reales y una parte dedicada a la verificación y al uso responsable.' },
        { title: 'Crear aplicaciones que usen IA', image: images.iaAplicaciones, text: 'Necesitarás programación, uso de APIs de modelos de IA y nociones de cómo evaluar sus resultados. Prioriza cursos con proyectos completos.' },
        { title: 'Especializarte en ciencia de datos o machine learning', image: images.iaDatos, text: 'Elige formaciones con estadística, Python, librerías de análisis de datos y proyectos con conjuntos de datos reales. Es el camino más largo y exigente.' },
      ],
    },
    resources: {
      title: 'Recursos gratuitos de referencia',
      text: 'Recursos externos y gratuitos que consideramos buenos puntos de partida. No son enlaces de afiliado.',
      items: [
        { label: 'Elements of AI', href: 'https://www.elementsofai.com/es', text: 'Curso introductorio a la IA creado por la Universidad de Helsinki y MinnaLearn. Disponible en español.' },
        { label: 'Machine Learning Crash Course de Google', href: 'https://developers.google.com/machine-learning/crash-course', text: 'Introducción práctica al aprendizaje automático con ejercicios interactivos. Contenido principalmente en inglés.' },
        { label: 'Tutorial oficial de Python', href: 'https://docs.python.org/es/3/tutorial/', text: 'La documentación oficial del lenguaje más usado en IA, traducida al español.' },
      ],
    },
    coursesTitle: 'Cursos de inteligencia artificial',
    coursesText: 'Análisis de cursos de IA con su nivel, duración y a quién se dirigen.',
    articlesTitle: 'Artículos sobre inteligencia artificial',
    faq: [
      { question: '¿Necesito saber programar para aprender inteligencia artificial?', answer: 'No para empezar. Puedes aprender a usar herramientas de IA generativa y comprender los fundamentos sin programar. Para crear tus propios modelos o integrar IA en aplicaciones sí necesitarás programación, normalmente en Python.' },
      { question: '¿Hace falta saber matemáticas?', answer: 'Para usar herramientas de IA, no. Para trabajar en aprendizaje automático conviene repasar estadística, álgebra lineal y probabilidad a nivel básico; muchos cursos introducen estos temas a medida que se necesitan.' },
      { question: '¿La IA generativa es lo mismo que la inteligencia artificial?', answer: 'No. La IA generativa es una parte de la inteligencia artificial, centrada en crear contenido nuevo. La IA también incluye sistemas que clasifican, predicen o recomiendan sin generar contenido.' },
      { question: '¿Cuánto tiempo se tarda en aprender IA?', answer: 'Depende del objetivo. Aprender a usar herramientas de IA con soltura puede llevar pocas semanas de práctica; especializarse en aprendizaje automático es un proceso de meses o años que incluye programación y matemáticas.' },
    ],
  },
  programacion: {
    name: 'Programación',
    summary: 'Qué es programar, qué lenguaje aprender primero según tu objetivo y una ruta práctica para empezar desde cero.',
    image: images.programacion,
    og: ogImages.programacion,
    meta: {
      title: 'Aprender programación desde cero',
      description: 'Qué es programar, conceptos básicos, qué lenguaje aprender primero (Python, JavaScript o SQL) según tu objetivo y una ruta práctica para empezar desde cero.',
    },
    title: 'Aprender programación desde cero',
    intro: 'Una guía para entender qué significa programar, elegir tu primer lenguaje según lo que quieras construir y seguir una ruta práctica, paso a paso, sin conocimientos previos.',
    definition: {
      title: '¿Qué es programar?',
      paragraphs: [
        'Programar es escribir instrucciones precisas para que una computadora realice una tarea: desde mostrar una página web hasta analizar datos o automatizar un proceso repetitivo.',
        'Esas instrucciones se escriben en un lenguaje de programación, un idioma formal con reglas propias (sintaxis) que la computadora puede interpretar o traducir a operaciones que sabe ejecutar. Python, JavaScript y Java son ejemplos de lenguajes de programación.',
      ],
    },
    concepts: {
      title: 'Conceptos básicos de programación',
      items: [
        { term: 'Algoritmo', text: 'Secuencia ordenada de pasos para resolver un problema. Antes de escribir código, conviene pensar el algoritmo.' },
        { term: 'Variable', text: 'Espacio con nombre donde un programa guarda un dato, como un número o un texto, para usarlo después.' },
        { term: 'Función', text: 'Bloque de código reutilizable que realiza una tarea concreta. Permite organizar los programas y evitar repeticiones.' },
        { term: 'Frontend y backend', text: 'El frontend es la parte de una aplicación que ve y usa la persona (por ejemplo, una página web); el backend es la parte que funciona en el servidor y gestiona datos y lógica.' },
        { term: 'Base de datos y SQL', text: 'Una base de datos almacena información de forma organizada. SQL es el lenguaje más usado para consultarla y modificarla.' },
        { term: 'Control de versiones (Git)', text: 'Sistema para guardar el historial de cambios de un proyecto y colaborar con otras personas sin perder trabajo.' },
      ],
    },
    languages: {
      title: '¿Qué lenguaje de programación aprender primero?',
      text: 'No existe un único lenguaje correcto para empezar: lo importante es elegir uno según tu objetivo y mantenerte con él hasta dominar los fundamentos, que luego se trasladan a cualquier otro.',
      items: [
        { title: 'Python', text: 'Sintaxis clara y muy legible. Es una opción habitual para empezar y el lenguaje de referencia en análisis de datos, automatización e inteligencia artificial.' },
        { title: 'JavaScript', text: 'El lenguaje de la web: funciona en todos los navegadores y también en servidores. Ideal si quieres crear páginas y aplicaciones web. Se aprende junto con HTML y CSS.' },
        { title: 'SQL', text: 'No sirve para crear aplicaciones completas, pero es imprescindible para trabajar con datos. Es un buen complemento a cualquiera de los anteriores.' },
      ],
      note: 'Según la [encuesta para desarrolladores de Stack Overflow de 2025](https://survey.stackoverflow.co/2025/technology), JavaScript es el lenguaje más usado por el conjunto de participantes y Python, el más usado entre quienes están aprendiendo a programar.',
    },
    path: {
      title: 'Una ruta práctica para empezar a programar',
      text: 'Avanzar con proyectos pequeños es la forma más eficaz de consolidar lo que aprendes.',
      steps: [
        { title: 'Aprende los fundamentos con un lenguaje', text: 'Variables, condicionales, bucles, funciones y estructuras de datos. Practica con ejercicios cortos todos los días que puedas.' },
        { title: 'Construye un proyecto pequeño', text: 'Una calculadora, una lista de tareas o un script que automatice algo que haces a mano. Terminar un proyecto enseña más que empezar diez.' },
        { title: 'Aprende Git y a leer documentación', text: 'Guarda tus proyectos con control de versiones y acostúmbrate a consultar la documentación oficial: es una habilidad clave del trabajo diario.' },
        { title: 'Elige una especialidad', text: 'Desarrollo web, análisis de datos, automatización o [inteligencia artificial](/categoria/inteligencia-artificial). Cada camino tiene sus herramientas propias.' },
      ],
    },
    resources: {
      title: 'Recursos gratuitos de referencia',
      text: 'Documentación y tutoriales oficiales, gratuitos y sin enlaces de afiliado.',
      items: [
        { label: 'MDN: Aprende desarrollo web', href: 'https://developer.mozilla.org/es/docs/Learn_web_development', text: 'Ruta gratuita de HTML, CSS y JavaScript mantenida por Mozilla. Parte del contenido está traducido al español.' },
        { label: 'Tutorial oficial de Python', href: 'https://docs.python.org/es/3/tutorial/', text: 'Introducción completa al lenguaje desde la documentación oficial, en español.' },
      ],
    },
    coursesTitle: 'Cursos de programación',
    coursesText: 'Análisis de cursos de programación con su nivel, duración y a quién se dirigen.',
    articlesTitle: 'Artículos sobre programación',
    faq: [
      { question: '¿Puedo aprender a programar sin conocimientos previos?', answer: 'Sí. Muchos cursos y recursos están pensados para empezar desde cero. Lo más importante es practicar de forma constante y apoyarte en proyectos pequeños.' },
      { question: '¿Necesito una computadora potente para programar?', answer: 'No para empezar. Una computadora con navegador y conexión a internet basta para aprender los fundamentos; incluso existen editores en línea. Algunas especialidades, como el entrenamiento de modelos de IA, sí exigen más recursos.' },
      { question: '¿Sigue valiendo la pena aprender a programar con las herramientas de IA?', answer: 'Sí. Las herramientas de IA pueden ayudarte a escribir código, pero entender los fundamentos te permite evaluar si ese código es correcto, seguro y adecuado para tu problema.' },
      { question: '¿Python o JavaScript para empezar?', answer: 'Elige Python si te interesan los datos, la automatización o la inteligencia artificial, y JavaScript si quieres crear sitios y aplicaciones web. Los conceptos básicos que aprendas sirven para ambos.' },
    ],
  },
  emprendimiento: {
    name: 'Emprendimiento',
    summary: 'Cómo pasar de una idea a tus primeras ventas: conceptos básicos, cómo calcular tu precio y una ruta para empezar en pequeño.',
    image: images.emprendimiento,
    og: ogImages.emprendimiento,
    meta: {
      title: 'Aprender a emprender desde cero',
      description: 'Qué es emprender, conceptos básicos (costo, margen, punto de equilibrio) y una ruta en cuatro etapas para probar tu idea y conseguir tus primeras ventas.',
    },
    title: 'Aprender a emprender desde cero',
    intro: 'Una guía para convertir una idea en algo que puedas vender: qué significa emprender, qué números necesitas entender y qué pasos seguir para probar tu producto o servicio antes de gastar de más.',
    definition: {
      title: '¿Qué es emprender?',
      paragraphs: [
        'Emprender es poner en marcha una actividad propia para vender un producto o un servicio. Puede ser una empresa con empleados, pero también algo pequeño: velas hechas en casa, clases por videollamada o arreglos de ropa para tu barrio.',
        'Emprender no garantiza ingresos. Tú asumes los gastos, el trabajo y el riesgo de que no se venda. Por eso conviene empezar en pequeño: haz una prueba, comprueba que alguien la paga y decide después si inviertes más.',
      ],
    },
    concepts: {
      title: 'Conceptos básicos para emprender',
      items: [
        { term: 'Cliente ideal', text: 'El tipo de persona que con más probabilidad te comprará. Cuanto más concreto sea («dueños de perros de mi barrio», no «todo el mundo»), más fácil será elegir el producto, el precio y dónde ofrecerlo.' },
        { term: 'Propuesta de valor', text: 'La razón por la que alguien te compra a ti y no a otra persona: un diseño propio, una entrega rápida o un trato más cercano.' },
        { term: 'Producto mínimo viable', text: 'La versión más sencilla de tu producto o servicio que ya se puede vender. Sirve para aprender de clientes reales antes de invertir más.' },
        { term: 'Costo por unidad', text: 'Lo que te cuesta cada venta: materiales, envase, comisiones y también tu tiempo de trabajo.' },
        { term: 'Margen', text: 'Lo que queda del precio después de restar el costo por unidad. Con él pagas los gastos fijos, como internet o publicidad; lo que sobra es tu ganancia.' },
        { term: 'Punto de equilibrio', text: 'La cantidad que debes vender para cubrir tus gastos fijos. Si suman 90 al mes y ganas un margen de 6 por unidad, necesitas 15 ventas.' },
      ],
    },
    path: {
      title: 'Cómo empezar a emprender: una ruta en cuatro etapas',
      text: 'Completa cada etapa antes de gastar en la siguiente. Si algo no funciona, vuelve atrás: para eso sirve probar en pequeño.',
      steps: [
        { title: 'Elige una idea y un cliente', text: 'Parte de algo que ya sepas hacer o quieras aprender, y define quién lo compraría. Si buscas ideas, compara estos [ocho emprendimientos creativos desde casa](/blog/emprendimientos-creativos-desde-casa).' },
        { title: 'Haz una muestra', text: 'Prepara pocas unidades o presta el servicio una vez. Anota materiales, tiempo y errores, y pide opinión a personas que no sean de tu familia.' },
        { title: 'Calcula tu precio', text: 'Suma el costo por unidad, incluido tu tiempo, y añade un margen que cubra los gastos fijos. Averigua también qué permisos e impuestos se aplican en tu país.' },
        { title: 'Consigue tus primeras ventas', text: 'Ofrécelo a un grupo concreto con fotos reales, precio y plazo de entrega. Esas ventas te dirán si conviene seguir, ajustar algo o cambiar de idea.' },
      ],
    },
    goals: {
      title: 'Qué aprender según tu objetivo',
      items: [
        { title: 'Tener un ingreso extra', image: images.ingresoExtra, text: 'Elige algo que quepa en tus horas libres. Para empezar te basta con dominar la técnica, calcular bien el precio y vender a gente cercana.' },
        { title: 'Ofrecer un servicio', image: images.servicio, text: 'Suele requerir menos materiales, pero tu tiempo es el límite. Aprende a definir qué incluye, a hacer presupuestos y a conseguir recomendaciones.' },
        { title: 'Convertirlo en tu negocio principal', image: images.negocio, text: 'Además del oficio, busca formación en plan de negocios, contabilidad básica, formalización y marketing. Da el paso cuando tengas ventas constantes, no solo una buena idea.' },
      ],
    },
    resources: {
      title: 'Recursos gratuitos de referencia',
      text: 'Recursos externos para aprender lo básico sin pagar, consultados el 25 de diciembre de 2026. No son enlaces de afiliado.',
      items: [
        { label: 'Autoempléate, de Capacítate para el empleo', href: 'https://capacitateparaelempleo.org/categorias/view/23', text: 'Cursos en línea de la Fundación Carlos Slim sobre plan de negocios, estrategia de precios, cálculo de la inversión y formalización.' },
        { label: 'Cursos de emprendimiento del SENA', href: 'https://betowa.sena.edu.co/oferta?modality=V&search=emprendimiento', text: 'Cursos virtuales de 48 horas de la institución pública de formación de Colombia. Confirma en cada ficha los requisitos y si hay cupos.' },
        { label: 'Cursos y herramientas de Google para negocios', href: 'https://grow.google/intl/es/courses-and-tools/?category=business', text: 'Formación introductoria en marketing digital y herramientas para aparecer en el buscador y en Maps. También lista certificados de pago: usa el filtro «Certificado sin coste».' },
      ],
    },
    coursesTitle: 'Cursos para emprender',
    coursesText: 'Análisis de cursos de oficios y negocios con su nivel, duración y a quién se dirigen.',
    articlesTitle: 'Ideas y guías para emprender',
    faq: [
      { question: '¿Cuánto dinero necesito para emprender?', answer: 'No hay una cifra única: depende de la idea y de los precios de tu país. Haz una lista de lo imprescindible para una primera prueba y cotízala. El logotipo, la tienda en línea y las compras al por mayor pueden esperar. Un servicio suele exigir menos inversión inicial que un producto.' },
      { question: '¿Tengo que formalizar mi negocio desde el principio?', answer: 'Depende del país, del producto y de cuánto vendas. Algunos productos, como los alimentos o los cosméticos, pueden necesitar permisos desde la primera venta. Consulta a tu municipio y a la oficina de impuestos antes de vender con regularidad, y a un contador si tienes dudas.' },
      { question: '¿Qué se vende más fácil al empezar?', answer: 'Depende de tu zona y de tus clientes. Suele ayudar ofrecer algo que la gente cercana ya compra y que tú sabes hacer bien. Para comprobarlo, muestra una primera versión a varias personas y fíjate en quién la paga, no solo en quién dice que le gusta.' },
      { question: '¿Puedo emprender mientras tengo un trabajo?', answer: 'Sí, y reduce el riesgo, porque tus gastos no dependen de las primeras ventas. Revisa antes si tu contrato limita otras actividades, reserva horas fijas a la semana y acepta solo los pedidos que puedas entregar a tiempo.' },
      { question: '¿Necesito un plan de negocios?', answer: 'Para una primera prueba basta una página: qué vendes, a quién, cuánto te cuesta, a qué precio y cómo lo ofrecerás. Un plan completo te servirá si buscas financiación, socios o un local.' },
    ],
  },
}


export const coursesPage = {
  meta: {
    title: 'Cómo elegir un curso online paso a paso',
    description: 'Cómo elegir un curso online de cualquier tema: criterios para comparar temario, nivel, prácticas, precio, garantía y certificado antes de inscribirte.',
  },
  title: 'Cursos online: cómo elegir el adecuado',
  intro: 'Una guía para decidir si un curso, gratuito o de pago, encaja con tu objetivo y tu nivel. Aquí publicaremos también nuestros análisis de cursos.',
  disclosure: 'Algunos cursos pueden incluir enlaces de afiliado: si compras desde ellos, dondeaprender puede recibir una comisión sin costo adicional para ti. [Cómo se financia el sitio](/informacion/sobre-nosotros).',
  emptyCatalog: { title: 'Todavía no hay análisis de cursos publicados', text: 'Estamos preparando los primeros. Mientras tanto, usa la guía de esta página para evaluar cualquier curso que estés considerando.' },
  howTo: {
    title: 'Cómo elegir un curso online paso a paso',
    text: 'Antes de inscribirte, revisa estos puntos. Te ayudarán a evitar cursos que no encajan contigo y a aprovechar mejor tu tiempo y tu dinero.',
    items: [
      { title: 'Define qué quieres lograr', text: 'Un objetivo concreto («automatizar informes», «crear mi primera web») te permite descartar rápidamente cursos demasiado generales o que no van en esa dirección.' },
      { title: 'Comprueba el nivel y los requisitos', text: 'Lee a quién está dirigido y qué conocimientos previos pide. Un curso demasiado avanzado frustra; uno demasiado básico hace perder tiempo.' },
      { title: 'Revisa el temario completo', text: 'Compara los módulos con lo que necesitas aprender. Desconfía de temarios vagos o que prometen dominar un área entera en muy poco tiempo.' },
      { title: 'Busca práctica y proyectos', text: 'Casi todo se aprende haciendo. Prioriza cursos con ejercicios, proyectos y retroalimentación.' },
      { title: 'Verifica la fecha de actualización', text: 'En temas que cambian rápido, como la tecnología o las normas, importa mucho. Comprueba cuándo se actualizó el contenido por última vez.' },
      { title: 'Infórmate sobre quién lo imparte', text: 'Busca información verificable sobre la experiencia de la persona o la institución que lo imparte, más allá de la página de venta.' },
      { title: 'Confirma idioma, formato y acceso', text: 'Revisa si el curso está en español o tiene subtítulos, si es grabado o en vivo, y durante cuánto tiempo tendrás acceso.' },
      { title: 'Lee bien precio, garantía y certificado', text: 'Consulta en la plataforma el precio final, si hay pagos recurrentes, la política de reembolso y qué tipo de certificado se entrega.' },
    ],
  },
  criteria: {
    title: 'Cómo analizamos los cursos en dondeaprender',
    text: 'Nuestros análisis aplican siempre los mismos criterios, para que puedas comparar cursos entre sí:',
    items: [
      'Correspondencia entre lo que promete el curso y lo que realmente enseña su temario.',
      'Nivel real y conocimientos previos necesarios.',
      'Cantidad y calidad de la práctica: ejercicios, proyectos y materiales.',
      'Actualización del contenido y vigencia de las herramientas que enseña.',
      'Idioma, formato, duración y condiciones de acceso.',
      'Condiciones de compra publicadas por la plataforma: precio, reembolso y certificado.',
    ],
    note: 'Que un curso tenga o no enlace de afiliado no cambia cómo lo evaluamos. Si un recurso gratuito es mejor opción para un objetivo, lo diremos.',
  },
  freeVsPaid: {
    title: '¿Curso gratuito o de pago?',
    paragraphs: [
      'Los recursos gratuitos, como la documentación oficial o los cursos abiertos de universidades, son excelentes para dar los primeros pasos y comprobar si un tema te interesa. Encontrarás algunos en las guías de [nuestro blog](/blog).',
      'Un curso de pago puede tener sentido cuando necesitas una ruta estructurada, proyectos guiados, acompañamiento o un certificado concreto. Antes de pagar, comprueba que ofrezca algo que no consigues gratis.',
    ],
  },
  faq: {
    title: 'Preguntas frecuentes sobre cursos online',
    items: [
      { question: '¿Sirven los certificados de los cursos online?', answer: 'Un certificado acredita que completaste un curso, pero su valor depende de quién lo emite y de lo que el empleador o la institución reconozca. En muchos oficios pesa más lo que puedes demostrar con trabajos propios.' },
      { question: '¿Pago más si compro un curso desde un enlace de dondeaprender?', answer: 'No. Si el enlace es de afiliado, la comisión la paga la plataforma o el creador del curso y no se suma a tu precio. Revisa siempre el precio final, porque un curso puede tener ofertas distintas según la página de venta.' },
      { question: '¿Dónde se compra el curso?', answer: 'Siempre en la plataforma que lo ofrece. dondeaprender no cobra pagos ni gestiona inscripciones; la compra, el acceso y los reembolsos dependen de las condiciones de cada plataforma.' },
    ],
  },
}

// ───────────────────────── PÁGINAS INFORMATIVAS ─────────────────────────
// Cada sección admite: heading, paragraphs (con enlaces), list (con enlaces).
export const informationPages = {
  'sobre-nosotros': {
    label: 'Sobre nosotros',
    pageType: 'AboutPage',
    og: ogImages['sobre-nosotros'],
    image: images.sobreNosotros,
    meta: { fullTitle: true, title: 'Sobre dondeaprender: propósito, criterios y financiación', description: 'Qué es dondeaprender, por qué existe, a quién ayuda, qué criterios editoriales sigue y cómo se financia. Un proyecto nuevo, independiente y transparente.' },
    title: 'Sobre dondeaprender',
    intro: 'dondeaprender es un proyecto nuevo e independiente que informa a hispanohablantes sobre los lugares de internet donde pueden aprender distintos temas: qué necesitan saber, cómo empezar y qué recursos o cursos les sirven.',
    sections: [
      { heading: 'Por qué existe', paragraphs: ['En internet se puede aprender casi de todo, pero la oferta es enorme y está dispersa. Al principio es difícil saber por dónde empezar, qué recursos valen la pena y cuáles prometen más de lo que dan. dondeaprender nace para ordenar esa información en español, con explicaciones claras y criterios explícitos.'] },
      { heading: 'A quién ayuda', list: ['Personas que quieren aprender algo nuevo desde cero, por gusto o para emprender.', 'Estudiantes que buscan complementar su formación.', 'Profesionales que quieren actualizarse o sumar una habilidad.', 'Cualquier persona que necesite comparar cursos y recursos antes de invertir tiempo o dinero.'], paragraphs: ['Escribimos en español neutro para todo el público hispanohablante y, cuando es relevante, tenemos en cuenta la realidad del Perú.'] },
      { heading: 'Qué ofrecemos y qué no', list: ['Ofrecemos guías de inicio por tema, explicaciones de conceptos clave, análisis de cursos y artículos prácticos.', 'No vendemos cursos, no impartimos clases ni emitimos certificados.', 'No ofrecemos asesoría personalizada ni garantizamos resultados laborales o económicos.'] },
      { heading: 'Criterios editoriales', paragraphs: ['Recomendamos cursos y recursos según su utilidad para un objetivo concreto, no según la comisión que puedan generar. Evaluamos cada curso con los mismos criterios —temario, nivel, práctica, actualización, idioma y condiciones de la plataforma—, que explicamos en [cómo elegir un curso](/cursos).', 'Cuando hacemos una afirmación concreta, citamos la fuente. Si detectamos un error o un dato desactualizado, lo corregimos y actualizamos la fecha de la página.'] },
      { heading: 'Cómo elaboramos el contenido', paragraphs: ['Usamos herramientas de inteligencia artificial como apoyo para investigar y redactar. Todo el contenido se revisa antes de publicarse, se contrasta con fuentes fiables y se actualiza cuando cambia la información.'] },
      { heading: 'Cómo se financia', paragraphs: ['El sitio es gratuito y se financia con enlaces de afiliado de plataformas de cursos, como Hotmart: si compras desde uno de esos enlaces, la plataforma puede pagarnos una comisión sin costo adicional para ti. La comisión no decide qué recomendamos ni cómo lo valoramos.'] },
      { heading: 'Quién está detrás', paragraphs: ['dondeaprender es un proyecto personal gestionado por una sola persona, sin empresa ni equipo detrás. Preferimos que el protagonismo lo tenga el contenido y que la confianza se gane con transparencia: criterios explicados, fuentes citadas y avisos claros. Puedes escribirnos a través de la página de [contacto](/informacion/contacto).'] },
    ],
  },
  contacto: {
    label: 'Contacto',
    pageType: 'ContactPage',
    meta: { title: 'Contacto', description: 'Cómo contactar con dondeaprender: correo para avisar de errores, consultas sobre afiliados o ejercer tus derechos sobre datos personales.' },
    title: 'Contacto',
    intro: 'dondeaprender es un sitio informativo gestionado por una sola persona. No ofrecemos atención personalizada ni asesoría individual, pero sí puedes escribirnos por correo para los asuntos que indicamos abajo.',
    sections: [
      { heading: 'Correo de contacto', paragraphs: ['Escríbenos a [contacto@dondeaprender.com](mailto:contacto@dondeaprender.com). Respondemos cuando nos es posible; al ser un proyecto personal, no podemos garantizar un plazo de respuesta fijo, salvo en las solicitudes sobre datos personales, que atenderemos dentro de los plazos que establece la ley.'] },
      { heading: 'Para qué puedes escribirnos', list: ['Avisar de un error, un enlace roto o un dato desactualizado en el sitio.', 'Hacer consultas sobre nuestros criterios editoriales o los enlaces de afiliado.', 'Ejercer tus derechos sobre tus datos personales, como se explica en la [política de privacidad](/informacion/privacidad).'] },
      { heading: 'Qué no podemos atender', list: ['Asesoría individual sobre qué curso comprar o qué carrera elegir.', 'Soporte técnico, pagos, accesos o reembolsos de cursos: esos asuntos se gestionan directamente con la plataforma donde compraste.', 'Propuestas que impliquen publicar contenido patrocinado sin identificarlo como tal.'] },
      { heading: 'Redes sociales', paragraphs: ['Nuestro perfil oficial es [@donde_aprender en Instagram](https://www.instagram.com/donde_aprender/), donde publicamos videos cortos sobre cómo aprender mejor. Si abrimos otros perfiles, los anunciaremos en esta página. Desconfía de cualquier perfil que diga representarnos y no aparezca aquí.'] },
      { heading: 'Antes de escribir', paragraphs: ['Quizá encuentres la respuesta en el sitio: consulta las guías del [blog](/blog), la guía para [elegir un curso](/cursos) o la página [sobre dondeaprender](/informacion/sobre-nosotros).'] },
    ],
  },
  privacidad: {
    label: 'Política de privacidad',
    legal: true,
    meta: { title: 'Política de privacidad', description: 'Qué datos personales trata dondeaprender, con qué finalidad, con quién se comparten y cómo ejercer tus derechos según la Ley N.º 29733 de Protección de Datos Personales del Perú.' },
    title: 'Política de privacidad',
    intro: 'Esta política explica qué datos personales se tratan cuando visitas dondeaprender.com, para qué se usan y cómo puedes ejercer tus derechos. Se ha redactado teniendo en cuenta la Ley N.º 29733 de Protección de Datos Personales del Perú y su reglamento.',
    sections: [
      { heading: 'Responsable', paragraphs: ['El responsable del sitio es dondeaprender, un proyecto personal sin personalidad jurídica propia. Para cualquier asunto relacionado con tus datos, escribe a [contacto@dondeaprender.com](mailto:contacto@dondeaprender.com).'] },
      { heading: 'Qué datos tratamos', paragraphs: ['dondeaprender es un sitio informativo: no tiene registro de usuarios, no vende productos y no incluye formularios. Los datos que pueden tratarse son:'], list: ['Datos técnicos de navegación (como la dirección IP, el tipo de navegador, la página solicitada y la fecha y hora de la visita), que registran automáticamente los proveedores de alojamiento y de distribución de contenido para servir el sitio y protegerlo frente a abusos.', 'Datos técnicos que reciben los servicios externos desde los que se cargan algunos recursos del sitio, como las tipografías de Google Fonts los videos de YouTube insertados en algunos artículos o imágenes alojadas en servicios de terceros. Para entregar el recurso, esos servicios reciben tu dirección IP.', 'Los datos que nos facilites si nos escribes por correo electrónico (tu dirección de correo y el contenido del mensaje).'] },
      { heading: 'Para qué los usamos', list: ['Mostrar el sitio correctamente y mantener su seguridad.', 'Responder a los mensajes que nos envíes y atender tus solicitudes.', 'Cuando se active la analítica web, conocer de forma agregada cómo se usa el sitio para mejorar su contenido (ver más abajo).'], paragraphs: ['No vendemos tus datos ni los usamos para enviarte publicidad.'] },
      { heading: 'Analítica web (prevista)', paragraphs: ['Está previsto incorporar Google Analytics 4, un servicio de Google que usa cookies para medir de forma estadística las visitas. A la fecha de esta política no está activo. Antes de activarlo actualizaremos esta política y la [política de cookies](/informacion/cookies) y, cuando corresponda, te pediremos tu consentimiento.'] },
      { heading: 'Enlaces a otras plataformas y enlaces de afiliado', paragraphs: ['El sitio enlaza a plataformas de cursos y otros sitios externos. Algunos enlaces podrán ser de afiliado. Al hacer clic, sales de dondeaprender y la plataforma de destino puede tratar tus datos y usar sus propias cookies para, entre otras cosas, registrar que llegaste desde nuestro enlace. Ese tratamiento se rige por la política de privacidad de cada plataforma. Más información en el apartado «Cómo se financia» de [Sobre dondeaprender](/informacion/sobre-nosotros).'] },
      { heading: 'Con quién se comparten', paragraphs: ['Solo con los proveedores necesarios para que el sitio funcione (alojamiento, distribución de contenido, tipografías, videos insertados y, en el futuro, analítica). Algunos de estos proveedores están ubicados fuera del Perú, por lo que los datos técnicos pueden tratarse en otros países, como Estados Unidos. Elegimos proveedores reconocidos que publican sus compromisos de privacidad y seguridad.', 'No comunicamos tus datos a otros terceros, salvo obligación legal.'] },
      { heading: 'Cuánto tiempo los conservamos', paragraphs: ['Los correos que nos envíes se conservan el tiempo necesario para atender tu consulta y, después, solo mientras pueda ser necesario para responder a posibles reclamaciones. Los registros técnicos se conservan según las políticas de cada proveedor.'] },
      { heading: 'Tus derechos', paragraphs: ['Puedes ejercer tus derechos de acceso, rectificación, cancelación (supresión) y oposición, así como los demás que reconozca la normativa vigente, escribiendo a [contacto@dondeaprender.com](mailto:contacto@dondeaprender.com) e indicando qué derecho quieres ejercer. Podremos pedirte la información mínima necesaria para verificar tu identidad.', 'Si consideras que no hemos atendido adecuadamente tu solicitud, puedes presentar una reclamación ante la Autoridad Nacional de Protección de Datos Personales del Perú, adscrita al Ministerio de Justicia y Derechos Humanos.'] },
      { heading: 'Menores de edad', paragraphs: ['El sitio no está dirigido específicamente a menores de edad y no recopilamos de forma intencionada sus datos. Si eres madre, padre o tutor y crees que un menor nos ha enviado datos personales, escríbenos para eliminarlos.'] },
      { heading: 'Cambios en esta política', paragraphs: ['Actualizaremos esta política cuando cambie la forma en que se tratan los datos, por ejemplo al activar la analítica web. La fecha de la última actualización figura al final de la página.'] },
    ],
  },
  cookies: {
    label: 'Política de cookies',
    legal: true,
    meta: { title: 'Política de cookies', description: 'Qué cookies y almacenamiento local usa dondeaprender, cuáles están previstos (Google Analytics 4), las cookies de plataformas de afiliados y cómo gestionarlos.' },
    title: 'Política de cookies',
    intro: 'Esta política explica qué cookies y tecnologías similares se usan en dondeaprender.com y cómo puedes gestionarlas.',
    sections: [
      { heading: '¿Qué son las cookies?', paragraphs: ['Las cookies son pequeños archivos que un sitio web guarda en tu navegador para recordar información sobre tu visita. Tecnologías similares, como el almacenamiento local del navegador (localStorage), permiten guardar datos en tu dispositivo sin enviarlos en cada visita.'] },
      { heading: 'Qué usa dondeaprender actualmente', paragraphs: ['A la fecha de esta política, dondeaprender no instala cookies propias de analítica ni de publicidad. Solo usa el almacenamiento local de tu navegador para recordar tu preferencia de apariencia:'], list: ['dondeaprender-theme (almacenamiento local): guarda si prefieres el modo claro o el modo oscuro. Se crea solo cuando cambias el tema, permanece en tu dispositivo hasta que lo borras y no se envía a ningún servidor.'] },
      { heading: 'Recursos de terceros', paragraphs: ['Algunos recursos del sitio, como las tipografías de Google Fonts o imágenes alojadas en servicios externos, se cargan desde servidores de terceros, que reciben datos técnicos como tu dirección IP para poder entregarlos. Puedes consultar el tratamiento que hacen en sus respectivas políticas de privacidad.', 'Algunos artículos insertan videos de YouTube, un servicio de Google, en su modo de privacidad mejorada (youtube-nocookie.com). El reproductor se carga al acercarte al video y YouTube recibe entonces tu dirección IP; al reproducirlo, puede guardar datos en tu navegador. Más información en la [política de privacidad de Google](https://policies.google.com/privacy?hl=es).'] },
      { heading: 'Cookies de analítica (previstas)', paragraphs: ['Está previsto incorporar Google Analytics 4 para medir de forma estadística el uso del sitio. Cuando se active, usará cookies propias como las siguientes, según la documentación de Google:'], list: ['_ga: distingue a los usuarios. Duración predeterminada: 2 años.', '_ga_<identificador>: mantiene el estado de la sesión. Duración predeterminada: 2 años.'], paragraphsAfter: ['Antes de activarlas actualizaremos esta política y, cuando corresponda, te pediremos tu consentimiento mediante un aviso que te permitirá aceptarlas o rechazarlas. Fuente: [Google Analytics: uso de cookies](https://support.google.com/analytics/answer/11397207?hl=es).'] },
      { heading: 'Cookies de plataformas de afiliados', paragraphs: ['Si haces clic en un enlace de afiliado, la plataforma de destino puede instalar sus propias cookies en su dominio para registrar que llegaste desde dondeaprender y, si compras, asignarnos la comisión. Esas cookies no las controla dondeaprender y se rigen por las políticas de cada plataforma. Más información en el apartado «Cómo se financia» de [Sobre dondeaprender](/informacion/sobre-nosotros).'] },
      { heading: 'Cómo gestionar las cookies', paragraphs: ['Puedes ver, bloquear o eliminar las cookies y el almacenamiento local desde la configuración de tu navegador. Si borras los datos del sitio, se perderá tu preferencia de tema. Bloquear las cookies de terceros puede impedir que las plataformas registren las visitas procedentes de enlaces de afiliado, sin afectar al uso de dondeaprender.'] },
    ],
  },
  terminos: {
    label: 'Términos y condiciones',
    legal: true,
    meta: { title: 'Términos y condiciones', description: 'Condiciones de uso de dondeaprender.com: carácter informativo del contenido, enlaces a terceros, propiedad intelectual y limitación de responsabilidad.' },
    title: 'Términos y condiciones',
    intro: 'Estos términos regulan el uso de dondeaprender.com. Al navegar por el sitio aceptas estas condiciones; si no estás de acuerdo, te pedimos que no lo utilices.',
    sections: [
      { heading: 'Sobre el sitio', paragraphs: ['dondeaprender.com es un sitio informativo gratuito, gestionado como proyecto personal, que informa sobre lugares de internet donde aprender distintos temas. No es una institución educativa ni vende cursos.'] },
      { heading: 'Carácter informativo del contenido', paragraphs: ['El contenido tiene fines exclusivamente informativos y orientativos. Procuramos que sea correcto y esté actualizado, pero no garantizamos que esté libre de errores ni que se ajuste a tu situación particular. No constituye asesoramiento profesional, académico, laboral ni financiero.', 'Los precios, condiciones, temarios y características de los cursos los fija cada plataforma y pueden cambiar en cualquier momento. Comprueba siempre la información en la plataforma antes de inscribirte o pagar.'] },
      { heading: 'Enlaces a sitios de terceros', paragraphs: ['El sitio contiene enlaces a plataformas y sitios externos, algunos de ellos de afiliado. dondeaprender no controla esos sitios y no es responsable de su contenido, sus productos, sus condiciones de compra ni sus políticas de privacidad. Cualquier compra o relación que establezcas con una plataforma es exclusivamente entre tú y esa plataforma. Consulta el apartado «Cómo se financia» de [Sobre dondeaprender](/informacion/sobre-nosotros).'] },
      { heading: 'Propiedad del contenido', paragraphs: ['Los textos, ilustraciones y elementos de diseño propios de dondeaprender están protegidos por la normativa de propiedad intelectual. Puedes citar fragmentos breves con enlace a la página original. No está permitido reproducir, copiar de forma masiva o redistribuir el contenido sin autorización.', 'Las marcas y nombres de plataformas o productos de terceros que se mencionan pertenecen a sus respectivos titulares y se usan solo con fines descriptivos. Su mención no implica ninguna relación, patrocinio o respaldo, salvo que se indique expresamente.'] },
      { heading: 'Uso adecuado', paragraphs: ['Te comprometes a usar el sitio de forma lícita y a no realizar acciones que puedan dañarlo, sobrecargarlo o impedir su uso por otras personas, como el acceso automatizado abusivo o los intentos de vulnerar su seguridad.'] },
      { heading: 'Limitación de responsabilidad', paragraphs: ['En la medida en que lo permita la ley, dondeaprender no será responsable de los daños derivados del uso del sitio o de las decisiones tomadas a partir de su contenido, ni de las interrupciones o errores técnicos que puedan producirse. Tampoco garantiza resultados académicos, laborales o económicos por seguir sus recomendaciones.'] },
      { heading: 'Cambios en los términos', paragraphs: ['Podemos modificar estos términos para adaptarlos a cambios en el sitio o en la normativa. La versión vigente es siempre la publicada en esta página, con su fecha de última actualización.'] },
      { heading: 'Legislación aplicable y contacto', paragraphs: ['Estos términos se rigen por la legislación de la República del Perú. Para cualquier consulta, escríbenos a [contacto@dondeaprender.com](mailto:contacto@dondeaprender.com).'] },
    ],
  },
}

export const notFound = {
  title: 'Página no encontrada',
  text: 'La página que buscas no existe o ha cambiado de dirección. Estas secciones pueden ayudarte a encontrar lo que necesitas:',
  links: [
    { label: 'Inicio', to: '/' },
    { label: 'Blog', to: '/blog' },
    { label: 'Cómo elegir un curso', to: '/cursos' },
    { label: 'Sobre dondeaprender', to: '/informacion/sobre-nosotros' },
  ],
}
