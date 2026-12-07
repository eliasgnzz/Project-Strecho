import {
  NarrativeBibleChapter,
  NarrativeDecisionRecord,
  NarrativeGlossaryTerm,
  NarrativeNamingConvention,
} from './types';

export const NB_CHAPTERS_PART_4: readonly NarrativeBibleChapter[] = [
  {
    id: 'nb_46',
    number: 46,
    code: 'NB-46',
    partId: 'nb_part_9_governance',
    title: 'Riesgos narrativos y mitigación',
    ownerRole: 'Narrative Director & QA Narrative Lead',
    narrativeIntent:
      'Detectar proactivamente los riesgos literarios, estructurales, culturales y de producción que podrían fracturar la credibilidad de PROJECT ESTRECHO durante 5+ años de servicio en vivo y establecer protocolos de mitigación ejecutables.',
    objectives: [
      'Prevenir 6 riesgos críticos: 1) Disonancia ludonarrativa por economía/Live Ops; 2) Paradojas de estado entre multijugador cooperativo y campaña individual; 3) Contradicciones de fechas/muertes de personajes entre expansiones anuales; 4) Fatiga de lectura o diálogos largos en móviles; 5) Sensibilidad geopolítica o confusión con hechos reales; 6) Desconexión tonal por cosméticos o eventos estacionales.',
    ],
    mandatoryRules: [
      'Cualquier guion nuevo o expansión pasa por revisión cruzada con el registro histórico del canon y matriz de estados posibles antes de grabarse VO.',
      'Prohibido introducir deus ex machina o resurrecciones injustificadas de personajes muertos por elección del jugador.',
    ],
    qualityStandards: [
      'Revisión quincenal de consistencia del canon ("Canon Lint") mediante herramientas internas en `Estrecho.Tools` (`TB-39`).',
    ],
    practicalExamples: [
      'Ante el riesgo de que un jugador mate o deponga a un líder en Año 0 y luego aparezca una misión de Año 2 que lo asume vivo, el equipo diseña desde origen "Sucesores Designados" (ej. Clara Ríos sustituye a Varga si éste cae) manteniendo intactas las mecánicas.',
    ],
    gameplayImpact:
      'Evita bloqueos de misiones, rupturas de inmersión y desconexiones emocionales (`GDB-26`, `GDB-42`).',
    technicalImpact:
      'Requiere cobertura de tests de grafo narrativo para todas las ramas y sucesores en `QuestManager` (`TB-18`, `TB-42`).',
    artisticImpact:
      'Alinea tono visual y estacional junto a `AB-48` (Riesgos artísticos).',
    gdbRelation: 'Complementa la matriz de riesgos de diseño de `GDB-42`.',
    tbRelation: 'Respaldado por pruebas automatizadas de flujo y fallback en `TB-42`, `TB-44` y `TB-48`.',
    abRelation: 'Paralelo directo al control de tono y riesgos de `AB-48`.',
    gdbDependencies: ['GDB-26', 'GDB-42'],
    tbDependencies: ['TB-18', 'TB-39', 'TB-42', 'TB-48'],
    abDependencies: ['AB-48'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'QA Bible'],
    risks:
      'Acumulación de ramas combinatorias imposibles de mantener o grabar doblaje para 10 variantes de la misma escena.',
    approvalCriteria: [
      'Validación del árbol de estados con máximo 2–3 ramas mayores convergentes por acto y aprobación del Comité de Revisión.',
    ],
    crossReferences: ['NB-34', 'NB-45', 'NB-47', 'NB-48'],
  },
  {
    id: 'nb_47',
    number: 47,
    code: 'NB-47',
    partId: 'nb_part_9_governance',
    title: 'Evolución narrativa durante cinco años de Live Operations',
    ownerRole: 'Narrative Director & Live Ops Narrative Lead',
    narrativeIntent:
      'Trazar el arco histórico vivo del Estrecho a lo largo de cinco años reales de operación (`Live Ops v1.2.5`), permitiendo que el territorio sane parcialmente, aparezcan nuevas tensiones continentales y la comunidad sienta que su presencia moldea la historia.',
    objectives: [
      'Año 1 (Consolidación + Gibraltar): Asentamiento de la Carta de Navegación (`M-44`/`M-50`), apertura total de los túneles del Peñón y verdad pública sobre el incidente de 2023.',
      'Año 2 (Aeropuerto): Lucha por reactivar el enlace aéreo médico/comercial con el continente, choque entre el Consorcio del Dr. Galván y las flotas de Nueva Ceuta.',
      'Año 3 (Islas del Estrecho): Expansión marítima profunda, hallazgo de estaciones oceanográficas antiguas, conflicto entre corsarios independientes y la Cofradía.',
      'Año 4 (La Sierra): Negociación por el agua limpia y energía hidroeléctrica con los Hijos de la Sierra mientras nuevas variantes de esporas de altura obligan a cooperar entre orillas.',
      'Año 5+ (Nueva Era del Estrecho): Transición de supervivencia desesperada hacia reconstrucción madura de una ciudad-estado marítima abierta con memoria viva de todo lo ocurrido.',
    ],
    mandatoryRules: [
      'Toda evolución anual respeta la integridad de los jugadores nuevos que empiezan en Año 0: la campaña base "Las Voces del Estrecho" sigue íntegra y las expansiones/temporadas actúan como capas cronológicas posteriores comprensibles.',
    ],
    qualityStandards: [
      'Biblia Estacional de 1 año vista revisada con 6 meses de margen junto a `LiveOpsManager` (`TB-38`) y `AB-49`.',
    ],
    practicalExamples: [
      'En Año 3, los boletines de Radio Libre Nueva Ceuta mencionan explícitamente los nuevos faros insulares encendidos y cómo los veteranos ayudaron a levantar el Muelle 4 años atrás.',
    ],
    gameplayImpact:
      'Mantiene significado fresco para misiones semanales, eventos mundiales y nuevas regiones (`GDB-37`, `GDB-38`, `GDB-39`, `GDB-40`).',
    technicalImpact:
      'Soporte de capas cronológicas y extensiones en `DataManager`, `QuestManager` y `LiveOpsManager` (`TB-38`, `TB-46`, `TB-49`).',
    artisticImpact:
      'Espejo exacto de la evolución visual de 5 años documentada en `AB-49`.',
    gdbRelation: 'Ancla narrativa del roadmap de `GDB-38`, `GDB-39` y `GDB-40`.',
    tbRelation: 'Ejecutado sobre arquitectura modular de `TB-38`, `TB-46` y `TB-49`.',
    abRelation: 'Sincronizado año por año con `AB-49`.',
    gdbDependencies: ['GDB-37', 'GDB-38', 'GDB-39', 'GDB-40'],
    tbDependencies: ['TB-38', 'TB-46', 'TB-49'],
    abDependencies: ['AB-49'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'Business Bible', 'PE-AB-1.0', 'PE-TB-1.0'],
    risks: 'Riesgo: que los jugadores nuevos de Año 3 se sientan perdidos al llegar a un mundo avanzado. Mitigación: campaña base preservada íntegra + capas temporales progresivas.',
    approvalCriteria: [
      'Plan de 5 años aprobado conjuntamente por Narrative, Live Ops, Art (`AB-49`) y Tech (`TB-49`).',
    ],
    crossReferences: ['NB-06', 'NB-37', 'NB-38', 'NB-39'],
  },
  {
    id: 'nb_48',
    number: 48,
    code: 'NB-48',
    partId: 'nb_part_9_governance',
    title: 'Registro de decisiones narrativas (ADR)',
    ownerRole: 'Narrative Director & Creative Director',
    narrativeIntent:
      'Documentar formalmente las decisiones estructurales e irreversibles de worldbuilding, canon y arquitectura narrativa (`ADR-NAR-001` a `ADR-NAR-008`), explicando qué alternativas se descartaron y por qué.',
    objectives: [
      'Proteger la coherencia a largo plazo frente a cambios de personal o presiones comerciales pasajeras.',
      'Dejar rastro auditable de cómo cada decisión narrativa satisface la Norma Permanente de PROJECT ESTRECHO.',
    ],
    mandatoryRules: [
      'Ningún principio fijado en un `ADR-NAR` con estado `OBLIGATORIA` puede alterarse sin votación unánime del Comité de Revisión de Biblias y actualización de las Biblias afectadas.',
    ],
    qualityStandards: [
      'Cada ADR incluye Contexto, Decisión, Consecuencias Narrativas y Alineación explícita con GDB/TB/AB.',
    ],
    practicalExamples: [
      '`ADR-NAR-002` fija la coexistencia de 3 facciones base en `DataManager` con 4 facciones civiles/de expansión adicionales para evitar romper compatibilidad de guardados o reputación existente.',
    ],
    gameplayImpact:
      'Asegura reglas estables de campaña, multijugador y reputación sin reinicios traumáticos de progreso.',
    technicalImpact:
      'Sincronizado con `ADR-001..008` de Technical Bible y `ADR-ART-001..008` de Art Bible.',
    artisticImpact:
      'Blinda la contención realista y coherencia estética de personajes y locaciones.',
    gdbRelation: 'Asegura cumplimiento continuo de `GDB-01`, `GDB-02` y `GDB-44`.',
    tbRelation: 'Alineado con `TB-47` y `TB-50`.',
    abRelation: 'Converge con `AB-50` (`ADR-ART-008`).',
    gdbDependencies: ['GDB-01', 'GDB-02', 'GDB-44'],
    tbDependencies: ['TB-47', 'TB-50'],
    abDependencies: ['AB-50'],
    affectedBiblesOnChange: ['Todas las Biblias (Comité de Revisión)'],
    risks: 'Riesgo: erosión de pilares narrativos tras rotación de equipo o presión de calendario. Mitigación: bloqueo de cambios sobre ADRs `OBLIGATORIA` salvo voto unánime de Comité.',
    approvalCriteria: [
      'Los 8 `ADR-NAR` firmados y archivados bajo trazabilidad con `PE-GDB`, `PE-TB` y `PE-AB`.',
    ],
    crossReferences: ['NB-01', 'NB-49', 'NB-50'],
  },
  {
    id: 'nb_49',
    number: 49,
    code: 'NB-49',
    partId: 'nb_part_9_governance',
    title: 'Matriz de trazabilidad con las demás Biblias',
    ownerRole: 'Narrative Director & Comité de Revisión de Biblias',
    narrativeIntent:
      'Garantizar la trazabilidad total y transparente de cada capítulo de la Narrative Bible (`NB-01` a `NB-50`) hacia `Game Design Bible 1.0`, `Technical Bible 1.0` y `Art Bible 1.0`, cumpliendo la normativa vinculante del Comité de Revisión de Biblias.',
    objectives: [
      'Permitir que ante cualquier cambio en diseño, código, arte o guion se identifique en segundos qué capítulos y documentos deben revisarse en paralelo.',
      'Demostrar formalmente cero contradicciones entre los cuatro documentos maestros del estudio.',
    ],
    mandatoryRules: [
      'Regla de Comité: ninguna revisión narrativa se aprueba sin comprobar sus columnas `GDB`, `TB`, `AB` y `Biblias Afectadas`.',
    ],
    qualityStandards: [
      'Cobertura del 100% sobre los 50 capítulos de `PE-NB-1.0` consultable en la pestaña "Trazabilidad y Comité" y en `/NARRATIVE_BIBLE.md`.',
    ],
    practicalExamples: [
      'Si en Año 2 se modifica la frecuencia de `Temporal de Levante` en `WeatherManager`, la matriz señala inmediatamente revisar `NB-12`, `NB-24`, `NB-30` (Radio) y `NB-37` (Eventos).',
    ],
    gameplayImpact:
      'Evita bugs de diseño donde una misión pide mecánicas imposibles o contradice la economía real.',
    technicalImpact:
      'Mantiene contratos de eventos e IDs de `DataManager` íntegros (`TB-15`, `TB-50`).',
    artisticImpact:
      'Mantiene sincronizada la evolución estética y narrativa entre `PE-AB-1.0` y `PE-NB-1.0`.',
    gdbRelation: 'Enlace directo con `CROSS_BIBLE_MATRIX` en `GDB-44`.',
    tbRelation: 'Alineado con `TB-50`.',
    abRelation: 'Refleja la gobernanza de `AB-50`.',
    gdbDependencies: ['GDB-44'],
    tbDependencies: ['TB-50'],
    abDependencies: ['AB-50'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Riesgo: cambios silenciosos en mecánicas o estética sin actualizar la narrativa afectada. Mitigación: checklist obligatoria del Comité de Revisión en cada hito.',
    approvalCriteria: [
      'Matriz de 50 capítulos 100% poblada con referencias verificadas a `GDB`, `TB` y `AB`.',
    ],
    crossReferences: ['NB-48', 'NB-50'],
  },
  {
    id: 'nb_50',
    number: 50,
    code: 'NB-50',
    partId: 'nb_part_9_governance',
    title: 'Apéndices, glosario narrativo y referencias cruzadas',
    ownerRole: 'Lead Writer & Lore Editor',
    narrativeIntent:
      'Consolidar en un apéndice operativo las convenciones oficiales de nomenclatura narrativa (`QST_`, `DLG_`, `LORE_`, `RAD_`, `VO_`, `CUT_`), el glosario de términos del universo y las normas permanentes para preservar la coherencia narrativa durante toda la vida de PROJECT ESTRECHO.',
    objectives: [
      'Servir como herramienta diaria de onboarding y revisión para escritores, traductores, actores, diseñadores de misiones y QA narrativo.',
      'Reafirmar la norma permanente del proyecto como brújula creativa definitiva.',
    ],
    mandatoryRules: [
      'Todo archivo de guion, grabación o lore integrado en Unity o `DataManager` debe respetar los prefijos oficiales de `NARRATIVE_NAMING_CONVENTIONS`.',
      'La tabla `narrative_bible` registrada en `DataManager` y `/NARRATIVE_BIBLE.md` forman la fuente única de verdad del estudio.',
    ],
    qualityStandards: [
      'Sincronización automatizada 1:1 entre código TypeScript, visor in-app y Markdown exportado.',
    ],
    practicalExamples: [
      'Una nueva emisión radiofónica de Año 1 se registra como `RAD_Ceuta_M20_Aftermath_01`, referenciando el flag de `M-20` y respetando el límite de 25 segundos de locución.',
    ],
    gameplayImpact:
      'Facilita pruebas de cobertura narrativa, localización rápida y mantenibilidad sin errores de ID.',
    technicalImpact:
      'Se integra en el Build Pipeline y validadores de `TB-39` y `TB-15`.',
    artisticImpact:
      'Garantiza uniformidad tipográfica y de subtítulos con `AB-37` y `AB-39`.',
    gdbRelation: 'Cierre maestro análogo a `GDB-44`.',
    tbRelation: 'Integrado con `TB-07`, `TB-15`, `TB-39` y `TB-50`.',
    abRelation: 'Complementa `AB-50` y `ART_NAMING_CONVENTIONS`.',
    gdbDependencies: ['GDB-01', 'GDB-44'],
    tbDependencies: ['TB-07', 'TB-15', 'TB-39', 'TB-50'],
    abDependencies: ['AB-39', 'AB-50'],
    affectedBiblesOnChange: ['Todas las Biblias (Comité de Revisión)'],
    risks: 'Riesgo: divergencia entre archivos exportados, Unity y visor documental interno. Mitigación: generación determinista de `/NARRATIVE_BIBLE.md` desde la fuente única TS.',
    approvalCriteria: [
      'Cobertura íntegra de nomenclatura (`NARRATIVE_NAMING_CONVENTIONS`), glosario y registro en `DataManager`.',
    ],
    crossReferences: ['NB-01', 'NB-48', 'NB-49'],
  },
];

export const NARRATIVE_DECISION_RECORDS: readonly NarrativeDecisionRecord[] = [
  {
    id: 'ADR-NAR-001',
    title: 'Norma Narrativa Permanente de Simbiosis Historia-Gameplay',
    status: 'OBLIGATORIA',
    context:
      'En juegos de mundo abierto persistente, la campaña suele percibirse como un túnel desconectado del sandbox de supervivencia.',
    decision:
      'Adoptar como regla vinculante: "La historia nunca existe solo para justificar el gameplay; el gameplay y el mundo existen para reforzar la historia, y la historia existe para dar significado a cada acción del jugador."',
    narrativeConsequences:
      'Toda mecánica (supervivencia, economía, clima, barcos, construcción) alimenta conflictos dramáticos y decisiones con consecuencias tangibles.',
    bibleAlignment: 'GDB-01, GDB-02 · TB-10, TB-18 · AB-01, AB-04',
    relatedChapters: [1, 2, 21, 45],
  },
  {
    id: 'ADR-NAR-002',
    title: 'Arquitectura de 7 Facciones sin Ruptura del Núcleo de 3 Facciones Base',
    status: 'OBLIGATORIA',
    context:
      'La campaña completa y las 4 expansiones demandan riqueza política regional (Nueva Ceuta, Peñón, Aeropuerto, Sierra), mientras `DataManager` y `GDB-25` operan sobre las 3 facciones centrales.',
    decision:
      'Mantener `Hermandad del Faro`, `Guardia del Estrecho` y `Cartel de la Bruma` como pilares ejecutivos de reputación en el juego base e incorporar las 4 facciones civiles/expansión (`Cofradía`, `Consorcio`, `Vigilantes`, `Hijos de la Sierra`) mediante extensión modular progresiva.',
    narrativeConsequences:
      'Ecosistema político profundo y adulto sin romper esquemas de guardado ni contratos de `FactionEconomyManager`.',
    bibleAlignment: 'GDB-25, GDB-40 · TB-15, TB-20, TB-46 · AB-28',
    relatedChapters: [13, 14, 33, 39],
  },
  {
    id: 'ADR-NAR-003',
    title: 'Origen Científico-Logístico de la Crisis y Contención Tonal Realista',
    status: 'OBLIGATORIA',
    context:
      'Las historias de infectados caen con facilidad en clichés mágicos, zombis espaciales o destrucción planetaria absurda.',
    decision:
      'Establecer la "Espora Salina del Estrecho" como patógeno marino-neurológico de dispersión localizada en la bruma y cuarentena geopolítica del corredor.',
    narrativeConsequences:
      'Explica verosímilmente la presencia de faros, bloqueos navales, vacunas, mascarillas, radios estatales (`144.8 MHz`) y conflicto por evacuación.',
    bibleAlignment: 'GDB-01, GDB-11, GDB-20 · TB-15 · AB-01, AB-08',
    relatedChapters: [5, 6, 7, 12],
  },
  {
    id: 'ADR-NAR-004',
    title: 'Realismo Geopolítico Ficticio Sin Copia Literal de Enclaves Reales',
    status: 'OBLIGATORIA',
    context:
      'El Estrecho real posee sensibilidades históricas y administrativas reales; copiar nombres reales de cargos o bases causaría problemas legales y tonales.',
    decision:
      'Construir una geografía cultural auténtica e inspirada ("Nueva Ceuta", "Puerto Bahía", "Territorio Franco del Peñón", "Cabo Negro") conservando la cultura marítima mediterránea sin calco documental.',
    narrativeConsequences:
      'Máxima identidad propia, respeto cultural y libertad creativa para evolucionar el mapa durante 5+ años.',
    bibleAlignment: 'GDB-08 · AB-04, AB-13, AB-14, AB-15',
    relatedChapters: [8, 9, 10, 11],
  },
  {
    id: 'ADR-NAR-005',
    title: 'Ambigüedad Moral Estructural y Regla Anti-Maniqueísmo',
    status: 'OBLIGATORIA',
    context:
      'Los villanos planos reducen la rejugabilidad y aburren en mundos abiertos largos.',
    decision:
      'Prohibir antagonistas malvados gratuitos o aliados perfectos; todo líder (`Varga`, `Darío`, `Galván`, `Elena`) combina virtud real y defecto trágico.',
    narrativeConsequences:
      'Dilemas genuinos en las 50 misiones principales donde distintas facciones ofrecen argumentos válidos.',
    bibleAlignment: 'GDB-25, GDB-26, GDB-37 · AB-28',
    relatedChapters: [2, 17, 19, 22, 34],
  },
  {
    id: 'ADR-NAR-006',
    title: 'Campaña de 50 Misiones en 5 Actos compatibles con Exploración Libre y Co-op',
    status: 'APROBADA',
    context:
      'Las misiones lineales rígidas chocan con la libertad sandbox y las sesiones cooperativas multiplataforma.',
    decision:
      'Diseñar las 50 misiones de "Las Voces del Estrecho" como objetivos abiertos con reconocimiento de exploración previa ("Sequence Break Friendly"), ventanas de respiro entre Actos y votación cooperativa no intrusiva.',
    narrativeConsequences:
      'Progresión fluida tanto en solitario como en escuadras PC/Tablet/Móvil sin soft-locks ni pérdida de ritmo.',
    bibleAlignment: 'GDB-02, GDB-26, GDB-30 · TB-18, TB-32 · AB-37',
    relatedChapters: [21, 22, 35, 44, 45],
  },
  {
    id: 'ADR-NAR-007',
    title: 'Narrativa Ambiental, Radio Viva (144.8 MHz) y Grabaciones Sin Pausa',
    status: 'APROBADA',
    context:
      'Detener al jugador cada cinco minutos para leer textos largos destruye el ritmo en móviles y multijugador.',
    decision:
      'Priorizar viñetas físicas en el entorno, emisiones dinámicas de radio reactivas al estado del mundo y grabaciones reproducibles en movimiento, limitando documentos escritos a <= 240 palabras.',
    narrativeConsequences:
      'Inmersión continua en trayectos terrestres y marítimos con alto retorno informativo por explorar.',
    bibleAlignment: 'GDB-09, GDB-33, GDB-34 · TB-10, TB-31 · AB-11, AB-39',
    relatedChapters: [26, 28, 29, 30, 40],
  },
  {
    id: 'ADR-NAR-008',
    title: 'Gobernanza del Canon por Comité de Revisión de Biblias',
    status: 'OBLIGATORIA',
    context:
      'Las expansiones anuales y rotaciones Live Ops pueden contradecir la historia base o la economía si cada equipo escribe por su cuenta.',
    decision:
      'Someter toda adición de canon, muerte de NPC o evento estacional al Comité de Revisión de Biblias verificando trazabilidad hacia `GDB`, `TB` y `AB`.',
    narrativeConsequences:
      'Universo sólido, coherente y escalable a lo largo de 5+ años de servicio en vivo.',
    bibleAlignment: 'GDB-44 · TB-46, TB-50 · AB-50 (ADR-ART-008)',
    relatedChapters: [46, 47, 48, 49, 50],
  },
];

export const NARRATIVE_NAMING_CONVENTIONS: readonly NarrativeNamingConvention[] = [
  {
    prefix: 'QST_',
    assetType: 'Misión Principal o Secundaria / Expansión',
    pattern: 'QST_<ActoORegion>_<Numero>_<NombreCorto>',
    example: 'QST_Act1_M05_OjoCaboNegro',
    folderPath: 'Assets/Estrecho/Narrative/Quests/',
  },
  {
    prefix: 'DLG_',
    assetType: 'Grafo o Tabla de Diálogo Interactivo',
    pattern: 'DLG_<Personaje>_<Contexto>',
    example: 'DLG_ElenaSoria_Act1_Vigia',
    folderPath: 'Assets/Estrecho/Narrative/Dialogues/',
  },
  {
    prefix: 'LORE_',
    assetType: 'Documento Coleccionable / Archivo de Códice',
    pattern: 'LORE_<Region>_<Num>_<Tema>',
    example: 'LORE_PuertoBahia_012_ManifiestoMuelle4',
    folderPath: 'Assets/Estrecho/Narrative/Lore/',
  },
  {
    prefix: 'RAD_',
    assetType: 'Boletín de Emisora de Radio Dinámica',
    pattern: 'RAD_<Emisora>_<Trigger>_<Num>',
    example: 'RAD_RadioLibreCeuta_M20Energia_01',
    folderPath: 'Assets/Estrecho/Narrative/Radio/',
  },
  {
    prefix: 'AUD_',
    assetType: 'Grabación Coleccionable (Dictáfono / Caja Negra)',
    pattern: 'AUD_<Region>_<Num>_<Titulo>',
    example: 'AUD_Estrecho_004_UltimaLlamadaFerry',
    folderPath: 'Assets/Estrecho/Narrative/Recordings/',
  },
  {
    prefix: 'VO_',
    assetType: 'Archivo de Voz Grabada (Voice-Over)',
    pattern: 'VO_<Idioma>_<Personaje>_<Contexto>_<LineId>',
    example: 'VO_ES_Varga_M28_FolderClose_04',
    folderPath: 'Assets/Estrecho/Audio/VO/',
  },
  {
    prefix: 'CUT_',
    assetType: 'Secuencia Cinematográfica en Motor (Timeline)',
    pattern: 'CUT_<Acto>_<Mision>_<Escena>',
    example: 'CUT_Act4_M40_CumbreTransmisor',
    folderPath: 'Assets/Estrecho/Narrative/Cinematics/',
  },
  {
    prefix: 'NEWS_',
    assetType: 'Noticia de Tablón / Boletín Live Ops',
    pattern: 'NEWS_<TemporadaOEvento>_<Num>',
    example: 'NEWS_FestivalPuerto_002',
    folderPath: 'Assets/Estrecho/Narrative/WorldNews/',
  },
];

export const NARRATIVE_GLOSSARY: readonly NarrativeGlossaryTerm[] = [
  {
    id: 'ng_01',
    term: 'Día Cero (Junio 2024)',
    category: 'Cronología / Canon',
    definition:
      'Fecha del colapso del transbordador "Estrella del Sur" en el Estrecho, el sellado de los búnkeres norte por la Guardia y el cierre oficial de comunicaciones civiles.',
    relatedChapters: [6, 7, 12],
  },
  {
    id: 'ng_02',
    term: 'Espora Salina del Estrecho',
    category: 'Ciencia / Universo',
    definition:
      'Patógeno fúngico-neurológico transportado por la bruma salina tras un dragado profundo y accidente logístico, causante de hipersensibilidad acústica en "Los Afectados".',
    relatedChapters: [7, 21, 27],
  },
  {
    id: 'ng_03',
    term: 'Frecuencia 144.8 MHz',
    category: 'Trama Principal',
    definition:
      'Portadora de radio encriptada que da origen al arco central "Las Voces del Estrecho", conectando el Faro de Cabo Negro, el Peñón y el Aeropuerto Costero.',
    relatedChapters: [6, 21, 30],
  },
  {
    id: 'ng_04',
    term: 'Protocolo Ceniza',
    category: 'Secreto de Estado',
    definition:
      'Directiva de contingencia descubierta en el Acto IV mediante la cual fuerzas externas planean esterilizar los puertos del Estrecho salvo prueba verificable de contención médica.',
    relatedChapters: [21, 22, 27],
  },
  {
    id: 'ng_05',
    term: 'Carta de Navegación (Consejo de las Siete Banderas)',
    category: 'Política del Universo',
    definition:
      'Acuerdo histórico redactado al cierre del Acto V entre las facciones supervivientes para regular pasos, comercio marítimo y defensa compartida.',
    relatedChapters: [13, 22, 47],
  },
  {
    id: 'ng_06',
    term: 'Norma Narrativa Permanente',
    category: 'Dirección Narrativa',
    definition:
      'Principio irrenunciable: la historia nunca justifica mecánicas vacías, sino que gameplay, mundo e historia forman un bucle recíproco de significado.',
    relatedChapters: [1, 45, 50],
  },
  {
    id: 'ng_07',
    term: 'Ventana de Respiro entre Actos',
    category: 'Ritmo Narrativo',
    definition:
      'Pausa narrativa justificada tras cada clímax de Acto (`M-10`, `M-20`, `M-30`, `M-40`) para explorar, comerciar y vivir el mundo abierto sin disonancia ludonarrativa.',
    relatedChapters: [44, 45],
  },
  {
    id: 'ng_08',
    term: 'Sucesores Designados',
    category: 'Continuidad / Coherencia',
    definition:
      'Sistema mediante el cual todo líder de facción que puede caer o ser depuesto por decisión del jugador cuenta con un sucesor definido para futuras expansiones.',
    relatedChapters: [19, 34, 46],
  },
  {
    id: 'ng_09',
    term: 'Sequence Break Friendly',
    category: 'Diseño de Misiones',
    definition:
      'Arquitectura narrativa tolerante que reconoce si el jugador exploró una ubicación o halló un objeto clave antes de aceptar formalmente la misión.',
    relatedChapters: [22, 45],
  },
  {
    id: 'ng_10',
    term: 'Viñeta Ambiental ("El Entorno Narra")',
    category: 'Worldbuilding',
    definition:
      'Composición deliberada de objetos, daños y señales en el escenario capaz de contar una historia humana completa sin textos ni diálogos.',
    relatedChapters: [2, 26, 27],
  },
];
