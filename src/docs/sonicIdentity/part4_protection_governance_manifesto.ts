import {
  SonicDecisionRecord,
  SonicGlossaryTerm,
  SonicIdentityChapter,
} from './types';

export const SIM_CHAPTERS_PART_4: readonly SonicIdentityChapter[] = [
  {
    id: 'sim_45',
    number: 45,
    code: 'SIM-45',
    partId: 'sim_part_7_longevity_brand',
    title: 'Riesgos de perder identidad',
    ownerRole: 'Audio Director & Brand Audio Director',
    emotionalIntent:
      'Mantener una vigilancia lucida frente a las presiones comerciales, prisas de producción o inercia que borran la personalidad de un estudio.',
    soughtIdentity:
      'Diagnóstico permanente de las seis amenazas principales contra la marca sonora de PROJECT ESTRECHO durante una década.',
    mandatoryPrinciples: [
      'Inflación épica: querer sonar "más grande" en cada tráiler o jefe anual hasta olvidar la guitarra española y el viento real.',
      'Contaminación comercial: aceptar colaboraciones cosméticas, eventos festivos o paquetes de música de refugio que introducen géneros prohibidos.',
      'Pérdida de silencio: rellenar el mapa con ruido o música continua por temor injustificado a que el juego parezca vacío.',
      'Homogeneización multiestudio: externalizar DLCs o voces sin entregar referencias auditivas ni pasar pruebas ciegas.',
    ],
    practicalExamples: [
      'Si un departamento de marketing solicita cambiar el tráiler de Año 3 por un tema de tráiler genérico con "braams" electrónicos, este capítulo otorga autoridad inmediata al Audio Director para vetarlo.',
    ],
    consistencyRules: [
      'Cada riesgo detectado en revisión trimestral recibe acción correctora antes de llegar al servidor público (PTR).',
    ],
    risks: 'Erosión silenciosa acumulada parche tras parche donde ningún cambio parece grave por separado, pero al cabo de tres años el juego ha perdido su alma.',
    approvalCriteria: [
      'Auditoría semestral de "desviación de identidad" comparando audio en producción contra el banco maestro v1.0.',
    ],
    crossBibleAlignment: ['PE-MI-1.0 (Reglas 1–5)', 'PE-GDB-1.0 (GDB-42)', 'PE-AU-1.0 (AU-49)'],
    crossReferences: ['SIM-08', 'SIM-43', 'SIM-46'],
  },
  {
    id: 'sim_46',
    number: 46,
    code: 'SIM-46',
    partId: 'sim_part_7_longevity_brand',
    title: 'Estrategias de protección de la marca sonora',
    ownerRole: 'Brand Audio Director & Audio Director',
    emotionalIntent:
      'Blindar el legado sonoro de PROJECT ESTRECHO con procesos concretos aplicables por cualquier director futuro del estudio.',
    soughtIdentity:
      'Cinco barreras operativas de defensa: Prueba Ciega de 5 Minutos, Bóveda Maestra Timbrística, Regla 80/20, Cláusula de Tienda Anti-Slop y Veto de Marca.',
    mandatoryPrinciples: [
      'La Prueba Ciega de 5 Minutos es puerta bloqueante para toda nueva región, facción principal o tráiler institucional.',
      'La Bóveda Maestra conserva stems puros, grabaciones de campo originales del Estrecho e instrumentos de referencia disponibles para cada incorporación al equipo.',
      'Paridad estética de tienda: ningún cosmético de pago (`Música de Refugio`, `Apariencias de Armas/Barcos`) puede romper la lista negra (`SIM-08`) ni otorgar ventaja táctica.',
    ],
    practicalExamples: [
      'Todo nuevo diseñador o compositor externo dedica su primera semana a escuchar 30 minutos de grabaciones de referencia de Cabo Negro, Nueva Ceuta y `MOT-01..06` antes de producir su primer activo.',
    ],
    consistencyRules: [
      'El Brand Audio Director y el Audio Director comparten poder de veto sobre cualquier material sonoro público (juego, tráiler, menú o DLC).',
    ],
    risks: 'Dejar las reglas de protección como buenas intenciones sin mecanismo real de veto en producción y marketing.',
    approvalCriteria: [
      'Existencia verificada de la Bóveda de Referencia y registro firmado en cada entrega mayor o campaña promocional.',
    ],
    crossBibleAlignment: ['PE-MI-1.0 (Comité de Biblias)', 'Live Ops v1.2.5 (Tienda y Packs)', 'PE-AU-1.0 (AU-47, AU-49)'],
    crossReferences: ['SIM-03', 'SIM-08', 'SIM-44', 'SIM-45'],
  },
  {
    id: 'sim_47',
    number: 47,
    code: 'SIM-47',
    partId: 'sim_part_8_coherence_manifesto',
    title: 'Matriz de coherencia con todas las Biblias',
    ownerRole: 'Audio Director & Comité de Revisión de Biblias',
    emotionalIntent:
      'Asegurar paz y unidad entre todos los departamentos demostrando cómo este Manual fortalece cada Biblia sin duplicar ninguna.',
    soughtIdentity:
      'Frontera limpia respecto a `PE-AU-1.0` (implementación) y trazabilidad bidireccional perfecta con `PE-GDB-1.0`, `PE-TB-1.0`, `PE-AB-1.0`, `PE-NB-1.0` y `PE-MI-1.0`.',
    mandatoryPrinciples: [
      'Cláusula de No Redundancia: este Manual no prescribe especificaciones de DSP, tasas de bits, presets de FMOD, presupuestos de memoria ni código (`Audio Bible` y `Technical Bible`); define exclusivamente estética, timbres, emociones, silencio e identidad de marca.',
      'Alineación de precedencia (`PE-MI-1.0`): ante cualquier conflicto mecánico manda `GDB`, ante límites físicos/CPU manda `TB`, ante tono visual manda `AB`, ante canon de historia manda `NB` y ante estética/alma sonora operan conjuntamente `AU` y `SIM`.',
    ],
    practicalExamples: [
      'Cuando `AB-06` fija el equilibrio visual 60-30-10 y paleta realista sin neón, `SIM-05` y `SIM-08` traducen exactamente ese principio al espectro sonoro prohibiendo synthwave y saturación futurista.',
    ],
    consistencyRules: [
      'Toda actualización de capítulos en las cinco Biblias aprobadas revisa el impacto sobre `PE-SIM-1.0` en Comité de Biblias.',
    ],
    risks: 'Duplicar tablas técnicas de `PE-AU-1.0` aquí creando mantenimiento doble contradictorio.',
    approvalCriteria: [
      'Verificación por Dirección del Proyecto confirmando cero contradicción y cero duplicidad estructural con las Biblias existentes.',
    ],
    crossBibleAlignment: ['PE-MI-1.0 (Todo el Canon)', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0'],
    crossReferences: ['SIM-01', 'SIM-48', 'SIM-50'],
    diagramAscii: `PE-GDB-1.0 (Qué es el juego)   PE-AB-1.0 (Cómo se ve)   PE-NB-1.0 (Qué historia cuenta)\n            \\                           |                           /\n             +--------------------------+--------------------------+\n                                        |\n          +-----------------------------+-----------------------------+\n          v                                                           v\n[ PE-AU-1.0 · AUDIO BIBLE ]                               [ PE-SIM-1.0 · SONIC IDENTITY ]\n(CÓMO SE IMPLEMENTA: Buses,                               (CÓMO DEBE SONAR EL UNIVERSO:\n LUFS, 3D, Móvil, FMOD, QA)                                ADN, Timbres, Silencio, Marca 10 años)`,
  },
  {
    id: 'sim_48',
    number: 48,
    code: 'SIM-48',
    partId: 'sim_part_8_coherence_manifesto',
    title: 'Registro de decisiones (ADR)',
    ownerRole: 'Audio Director & Brand Audio Director',
    emotionalIntent:
      'Preservar la razón profunda detrás de cada gran renuncia y cada gran apuesta estética para futuras generaciones del equipo.',
    soughtIdentity:
      'Ocho Decisiones Vinculantes de Identidad Sonora (`ADR-SIM-001` a `ADR-SIM-008`) con carácter irrenunciable.',
    mandatoryPrinciples: [
      'Las renuncias definen la marca tanto como los aciertos: decir "NO" a la épica estándar, al dubstep y al silencio falso es la columna vertebral de `PROJECT ESTRECHO`.',
      'Ningún ADR de marca puede derogarse sin aprobación unánime de Audio Director, Creative Director y Comité de Biblias.',
    ],
    practicalExamples: [
      'Gracias a `ADR-SIM-002` (Ensamble Mediterráneo Íntimo frente a Orquesta Épica Masiva), cualquier pieza nueva sonará inmediatamente familiar y distinguible con presupuesto humano real.',
    ],
    consistencyRules: [
      'Cualquier excepción experimental temporal requiere un registro ADR adicional fechado y acotado.',
    ],
    risks: 'Olvidar por qué se prohibieron ciertos recursos y reintroducirlos años después por simple desconocimiento histórico.',
    approvalCriteria: [
      'Los 8 `ADR-SIM` figuran firmados, enlazados a sus capítulos rectores y alineados con los `ADR-AUD` de `PE-AU-1.0`.',
    ],
    crossBibleAlignment: ['PE-MI-1.0', 'PE-AU-1.0 (ADR-AUD-001..008)', 'PE-AB-1.0 (ADR-ART)', 'PE-NB-1.0 (ADR-NAR)'],
    crossReferences: ['SIM-08', 'SIM-46', 'SIM-47', 'SIM-50'],
  },
  {
    id: 'sim_49',
    number: 49,
    code: 'SIM-49',
    partId: 'sim_part_8_coherence_manifesto',
    title: 'Glosario de identidad sonora',
    ownerRole: 'Audio Director & Brand Audio Director',
    emotionalIntent:
      'Establecer un lenguaje poético y preciso compartido entre dirección creativa, composición, diseño sonoro, narrativa y arte.',
    soughtIdentity:
      'Doce conceptos exclusivos de marca, timbrica y psicología sonora (`Prueba Ciega de 5 Minutos`, `Trinidad Sonora`, `Mnemónico VHF-Dórico`, `Silencio Vivo`, `Silencio Ecológico`, `Regla 80/20`, `Antropomorfismo Prohibido`, `Paleta 60-30-10 Acústica`, `Patina Salina`, `Contrapunto Faccional`, `Antesala de Peligro`, `Aesthetic Drift`).',
    mandatoryPrinciples: [
      'No duplica definiciones técnicas de mezcla (`LUFS`, `dBTP`, `RTPC`, `HRTF`) ya fijadas en el glosario de `PE-AU-1.0`.',
      'Sirve de vocabulario oficial en críticas creativas, briefs de compositores y sesiones de aprobación.',
    ],
    practicalExamples: [
      'En una revisión creativa basta decir "falta patina salina y sobra brillo comercial; falla la Trinidad Sonora" para que todo el equipo entienda exactamente qué corregir.',
    ],
    consistencyRules: [
      'Toda incorporación al departamento de Audio recibe este glosario junto al de `PE-AU-1.0`.',
    ],
    risks: 'Usar adjetivos vagos ("hazlo más épico / más moderno") que rompen el criterio común.',
    approvalCriteria: [
      'Cobertura íntegra de términos estéticos y de marca sin solapamiento innecesario con términos de ingeniería.',
    ],
    crossBibleAlignment: ['PE-AU-1.0 (AU-50 · Glosario técnico)', 'PE-AB-1.0 (AB-50)'],
    crossReferences: ['SIM-01', 'SIM-47', 'SIM-50'],
  },
  {
    id: 'sim_50',
    number: 50,
    code: 'SIM-50',
    partId: 'sim_part_8_coherence_manifesto',
    title: 'Manifiesto final de la identidad sonora de PROJECT ESTRECHO',
    ownerRole: 'Creative Director, Audio Director & Brand Audio Director',
    emotionalIntent:
      'Sellar un compromiso moral y artístico con el jugador: respetar su oído, su inteligencia y su sensibilidad durante toda la vida de la obra.',
    soughtIdentity:
      'Declaración atemporal que resume en diez principios vivos la promesa de sonido de `PROJECT ESTRECHO` para hoy y dentro de diez años.',
    mandatoryPrinciples: [
      '1. Creemos en el sonido como memoria viva, nunca como ruido de relleno.',
      '2. Creemos en el mar del Estrecho, en el viento de Levante y en la voz humana antes que en cualquier artificio digital.',
      '3. Creemos que seis instrumentos honestos tocados con alma emocionan más que cien sintetizadores vacíos.',
      '4. Creemos que el silencio respetuoso tras una pérdida vale más que cualquier fanfarria.',
      '5. Creemos que si apagas la pantalla durante cinco minutos y solo escuchas, seguirás viendo con el oído la cal blanca de Nueva Ceuta, el acero de Puerto Bahía, la roca del Peñón y la luz solitaria de Cabo Negro.',
    ],
    practicalExamples: [
      'Dentro de diez años, cuando un jugador vuelva a oír un chasquido de portadora `144.8 MHz` seguido de cuatro notas apagadas de guitarra española sobre marea lenta, volverá inmediatamente al Estrecho.',
    ],
    consistencyRules: [
      'Este Manifiesto cierra todo ciclo anual de revisión documental del proyecto bajo tutela de `PE-MI-1.0`.',
    ],
    risks: 'Olvidar que la identidad de marca es una promesa emocional al jugador y no un checklist burocrático.',
    approvalCriteria: [
      'Lectura y ratificación formal por Dirección Creativa, Audio, Música, Narrativa, Arte y Tecnología.',
    ],
    crossBibleAlignment: ['PE-MI-1.0 (Objetivo Final y Lema)', 'PE-GDB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0'],
    crossReferences: ['SIM-01', 'SIM-03', 'SIM-40', 'SIM-46', 'SIM-47'],
    diagramAscii: `========================================================================\n"SI APAGAMOS LA PANTALLA Y SOLO ESCUCHAMOS EL JUEGO DURANTE CINCO MINUTOS,\n DEBEMOS SABER INMEDIATAMENTE QUE ESTAMOS EN PROJECT ESTRECHO."\n========================================================================`,
  },
];

export const SONIC_DECISION_RECORDS: readonly SonicDecisionRecord[] = [
  {
    id: 'adr_sim_001',
    title: 'ADR-SIM-001 · Cláusula de Existencia y Frontera No Redundante frente a Audio Bible 1.0',
    status: 'OBLIGATORIA',
    context: 'Ya existe `PE-AU-1.0` cubriendo arquitectura DSP, buses LUFS, oclusión 3D, móvil y Unity 6 LTS.',
    decision: 'Limitar estrictamente `PE-SIM-1.0` al ADN estético, timbres, leyes de instrumentación, psicología del silencio y defensa de marca a 10 años, prohibiendo duplicar especificaciones de ingeniería de `PE-AU-1.0`.',
    brandProtectionImpact: 'Asegura que cada documento resuelva un problema único bajo el principio rector del estudio.',
    crossBibleAlignment: 'PE-MI-1.0 · PE-AU-1.0',
    relatedChapters: [1, 47, 48],
  },
  {
    id: 'adr_sim_002',
    title: 'ADR-SIM-002 · Ensamble de Cámara Mediterráneo Íntimo frente a Orquesta Épica Estándar',
    status: 'OBLIGATORIA',
    context: 'La mayoría de superproducciones de acción abusan de secciones masivas de cuerda/metal y "braams" genéricos.',
    decision: 'Fijar seis instrumentos principales cercanos y humanos (guitarra nailon apagada, chelo seco, laúd/mandola, piano fieltro, percusión de marco y flauta de caña) como columna vertebral obligatoria.',
    brandProtectionImpact: 'Dota al juego de una huella sonora cálida e inconfundible a bajo peso tímbrico que envejece con elegancia.',
    crossBibleAlignment: 'PE-AU-1.0 (AU-05, AU-06) · PE-AB-1.0 (AB-01)',
    relatedChapters: [6, 9, 10],
  },
  {
    id: 'adr_sim_003',
    title: 'ADR-SIM-003 · Prueba Ciega de Cinco Minutos como Criterio de Aprobación Obligatorio',
    status: 'OBLIGATORIA',
    context: 'Las revisiones visuales suelen ocultar la debilidad o genericidad de un paisaje sonoro.',
    decision: 'Evaluar cada bioma, facción y tráiler institucional reproduciendo 5 minutos de audio puro sin imagen antes de su aprobación final.',
    brandProtectionImpact: 'Garantiza que el universo posee identidad sensorial autónoma real.',
    crossBibleAlignment: 'PE-AU-1.0 (AU-47 · Prueba Ojos Cerrados)',
    relatedChapters: [1, 11, 46],
  },
  {
    id: 'adr_sim_004',
    title: 'ADR-SIM-004 · Prohibición Absoluta de Géneros Electrónicos Modernos y Sci-Fi UI',
    status: 'OBLIGATORIA',
    context: 'Eventos en vivo o campañas promocionales suelen tentar hacia música electrónica de moda o efectos HUD futuristas.',
    decision: 'Vetar de forma permanente Dubstep, Trap, EDM, Synthwave, Metal agresivo, coros latinos operísticos y efectos láser/plasma en juego, tienda y promoción.',
    brandProtectionImpact: 'Protege la coherencia adulta y realista mediterránea durante 10 años de Live Ops.',
    crossBibleAlignment: 'PE-AB-1.0 (AB-03) · Live Ops v1.2.5 · PE-AU-1.0 (AU-15)',
    relatedChapters: [8, 18, 45, 46],
  },
  {
    id: 'adr_sim_005',
    title: 'ADR-SIM-005 · Mnemónico Oficial VHF 144.8 MHz + Arpegio Dórico + Marea',
    status: 'APROBADA',
    context: 'La marca necesita un logotipo sonoro breve memorable en menús, enlaces de radio y piezas de difusión.',
    decision: 'Consagrar el sello de 3.2–4.0s basado en portadora analógica suave `144.8 MHz`, intervalo Re–La–Fa–Mi en guitarra española apagada y respiro de ola.',
    brandProtectionImpact: 'Crea reconocimiento instantáneo multiplataforma en menos de cuatro segundos.',
    crossBibleAlignment: 'PE-NB-1.0 (NB-30) · PE-AU-1.0 (AU-03, AU-34)',
    relatedChapters: [3, 10, 50],
  },
  {
    id: 'adr_sim_006',
    title: 'ADR-SIM-006 · Silencio Vivo y Silencio Ecológico frente al Mutismo Artificial',
    status: 'OBLIGATORIA',
    context: 'Muchos juegos caen o en música continua fatigosa o en cortes secos sin vida ambiental.',
    decision: 'Establecer el silencio vivo (mínimo 75% de exploración sin partitura constante) y el corte de fauna como señal orgánica de peligro real.',
    brandProtectionImpact: 'Multiplica la carga dramática del dolor, la calma y la amenaza sin gastar más volumen.',
    crossBibleAlignment: 'PE-AU-1.0 (AU-02) · PE-GDB-1.0 (GDB-33)',
    relatedChapters: [25, 34, 37, 40, 41],
  },
  {
    id: 'adr_sim_007',
    title: 'ADR-SIM-007 · Regla 80/20 de Evolución para Expansiones Anuales y Década de Servicio',
    status: 'OBLIGATORIA',
    context: 'Cinco años de expansiones (`Gibraltar`, `Aeropuerto`, `Islas`, `La Sierra`) y crecimiento a 10 años exigen frescura sin perder raíces.',
    decision: 'Toda expansión debe mantener >=80% de timbres/armonía de la paleta fundacional y limitar <=20% a innovaciones sonoras propias del nuevo bioma.',
    brandProtectionImpact: 'Previene la deriva estética (`aesthetic drift`) entre el Año 0 y el Año 10.',
    crossBibleAlignment: 'Live Ops v1.2.5 · PE-NB-1.0 (NB-47) · PE-AU-1.0 (AU-48)',
    relatedChapters: [43, 44, 46],
  },
  {
    id: 'adr_sim_008',
    title: 'ADR-SIM-008 · Prohibición de Música Triunfalista en Victoria, Derrota y Antagonistas',
    status: 'APROBADA',
    context: 'Las fanfarrias deportivas o temas de "villano diabólico" simplifican un conflicto humano maduro.',
    decision: 'Sostener victorias sobrias con aire real, derrotas dignas en gravedad oceánica y antagonistas retratados por control espacial y ambigüedad moral.',
    brandProtectionImpact: 'Unifica el tono adulto entre guion (`NB`), iluminación (`AB`) y sonido (`AU`/`SIM`).',
    crossBibleAlignment: 'PE-NB-1.0 (NB-02, NB-18) · PE-AB-1.0 (AB-01)',
    relatedChapters: [17, 37, 38, 39],
  },
];

export const SONIC_GLOSSARY: readonly SonicGlossaryTerm[] = [
  {
    id: 'sim_gl_01',
    term: 'Prueba Ciega de Cinco Minutos',
    pillar: 'Marca y Gobernanza',
    definition: 'Criterio maestro de aprobación donde cualquier evaluador debe identificar universo, bioma, clima y tensión de PROJECT ESTRECHO escuchando 5 minutos sin pantalla.',
    relatedChapters: [1, 11, 46],
  },
  {
    id: 'sim_gl_02',
    term: 'Trinidad Sonora del Estrecho',
    pillar: 'ADN y Timbre',
    definition: 'Núcleo estético formado por Sal/Mar vivo, Hierro/Uso portuario y Cuerda/Aliento humano; base obligatoria de toda pieza de marca.',
    relatedChapters: [1, 5, 43],
  },
  {
    id: 'sim_gl_03',
    term: 'Patina Salina',
    pillar: 'ADN y Timbre',
    definition: 'Cualidad táctil de desgaste realista en materiales, motores y madera expuestos al aire marino, opuesta al brillo limpio sintético de estudio.',
    relatedChapters: [1, 4, 29, 30],
  },
  {
    id: 'sim_gl_04',
    term: 'Mnemónico VHF-Dórico',
    pillar: 'Marca y Gobernanza',
    definition: 'Firma sonora oficial de 3.2–4.0s formada por portadora analógica 144.8 MHz, intervalo modal Re–La–Fa–Mi en guitarra española apagada y ola distante.',
    relatedChapters: [3, 10, 50],
  },
  {
    id: 'sim_gl_05',
    term: 'Paleta 60-30-10 Acústica',
    pillar: 'ADN y Timbre',
    definition: 'Proporción de foco expresivo paralela a la Art Bible: 60% paisaje orgánico/foley, 30% arquitectura acústica/radio y 10% acento musical/combate.',
    relatedChapters: [5, 42, 47],
  },
  {
    id: 'sim_gl_06',
    term: 'Silencio Vivo',
    pillar: 'Psicología y Silencio',
    definition: 'Ausencia deliberada de música y ruido accesorio sostenida por un hilo físico de realidad (aliento, aire, marea lejana); jamás mutismo muerto.',
    relatedChapters: [35, 37, 40],
  },
  {
    id: 'sim_gl_07',
    term: 'Silencio Ecológico',
    pillar: 'Psicología y Silencio',
    definition: 'Retirada repentina de cantos de aves e insectos en el campo que anuncia peligro físico inminente antes del contacto directo.',
    relatedChapters: [25, 34, 40],
  },
  {
    id: 'sim_gl_08',
    term: 'Antesala de Peligro',
    pillar: 'Psicología y Silencio',
    definition: 'Conjunto honesto de microseñales del entorno (grava, madera, radio cortada, silencio animal) que preceden a una amenaza sin recurrir a sustos falsos.',
    relatedChapters: [34, 41],
  },
  {
    id: 'sim_gl_09',
    term: 'Contrapunto Faccional',
    pillar: 'Paisaje y Espacio',
    definition: 'Choque audible entre materiales y timbres propios de dos facciones distintas (ej. madera de la Cofradía vs acero de la Guardia) que narra conflicto sin texto.',
    relatedChapters: [15, 42],
  },
  {
    id: 'sim_gl_10',
    term: 'Tamaño Audible de Interior',
    pillar: 'Paisaje y Espacio',
    definition: 'Cualidad por la que lona, madera, cal doméstica, chapa industrial y roca caliza revelan dimensiones y seguridad psicológica de un espacio cerrado.',
    relatedChapters: [14, 27, 28],
  },
  {
    id: 'sim_gl_11',
    term: 'Regla 80/20 de Evolución',
    pillar: 'Marca y Gobernanza',
    definition: 'Norma de longevidad que obliga a toda expansión anual a conservar al menos un 80% de timbres del canon original admitiendo hasta un 20% de matiz inédito.',
    relatedChapters: [43, 44],
  },
  {
    id: 'sim_gl_12',
    term: 'Aesthetic Drift (Deriva Estética)',
    pillar: 'Marca y Gobernanza',
    definition: 'Pérdida gradual de personalidad sonora a lo largo de años de parches y equipos distintos cuando no existen vetos claros ni Bóveda de Referencia.',
    relatedChapters: [45, 46, 48],
  },
];
