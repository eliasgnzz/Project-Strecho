import { TechBibleChapter } from './types';

export const TB_CHAPTERS_PART_2: readonly TechBibleChapter[] = [
  {
    id: 'tb_13',
    number: 13,
    code: 'TB-13',
    partId: 'tb_part_3_world_data',
    title: 'Gestión de memoria',
    ownerRole: 'Performance & Engine Architect',
    objective:
      'Garantizar cero crashes por Out-Of-Memory (OOM) en iOS/Android y eliminar tirones por recolección de basura (GC Spikes) en el bucle de 60 FPS en todas las plataformas.',
    architecture:
      'Presupuestos de memoria particionados por plataforma + Object Pooling obligatorio para entidades dinámicas + Memoria Nativa (`NativeArray` / `Allocator.TempJob` / `Persistent`) en algoritmos calientes.',
    responsibilities: [
      'Controlar estrictamente el uso de Heap administrado (C# Managed) para evitar invocaciones de Garbage Collector durante combate o conducción.',
      'Gestionar conteo de referencias en Addressables para texturas, mallas de vehículos, audio e ítems de Eventos Mundiales.',
      'Mantener pools pre-alocados para proyectiles, partículas de impacto, casquillos, drops de botín, infectados y mensajes de red.',
    ],
    dependencies: ['TB-03', 'TB-12', 'TB-30'],
    dataFlow:
      'Inicio de sesión -> Reserva inicial de Pools -> Ciclo de juego (alquiler y devolución sin `new` ni `Instantiate`/`Destroy`) -> Cambio de región -> Liberación controlada.',
    mandatoryRules: [
      'Cero asignaciones por frame (`0 bytes/frame` objetivo) dentro de `AIManager.Update`, `CombatManager.Update` y renderizado HUD.',
      'Prohibido utilizar `Instantiate()` y `Destroy()` en tiempo de juego para balas, sangre, humo, audio sources o enemigos comunes.',
      'Texturas UI y de entorno deben configurarse con Streaming Mipmaps activo en móviles y PC.',
    ],
    implementationStandards: [
      'Uso de `UnityEngine.Pool.ObjectPool<T>` o `NativeList` reutilizable con capacidad reservada al arrancar.',
      'Strings dinámicos de HUD (`HP`, `XP`, `CR`, coordenadas) formateados mediante `StringBuilder` reutilizado o actualización condicionada a cambio real de dígito.',
    ],
    bestPractices: [
      'Ejecutar `GarbageCollector.GCMode = Manual` durante combates intensos o conducción rápida si el perfilado muestra pausas > 2 ms, ejecutando recolección incremental en momentos de calma.',
    ],
    commonMistakes: [
      'Capturar variables en lambdas/delegados o usar LINQ (`.Where().ToList()`) dentro de `Update()` o `FixedUpdate()`.',
      'Olvidar liberar `Addressables.Release(handle)` al descargar un evento estacional o chunk.',
    ],
    advantages: [
      'Frametime plano (sin micro-stutters), sesiones largas estables en iPhones/tablets de 3–4 GB RAM y menor consumo de batería.',
    ],
    limitations: [
      'Requiere calcular tamaños iniciales de pools y diseñar resets limpios para objetos reciclados.',
    ],
    impactOnOtherAreas:
      'Arte debe respetar presupuestos de atlas de texturas; UI debe evitar re-maquetados costosos (`LayoutRebuilder`) cada fotograma.',
    maintenanceCriteria:
      'Snapshot semanal de `Unity Memory Profiler` comparando línea base entre versiones.',
    practicalExample:
      'Cuando una torreta dispara contra 12 Corredores bajo lluvia, los 120 proyectiles, fogonazos y partículas de impacto reutilizan slots pre-alocados sin generar un solo kilobyte de basura administrada.',
    technicalRisks:
      'Fugas silenciosas por eventos no desuscritos o texturas render-target huérfanas tras abrir repetidamente el mapa táctico.',
    mitigationStrategies:
      'Tests automatizados de humo que abren/cierran todos los paneles 100 veces y entran/salen de 20 chunks verificando que la RAM regrese al umbral base.',
    gdbRelations: ['GDB-03', 'GDB-24'],
    crossReferences: ['TB-03', 'TB-10', 'TB-12', 'TB-30'],
  },
  {
    id: 'tb_14',
    number: 14,
    code: 'TB-14',
    partId: 'tb_part_3_world_data',
    title: 'Sistema de guardado y persistencia',
    ownerRole: 'Persistence & Backend Architect',
    objective:
      'Asegurar integridad absoluta del progreso del jugador y del estado del mundo entre sesiones, múltiples ranuras y dispositivos (PC <-> Tablet <-> Móvil) mediante contratos versionados.',
    architecture:
      '`SaveManager` agnóstico que coordina participantes `ISaveable<TState>` (`DayNight`, `Weather`, `World`, `Inventory`, `Player`, `FactionEconomy`, `Vehicle`, `Building`, `Quest`, `LiveOps`) serializando en bloques independientes versionados con checksum de integridad.',
    diagramAscii:
      '[SaveManager] --captureSaveState()--> [10 Participantes ISaveable]\n       |\n       v (Empaquetado JSON/MessagePack + schemaVersion por bloque + SHA/CRC Checksum)\n[Almacenamiento Dual]\n  ├── Local (Escritura atómica .tmp -> rename + slot_backup)\n  └── Cloud Sync (Resolución determinista de conflictos por timestamp + playTime)',
    responsibilities: [
      'Soportar múltiples ranuras independientes de partida en local y sincronización en nube para juego multiplataforma.',
      'Garantizar retrocompatibilidad migrando automáticamente ranuras antiguas (ej. v0.1 -> v1.1 -> v1.2.5) mediante `restoreSaveState(state, fromVersion)`.',
      'Sanear cualquier campo numérico ausente o corrupto (`NaN`, `Infinity`) durante la deserialización.',
    ],
    dependencies: ['TB-04', 'TB-08', 'TB-34'],
    dataFlow:
      'Guardado -> Recolección de bloques por `saveKey` -> Metadatos (`seed`, `dayCount`, `weather`) -> Checksum -> Escritura atómica -> Evento `save:completed`.',
    mandatoryRules: [
      'Prohibido escribir directamente sobre el archivo de guardado principal: escribir siempre en archivo temporal, validar checksum y reemplazar atómicamente conservando el `.bak` previo.',
      'El estado autoritativo de cuentas online/economía global reside en base de datos del backend; el guardado local offline no puede inyectar ítems o moneda al modo multijugador público.',
    ],
    implementationStandards: [
      'Cada `ISaveable` declara `saveKey` único y `schemaVersion` entero incremental.',
      'Validación defensiva obligatoria (`Number.isFinite` / `float.IsFinite`) en coordenadas, salud y combustible al restaurar.',
    ],
    bestPractices: [
      'Guardar automáticamente en segundo plano al entrar en `ApplicationPause` en iOS/Android o tras hitos clave (misión completada, comercio, salida de refugio).',
    ],
    commonMistakes: [
      'Serializar referencias circulares de objetos gráficos en lugar de DTOs planos (`SaveState`).',
      'Romper partidas existentes al añadir un campo nuevo sin valor por defecto en `restoreSaveState`.',
    ],
    advantages: [
      'Permite añadir nuevos sistemas (`LiveOpsManager`, futuras expansiones) sin invalidar millones de partidas previas.',
    ],
    limitations: [
      'El tamaño total de una ranura de mundo abierto crece con el número de edificios construidos; requiere compresión LZ4/Gzip en disco y nube.',
    ],
    impactOnOtherAreas:
      'QA mantiene un repositorio histórico de saves antiguos (v0.1, v1.0, v1.1) que se cargan automáticamente en CI tras cada cambio de código.',
    maintenanceCriteria:
      'Prohibido eliminar o reutilizar un `saveKey` existente sin migrador explícito.',
    practicalExample:
      'Cuando se cargó una ranura heredada de v0.1 sin coordenadas del jugador ni vehículos, `PlayerManager` y `VehicleManager` detectaron la ausencia de campos, aplicaron posiciones iniciales seguras y evitaron errores de `NaN` en mapa y HUD.',
    technicalRisks:
      'Desincronización entre guardado local en móvil sin cobertura y sesión previa en PC.',
    mitigationStrategies:
      'Detección de divergencia al reconectar mostrando selector claro al usuario ("Nube más reciente" vs "Local más reciente") con respaldo de seguridad de ambos.',
    gdbRelations: ['GDB-03', 'GDB-37', 'GDB-42'],
    crossReferences: ['TB-08', 'TB-15', 'TB-34', 'TB-44'],
  },
  {
    id: 'tb_15',
    number: 15,
    code: 'TB-15',
    partId: 'tb_part_3_world_data',
    title: 'Gestión de datos',
    ownerRole: 'Systems & Tools Architect',
    objective:
      'Centralizar todas las definiciones de diseño (ítems, armas, recetas, planos, facciones, sectores, arquetipos IA, vehículos, lore, ediciones, tienda, 100 niveles del pase, eventos y normativa) en un registro inmutable validado por esquema.',
    architecture:
      '`DataManager` (Fase 0 `FOUNDATION`) expone tablas de solo lectura indexadas por `id` en mapas O(1) (`DataTableDefinition<T>`), alimentadas desde ScriptableObjects / JSON compilados y firmados en build o actualizados vía Live Ops CDN.',
    responsibilities: [
      'Garantizar acceso O(1) inmutable desde cualquier sistema de gameplay sin mutaciones accidentales en tiempo de ejecución.',
      'Validar integridad referencial al arrancar o en tiempo de build (ej. toda receta referencia `itemId` existente; todo pack conmemorativo verifica `statParityGuarantee: true`).',
      'Soportar localización estructurada (`ES`/`EN` y futuros idiomas) separada por clave.',
    ],
    dependencies: ['TB-07', 'TB-08', 'TB-38'],
    dataFlow:
      'Fuentes de Diseño (CSV/Sheets/ScriptableObjects) -> Pipeline Validación JSON/Binary -> `DataManager.RegisterTable(id, version, entries)` -> Consultas O(1) congeladas.',
    mandatoryRules: [
      'Cero "números mágicos" (daño, precios, costes de crafteo, XP de niveles) codificados en scripts de lógica o prefabs.',
      'Todo registro en `store_items` y `premium_packs` pasa una aserción estructural automática prohibiendo campos de ventaja competitiva.',
    ],
    implementationStandards: [
      'Tablas congeladas (`Object.freeze` / `IReadOnlyDictionary`) tras la inicialización.',
      'Hash de versión de datos sincronizado entre servidor y clientes al conectar para impedir desincronizaciones de balance.',
    ],
    bestPractices: [
      'Exportar catálogos desde una única fuente auditable por Diseñadores de Balance y validarlos en CI antes de empaquetar.',
    ],
    commonMistakes: [
      'Modificar el daño de un arma dentro de un prefab de Unity y olvidar actualizar la hoja de datos del servidor.',
    ],
    advantages: [
      'Equilibrio auditable en un solo lugar, actualizaciones rápidas de Live Ops y trazabilidad exacta entre documentación y código.',
    ],
    limitations: [
      'Requiere mantener migraciones limpias si cambia el esquema de una tabla en caliente.',
    ],
    impactOnOtherAreas:
      'Economía, Combate, Localización, Tienda y Documentación técnica consultan exactamente la misma fuente de datos.',
    maintenanceCriteria:
      'Test unitario automático de integridad referencial sobre las 21+ tablas de `DataManager` en cada commit.',
    practicalExample:
      'Al registrar `season_pass_tiers` (100 niveles) y `monetization_rules` en `DataManager`, cualquier vista del juego o herramienta de QA inspecciona exactamente los mismos registros inmutables que usa `LiveOpsManager`.',
    technicalRisks:
      'Incompatibilidad entre tabla descargada por Live Ops OTA (Over-the-Air) y cliente con binario antiguo.',
    mitigationStrategies:
      'Negociación de `schemaVersion` de tabla; si un parche exige nueva lógica C#, el servidor marca actualización obligatoria de cliente.',
    gdbRelations: ['GDB-14', 'GDB-38', 'GDB-41', 'GDB-44'],
    crossReferences: ['TB-07', 'TB-38', 'TB-39', 'TB-41'],
  },
  {
    id: 'tb_16',
    number: 16,
    code: 'TB-16',
    partId: 'tb_part_4_gameplay_systems',
    title: 'IA y navegación',
    ownerRole: 'Principal AI Engineer',
    objective:
      'Ejecutar decenas de agentes simultáneos (Caminantes, Corredores, Colosos, Ciervos, Lobos, Guardia y Cartel) con percepción sensorial realista, respuesta táctica y evasión de estructuras construidas por el jugador dentro de <= 2.5 ms en móvil.',
    architecture:
      'Máquinas de Estados Jerárquicas / Árboles de Comportamiento ligeros gobernados por un `AI Director`, conectados a `NavMesh` dinámico con actualización local de obstáculos (`NavMeshObstacle` / grid de navegación) y percepción sensorial ponderada por clima y ruido.',
    diagramAscii:
      '[Sensores: Cono Visual * Clima + Radio Acústico (combat:weapon_fired)]\n                           |\n                           v\n[AI Director (Presupuesto CPU + Densidad Nocturna)] -> [Time-Sliced Agent Ticks]\n                           |\n                           v\n[Decisión (Patrulla / Acecho / Huida / Ataque / Asedio Barricada)] -> [Movimiento + Combate]',
    responsibilities: [
      'Evaluar percepción dual: visión acotada por `WeatherManager` (niebla reduce alcance) y `DayNightManager`, más audición de eventos `combat:weapon_fired` y motores.',
      'Permitir combate emergente entre facciones (ej. Guardia vs Cartel vs Infectados vs Lobos).',
      'Atacar estructuras bloqueantes (`BuildingManager`: barricadas y muros) cuando bloquean el camino hacia un objetivo.',
    ],
    dependencies: ['TB-10', 'TB-12', 'TB-13', 'TB-22', 'TB-25'],
    dataFlow:
      'Tick escalonado -> Lectura de posición/obstáculos -> Evaluación sensorial -> Selección de objetivo por prioridad/facción -> Steer/Pathfind -> Emisión de daño o movimiento.',
    mandatoryRules: [
      'En multijugador, toda la IA corre exclusivamente en el servidor autoritativo o `HOST`; los clientes interpolan posiciones y animaciones.',
      'Cero llamadas de cálculo de ruta completo (`CalculatePath`) para todos los agentes en el mismo frame: cola con tope de N rutas por fotograma.',
    ],
    implementationStandards: [
      'Uso de Unity `Burst` + `C# Job System` para comprobaciones vectoriales de distancia, líneas de visión en lote (`RaycastCommand`) y steering.',
      'LOD de IA por distancia: < 60m tick completo; 60–160m tick reducido (5 Hz); > 160m simulación estadística.',
    ],
    bestPractices: [
      'Separar arquetipos de IA en datos (`ai_archetypes`: velocidad, salud, radio de ataque, ruido de alerta, recompensa XP) en `DataManager`.',
    ],
    commonMistakes: [
      'Hacer raycasts de visión individuales por cada enemigo contra cada jugador en `Update()` sin escalonar.',
      'Permitir que los enemigos atraviesen barricadas construidas o aparezcan dentro del campo de visión del jugador.',
    ],
    advantages: [
      'Comportamiento creíble y reactivo a tormentas y tiroteos manteniendo fluidez en teléfonos móviles.',
    ],
    limitations: [
      'Los edificios construidos en zonas de cuello de botella requieren carving asíncrono acotado del NavMesh para evitar picos de CPU.',
    ],
    impactOnOtherAreas:
      'Combate, Sigilo, Construcción y Audio dependen directamente de que el jugador pueda leer y engañar a la IA de forma consistente.',
    maintenanceCriteria:
      'Escena de estrés automatizada con 80 agentes activos verificando <= 2.5 ms en perfil móvil.',
    practicalExample:
      'Si el jugador levanta un muro de chatarra en la entrada del Pueblo Pesquero, los Caminantes detectan el bloqueo, redirigen si hay hueco o golpean el muro hasta derribarlo mientras los Colosos infligen daño masivo estructural.',
    technicalRisks:
      'Atascos masivos de agentes contra esquinas construidas o caídas de FPS durante oleadas nocturnas.',
    mitigationStrategies:
      'Desatascador geométrico automático (stuck timer + desvío lateral / ataque a obstáculo cercano) y límite dinámico del `AI Director` según FPS/dispositivo en single-player.',
    gdbRelations: ['GDB-22', 'GDB-24', 'GDB-28'],
    crossReferences: ['TB-10', 'TB-13', 'TB-17', 'TB-22', 'TB-30'],
  },
  {
    id: 'tb_17',
    number: 17,
    code: 'TB-17',
    partId: 'tb_part_4_gameplay_systems',
    title: 'NPC y comportamiento',
    ownerRole: 'Gameplay & Narrative Systems Engineer',
    objective:
      'Soportar NPCs sociales, mercaderes y comandantes con estado persistente, rutinas diurnas/nocturnas, diálogos condicionales y protección robusta frente a bloqueos o abusos multijugador.',
    architecture:
      'Controlador ligero de entidad NPC vinculado a `WorldManager` + Máquina de diálogo dirigida por datos + Integración directa con `UIManager` (`dialogue`, `trade`) y `FactionEconomyManager`.',
    responsibilities: [
      'Exponer avisos de interacción prioritarios por proximidad (`GameManager.GetNearestInteractionPrompt()`).',
      'Evaluar condiciones de diálogo y stock comercial según reputación de facción, misiones completadas y Evento Mundial activo.',
      'Mantener inmunidad en santuarios y colisión limpia para impedir que jugadores encierren mercaderes con vehículos o barricadas.',
    ],
    dependencies: ['TB-10', 'TB-15', 'TB-18', 'TB-21'],
    dataFlow:
      'Jugador pulsa `INTERACT` -> `UIManager.OpenNpcDialogue(npcId)` -> Emite `dialogue:started` -> Carga árbol de texto localizado y botones de comercio/misión.',
    mandatoryRules: [
      'Los radios alrededor de mercaderes y líderes de facción (`safeZoneRadius`) bloquean colocación de estructuras hostiles o aparcamiento prolongado de vehículos.',
      'Toda respuesta de diálogo y precio comercial se valida en servidor cuando el jugador solicita comprar/vender o aceptar contrato.',
    ],
    implementationStandards: [
      'Diálogos separados en archivos localizables por clave, jamás textos largos embebidos en prefabs.',
    ],
    bestPractices: [
      'Prever cierre limpio de panel si un enemigo ataca al jugador mientras conversa en zonas no santuario.',
    ],
    commonMistakes: [
      'Bloquear permanentemente el movimiento del jugador durante una conversación cuando la amenaza sigue viva alrededor.',
    ],
    advantages: [
      'Interacción rápida tanto en ratón como en un toque en tablet/móvil.',
    ],
    limitations: [
      'Rutinas horarias complejas de NPCs no deben mover a un mercader fuera de zonas accesibles sin actualizar su marcador en mapa.',
    ],
    impactOnOtherAreas:
      'Narrativa, Comercio, Facciones y Accesibilidad (subtítulos y tamaño de fuente).',
    maintenanceCriteria:
      'Verificación de integridad de grafos de diálogo (cero nodos huérfanos o callejones sin salida).',
    practicalExample:
      'Al hablar con Kael en Pueblo Pesquero, el diálogo comprueba la reputación con `hermandad` y abre el panel de comercio calculando precios en vivo sin reiniciar la escena.',
    technicalRisks:
      'Condición de carrera si dos jugadores compran el último cartucho del stock limitado de un mercader simultáneamente.',
    mitigationStrategies:
      'Stock instanciado por jugador para consumibles básicos y bloqueo optimista/transaccional en servidor para ofertas globales limitadas.',
    gdbRelations: ['GDB-15', 'GDB-23', 'GDB-25'],
    crossReferences: ['TB-10', 'TB-18', 'TB-21', 'TB-32'],
  },
  {
    id: 'tb_18',
    number: 18,
    code: 'TB-18',
    partId: 'tb_part_4_gameplay_systems',
    title: 'Sistema de misiones',
    ownerRole: 'Gameplay & Quest Systems Engineer',
    objective:
      'Implementar campañas principales, misiones secundarias, contratos semanales y archivos históricos mediante un motor reactivo basado en eventos que nunca dependa de triggers frágiles acoplados.',
    architecture:
      '`QuestManager : ISystem, ISaveable` mantiene estado de misiones (`LOCKED`, `ACTIVE`, `COMPLETED`) y contadores de objetivos, suscribiéndose pasivamente al `EventBus` para avanzar progreso.',
    responsibilities: [
      'Evaluar cumplimiento de objetivos escuchando eventos estándar (`world:poi_discovered`, `combat:entity_killed`, `building:placed`, `inventory:item_added`).',
      'Gestionar seguimiento activo en HUD (`trackedQuestId`) y desbloqueo de entradas de `story_lore`.',
      'Entregar recompensas atómicas (XP, CR, reputación, planos) sin duplicaciones al completar.',
    ],
    dependencies: ['TB-08', 'TB-10', 'TB-14', 'TB-15'],
    dataFlow:
      'Evento de Dominio en Bus -> `QuestManager` evalúa objetivos activos -> Incrementa contador -> Si todos completos: estado `COMPLETED`, otorga recompensas, emite `quest:updated` -> `LiveOpsManager` & `UIManager`.',
    mandatoryRules: [
      'Idempotencia estricta: completar un objetivo o misión no puede otorgar su recompensa dos veces ante recargas o reconexiones.',
      'El progreso de misiones se evalúa retroactivamente para objetos clave ya poseídos en mochila al aceptar un encargo.',
    ],
    implementationStandards: [
      'Definición declarativa de objetivos (`ObjectivePredicate`) sin lógica hardcodeada por misión siempre que sea posible.',
    ],
    bestPractices: [
      'Emitir notificación discreta en HUD solo al completar fase o misión para no distraer durante tiroteos.',
    ],
    commonMistakes: [
      'Usar colliders de escena invisibles para marcar misiones que dejan de funcionar si el jugador llega en vehículo o entra por otra dirección.',
    ],
    advantages: [
      'Múltiples jugadores y futuras expansiones pueden añadir cientos de contratos sin romper misiones anteriores.',
    ],
    limitations: [
      'En cooperativo hay que definir explícitamente qué objetivos son compartidos por escuadrón y cuáles individuales.',
    ],
    impactOnOtherAreas:
      'LiveOps (misiones semanales del Pase del Estrecho), Narrativa y Tutorial inicial.',
    maintenanceCriteria:
      'Tests automatizados de máquina de estados de campaña simulando secuencias de eventos fuera de orden.',
    practicalExample:
      'En el Capítulo 4 ("Bastión del Faro"), cuando `BuildingManager` emite `building:placed` con `beacon` cerca de Cabo Negro, `QuestManager` detecta el evento y cierra automáticamente la misión sin scripts de escena ad-hoc.',
    technicalRisks:
      'Soft-lock de campaña si un jugador pierde o vende un objeto único de misión.',
    mitigationStrategies:
      'Los objetos puramente narrativos no consumen peso ni pueden venderse/destruirse, o cuentan con re-obtención automática en el tablón/NPC.',
    gdbRelations: ['GDB-26', 'GDB-27', 'GDB-39'],
    crossReferences: ['TB-10', 'TB-14', 'TB-15', 'TB-38'],
  },
  {
    id: 'tb_19',
    number: 19,
    code: 'TB-19',
    partId: 'tb_part_4_gameplay_systems',
    title: 'Inventario',
    ownerRole: 'Core Gameplay Engineer',
    objective:
      'Gestionar almacenamiento apilable con restricción combinada de ranuras (24) y peso real en kilogramos (28.0 kg), consumo seguro y vinculación de equipamiento sin permitir ventajas de pago.',
    architecture:
      '`InventoryManager : ISystem, ISaveable` gestiona contenedores indexados por `slotIndex` validados contra tabla inmutable `items` de `DataManager`.',
    responsibilities: [
      'Calcular peso total (`sum(item.weightKg * quantity)`), apilado máximo (`maxStack`) y rechazo limpio cuando excede peso o ranuras.',
      'Exponer operaciones atómicas `AddItem`, `RemoveItem`, `GetItemCount`, `UseItem` con notificación reactiva `inventory:updated`.',
      'Asegurar que los cosméticos de mochila (`store_items` categoría `backpacks`) sean puramente referencias visuales sin tocar `maxSlots` ni `maxWeightKg`.',
    ],
    dependencies: ['TB-10', 'TB-14', 'TB-15'],
    dataFlow:
      'Saqueo/Crafteo/Compra -> Validación capacidad + apilado -> Mutación atómica -> Emisión `inventory:item_added` & `inventory:updated` -> HUD / Peso.',
    mandatoryRules: [
      'Toda mutación de inventario en multijugador debe validarse y confirmarse por el servidor autoritativo antes de reflejarse permanentemente.',
      'Manejo de transacciones parciales seguro: si una caja tiene 5 ítems y solo caben 3, los 2 restantes permanecen en la caja sin desaparecer.',
    ],
    implementationStandards: [
      'Separación entre definición estática inmutable (`ItemDefinition`) e instancia en ranura (`InventorySlot { slotIndex, itemId, quantity }`).',
    ],
    bestPractices: [
      'Mantener índice auxiliar O(1) de cantidades totales por `itemId` para acelerar comprobaciones frecuentes de munición y crafteo.',
    ],
    commonMistakes: [
      'Permitir cantidades negativas o NaN tras errores de redondeo flotante en pesos.',
    ],
    advantages: [
      'Serialización mínima (solo IDs y cantidades), altísima velocidad y fácil extensión hacia arcones base y maleteros.',
    ],
    limitations: [
      'Si en futuras expansiones se añaden durabilidad por ítem o accesorios modulares de arma, `InventorySlot` añadirá `instanceMetadata` opcional versionado.',
    ],
    impactOnOtherAreas:
      'Comercio, Crafteo, Combate (munición en reserva), Construcción y Vehículos (combustible).',
    maintenanceCriteria:
      'Pruebas unitarias de bordes: mochila llena, división de stacks, pesos límite y recuperación tras fallo.',
    practicalExample:
      'Al activar un `Pack Médico` o saquear una caja en la costa, `InventoryManager` apila primero sobre ranuras existentes de `med_bandage` (hasta 10) antes de ocupar una nueva ranura.',
    technicalRisks:
      'Duplicación de ítems (duping) mediante desconexión simultánea al mover objetos entre mochila y vehículo/comercio.',
    mitigationStrategies:
      'Bloqueos transaccionales por UUID de operación única en servidor y persistencia atómica.',
    gdbRelations: ['GDB-13', 'GDB-16', 'GDB-41'],
    crossReferences: ['TB-14', 'TB-15', 'TB-20', 'TB-21', 'TB-35'],
  },
  {
    id: 'tb_20',
    number: 20,
    code: 'TB-20',
    partId: 'tb_part_4_gameplay_systems',
    title: 'Economía',
    ownerRole: 'Backend & Economy Systems Architect',
    objective:
      'Operar una economía dual completamente aislada entre moneda gratuita funcional (Créditos del Estrecho `CR`) y moneda cosmética (`Faros FL`), más regulación dinámica de precios sin inflación destructiva.',
    architecture:
      'Doble libro mayor (Dual-Ledger): `PlayerManager.credits` / Servidor Económico CR para juego central + `LiveOpsManager.farosBalance` en base de datos segura para cosméticos/Pase, gobernados por `FactionEconomyManager` y reglas de paridad.',
    responsibilities: [
      'Mantener aislamiento criptográfico y lógico entre `CR` y `FL`: cero rutas de conversión `FL -> CR`.',
      'Calcular multiplicadores dinámicos de precios según reputación de facción, escasez regional, clima (`WeatherManager`) y eventos mundiales.',
      'Aplicar tasa de sumidero del 5% en transacciones del Mercado Global para controlar la masa monetaria circulante.',
    ],
    dependencies: ['TB-14', 'TB-15', 'TB-34', 'TB-35'],
    dataFlow:
      'Evento Climático/Oferta -> Recálculo de bandas de precio regionales -> Consulta de mercader/mercado -> Transacción atómica CR -> Registro en libro mayor auditable.',
    mandatoryRules: [
      'Toda operación con `FL` o `CR` en entorno online utiliza enteros (`long`/`int`) —nunca punto flotante— y transacciones ACID en base de datos.',
      'Ningún servicio económico puede vender o generar ventajas estadísticas prohibidas por `monetization_rules`.',
    ],
    implementationStandards: [
      'Registro inmutable de auditoría financiera por transacción (`transactionId`, origen, destino, moneda, delta, saldo resultante).',
    ],
    bestPractices: [
      'Simular semanalmente con agentes bot en entorno de pruebas 10,000 horas de economía para detectar bucles infinitos de ganancia de CR.',
    ],
    commonMistakes: [
      'Dejar que el precio de venta a un NPC supere el coste de los ingredientes crafteados generando "impresoras infinitas de dinero".',
    ],
    advantages: [
      'Economía resistente durante años, confianza absoluta de la comunidad en el modelo justo y cero pay-to-win.',
    ],
    limitations: [
      'Exige monitoreo continuo de precios promedio por región en Live Ops.',
    ],
    impactOnOtherAreas:
      'Misiones, Botín de IA, Crafteo, Comercio P2P y Mercado Global.',
    maintenanceCriteria:
      'Alertas automáticas en backend si el flujo neto de CR en algún sector supera en 3 desviaciones estándar la media histórica.',
    practicalExample:
      'El coste de comprar componentes en Kael para fabricar un Botiquín siempre es superior al precio al que Kael recompra ese Botiquín terminado, impidiendo arbitraje infinito en el propio mostrador.',
    technicalRisks:
      'Botting automatizado farmeando CR o ataques de inyección contra saldos.',
    mitigationStrategies:
      'Límites de velocidad en transacciones, detección heurística de granjas automatizadas y validación 100% en servidor.',
    gdbRelations: ['GDB-14', 'GDB-38', 'GDB-41', 'GDB-42'],
    crossReferences: ['TB-15', 'TB-21', 'TB-34', 'TB-35', 'TB-38'],
  },
  {
    id: 'tb_21',
    number: 21,
    code: 'TB-21',
    partId: 'tb_part_4_gameplay_systems',
    title: 'Comercio',
    ownerRole: 'Multiplayer Gameplay & Backend Engineer',
    objective:
      'Proveer tres canales de intercambio fiables, seguros y cómodos tanto en ratón como en pantalla táctil: Mercaderes de Facción, Trueque Directo P2P y Mercado Global Regional.',
    architecture:
      'Protocolo de intercambio basado en máquina de estados transaccional (`IDLE -> OFFERING -> LOCKED -> CONFIRMED -> COMMITTED`) ejecutado sobre `FactionEconomyManager` y el servicio online de subastas.',
    responsibilities: [
      'Comercio NPC: Consultar precios ajustados por reputación (`GetBuyPrice` / `GetSellPrice`) y actualizar stock en tiempo real.',
      'Trueque P2P: Bloquear ranuras ofertadas en el inventario mientras dura el trato y reiniciar el temporizador de confirmación de 3 segundos si cualquier parte altera la oferta.',
      'Mercado Global: Soportar publicación, búsqueda filtrada, expiración y recogida segura de órdenes asíncronas entre sesiones PC y móviles.',
    ],
    dependencies: ['TB-17', 'TB-19', 'TB-20', 'TB-34'],
    dataFlow:
      'Solicitud Comercio -> Reserva atómica de ítems/CR -> Doble confirmación (P2P) o Compra Directa -> Commit ACID en servidor -> Notificación `inventory:updated` a ambas partes.',
    mandatoryRules: [
      'Prohibido ejecutar intercambios P2P fuera de servidor autoritativo.',
      'Si cualquier jugador se desconecta antes de `COMMITTED`, la reserva se revierte íntegramente sin pérdida ni duplicación.',
    ],
    implementationStandards: [
      'Idempotency keys en todas las peticiones REST/RPC de Mercado Global para evitar doble compra por doble toque táctil o reintento de red móvil.',
    ],
    bestPractices: [
      'Mostrar vista previa clara del saldo final y diferencia de peso antes de confirmar.',
    ],
    commonMistakes: [
      'Permitir intercambio de ítems que están siendo consumidos o equipados en el mismo frame (race condition).',
    ],
    advantages: [
      'Cero estafas por cambio rápido de ítem de último segundo y comodidad total entre usuarios de PC y móvil.',
    ],
    limitations: [
      'El Mercado Global asíncrono introduce latencia de red de 100–300 ms en UI; requiere estados de carga claros y bloqueo de doble envío.',
    ],
    impactOnOtherAreas:
      'Facciones, Misiones, UI/UX y Seguridad/Anti-fraude.',
    maintenanceCriteria:
      'Tests de concurrencia simulando 50 compras simultáneas sobre una misma orden de subasta.',
    practicalExample:
      'Un jugador en tablet publica 20 unidades de chatarra en el Mercado Global de Pueblo Pesquero; tres horas después recibe los CR (menos el 5% de tasa sumidero) al conectarse desde su PC.',
    technicalRisks:
      'Blanqueo de cuentas robadas o ventas RMT (Real-Money Trading) externas.',
    mitigationStrategies:
      'Bandas de precio dinámicas para evitar vender 1 venda por 50,000 CR, más análisis de grafos de comercio anómalos.',
    gdbRelations: ['GDB-15', 'GDB-30', 'GDB-42'],
    crossReferences: ['TB-19', 'TB-20', 'TB-34', 'TB-35'],
  },
  {
    id: 'tb_22',
    number: 22,
    code: 'TB-22',
    partId: 'tb_part_4_gameplay_systems',
    title: 'Construcción',
    ownerRole: 'Systems & World Persistence Engineer',
    objective:
      'Soportar colocación libre de estructuras funcionales (fogatas, barricadas, muros, balizas, torretas) y futuras viviendas personalizables con validación física, persistencia eficiente y bajo impacto en FPS móviles.',
    architecture:
      '`BuildingManager : ISystem, ISaveable` gestiona estructuras colocadas (`PlacedStructure`), valida planos (`building_blueprints`) y coordina colisión, iluminación y lógica autónoma de torretas.',
    responsibilities: [
      'Validar ubicación mediante raycast/bounds (prohibiendo agua profunda, carreteras principales bloqueadas, santuarios NPC y solapamientos ilegales).',
      'Descontar costes de materiales atómicamente de `InventoryManager` y emitir `building:placed`.',
      'Actualizar salud estructural tras ataques de Colosos/PvP y limpiar estructuras destruidas sin fugas.',
    ],
    dependencies: ['TB-12', 'TB-14', 'TB-16', 'TB-19', 'TB-25'],
    dataFlow:
      'Selección de plano -> Modo Ghost Preview en cliente -> Confirmación de posición -> Validación servidor (terreno + materiales) -> Instanciación + Carving NavMesh + Persistencia.',
    mandatoryRules: [
      'Presupuesto máximo de estructuras por radio de cuadrante para evitar muros infinitos de spam ("wall griefing") que ahoguen la GPU móvil.',
      'Las decoraciones estéticas de vivienda (`housing_decor`) jamás modifican colisiones de combate ni añaden puntos de vida estructural.',
    ],
    implementationStandards: [
      'Batching estático/GPU Instancing para piezas modulares repetidas (muros, barricadas).',
      'Decaimiento controlado (upkeep) en servidores persistentes públicos para limpiar estructuras abandonadas semanas atrás.',
    ],
    bestPractices: [
      'Renderizar vista previa fantasma en verde/rojo según validez geométrica y accesibilidad de terreno antes de consumir materiales.',
    ],
    commonMistakes: [
      'Recalcular todo el NavMesh global tras colocar una sola barricada, congelando el servidor durante cientos de milisegundos.',
    ],
    advantages: [
      'Defensas tácticas ágiles en segundos y base técnica sólida para bases cooperativas duraderas.',
    ],
    limitations: [
      'Las torretas automáticas requieren presupuesto estricto de adquisición de blanco (comprobación cada 250 ms, no en cada frame).',
    ],
    impactOnOtherAreas:
      'IA (navegación y asedio), Iluminación nocturna (balizas y fogatas), Crafteo (fogatas) y Streaming.',
    maintenanceCriteria:
      'Auditoría de tiempo de reconstrucción local de NavMesh y memoria por cada 100 estructuras activas.',
    practicalExample:
      'Al colocar una Baliza Luminosa en Cabo Negro, `BuildingManager` descuenta chatarra y combustible/componentes, activa una luz puntual optimizada con rango fijo en URP y registra la coordenada en `SaveManager`.',
    technicalRisks:
      'Exploits de construcción para escalar edificios inaccesibles o encerrar puntos de spawn.',
    mitigationStrategies:
      'Volúmenes de exclusión (`NoBuildZone`) alrededor de spawns, NPCs y vías férreas/puentes críticos.',
    gdbRelations: ['GDB-17', 'GDB-21', 'GDB-30'],
    crossReferences: ['TB-12', 'TB-14', 'TB-16', 'TB-25', 'TB-27'],
  },
  {
    id: 'tb_23',
    number: 23,
    code: 'TB-23',
    partId: 'tb_part_5_vehicles_physics',
    title: 'Vehículos terrestres',
    ownerRole: 'Vehicle & Physics Gameplay Engineer',
    objective:
      'Simular vehículos conducibles (`Todoterreno 4x4`, `Camioneta`, y variantes estéticas especiales) con sensación física sólida, combustible real, faros y sincronización fiable en red sin desventajas móviles ni Pay-to-Win.',
    architecture:
      '`VehicleManager : ISystem, ISaveable` impulsa un modelo cinemático-físico determinista adaptado tanto a cámara cenital/tercera persona en Unity 6 LTS, con integración de combustible desde `InventoryManager` y paridad de catálogo.',
    responsibilities: [
      'Gestionar entrada/salida contextual de vehículo, aceleración, dirección con curva de velocidad, fricción y colisión contra agua/obstáculos.',
      'Simular consumo de combustible, repostaje con `res_fuel`, faros delanteros en ciclo nocturno y daño por impacto proporcional a velocidad.',
      'Garantizar que cualquier `Vehículo Especial` adquirido vía `LiveOpsManager` utilice exactamente la misma tabla física base (`maxSpeed`, `fuelCapacity`, `armor`).',
    ],
    dependencies: ['TB-12', 'TB-14', 'TB-19', 'TB-25', 'TB-32'],
    dataFlow:
      'Input Conductor -> Predicción local en cliente + Envío de inputs al Servidor -> Simulación física fija (`FixedUpdate`) -> Replicación de estado (`pos`, `rot`, `speed`, `fuel`) -> Interpolación suave en remotos.',
    mandatoryRules: [
      'Un vehículo abandonado conserva su posición exacta, orientación y combustible remanente al guardar o cambiar de sector.',
      'Impactar contra agua profunda detiene el vehículo en el borde costero sin hundimientos irrecuperables fuera del alcance de rescate.',
    ],
    implementationStandards: [
      'Modelos con LODs agresivos y máximo 4 colliders simples por vehículo para física ligera en móviles.',
      'Suspensión simulada mediante raycasts por rueda (4 WheelRays) en Unity 6 LTS para evitar inestabilidades clásicas de `WheelCollider` bajo lag.',
    ],
    bestPractices: [
      'Anticipar streaming de chunks (`TB-12`) en dirección al vector de velocidad del vehículo.',
    ],
    commonMistakes: [
      'Confiar la posición del vehículo al cliente conductor sin límite de velocidad en servidor (habilita speed-hacks triviales).',
    ],
    advantages: [
      'Conducción responsiva incluso a 100 ms de latencia y comportamiento idéntico en PC y móviles.',
    ],
    limitations: [
      'Física simplificada respecto a simuladores de rally dedicados para priorizar predictibilidad en red y rendimiento móvil.',
    ],
    impactOnOtherAreas:
      'Audio (motor dinámico por RPM), Mundo (streaming), IA (atropellos y detección sonora) y Tienda (decoración y pinturas).',
    maintenanceCriteria:
      'Pruebas de regresión de colisión contra todos los prefabs de barricada, puente y acantilado.',
    practicalExample:
      'Al equipar la pintura "4x4 Faro Dorado" de `LiveOpsManager`, se intercambia únicamente el material/prefab visual y el banco de sonido V6 en `AudioManager`, manteniendo `maxSpeed = 300` exacto.',
    technicalRisks:
      'Teletransportaciones violentas (rubber-banding) entre pasajero en móvil y conductor en PC.',
    mitigationStrategies:
      'Reconciliación suave basada en buffer de interpolación de 100 ms y sincronización de pasajeros anclados al transform del chasis.',
    gdbRelations: ['GDB-18', 'GDB-38', 'GDB-41'],
    crossReferences: ['TB-12', 'TB-14', 'TB-24', 'TB-25', 'TB-32'],
  },
  {
    id: 'tb_24',
    number: 24,
    code: 'TB-24',
    partId: 'tb_part_5_vehicles_physics',
    title: 'Embarcaciones',
    ownerRole: 'Vehicle & Maritime Physics Engineer',
    objective:
      'Implementar navegación costera y entre islas fluida sobre las aguas del Estrecho mediante flotabilidad ligera compatible con móviles, afectada por el clima dinámico y con paridad estadística total en skins.',
    architecture:
      'Subsistema marítimo acoplado a `VehicleManager` y `WeatherManager`: muestreo analítico de superficie marina (`OceanWaveSampler` compartible entre CPU física y Shader URP de agua) + puntos de flotación discretos (proa, popa, babor, estribor).',
    responsibilities: [
      'Mantener la misma función matemática de altura de ola en cliente (shader) y servidor (física) para que los barcos floten exactamente sobre la ola visualizada.',
      'Aplicar deriva e intensidad de cabeceo proporcional al estado climático (`CLEAR` vs `Temporal de Levante` en `STORM`).',
      'Gestionar atraque seguro en playas y muelles y bloquear entrada en tierra firme.',
    ],
    dependencies: ['TB-12', 'TB-23', 'TB-25', 'TB-27'],
    dataFlow:
      'Tiempo global sincronizado + Intensidad `WeatherManager` -> `OceanWaveSampler(x, z, t)` -> Fuerzas de flotabilidad y timón -> Replicación de transform -> Shader URP de espuma y agua.',
    mandatoryRules: [
      'Cero simulaciones de fluidos por partículas en tiempo real en dispositivos móviles.',
      'Las apariencias de barco (`boat_skins`) jamás incrementan velocidad máxima ni resistencia al oleaje.',
    ],
    implementationStandards: [
      'Suma de 3 ondas de Gerstner ligeras evaluables mediante Burst Jobs en CPU.',
    ],
    bestPractices: [
      'Incluir zona de amortiguación cercana a muelles para facilitar el atraque cómodo con controles táctiles.',
    ],
    commonMistakes: [
      'Desincronizar el tiempo de olas entre clientes provocando que un jugador vea la lancha flotando y otro la vea hundida.',
    ],
    advantages: [
      'Experiencia marítima auténtica en PC y móvil preparando el terreno para la Expansión III (Islas del Estrecho).',
    ],
    limitations: [
      'Las olas son globales/regionales sin interacción dinámica de estela destructiva entre docenas de barcos.',
    ],
    impactOnOtherAreas:
      'Renderizado de agua URP, Audio (chapoteo y motor fuera borda), Clima y Expansión Islas.',
    maintenanceCriteria:
      'Validar paridad exacta entre el shader HLSL de olas y el evaluador C# tras cualquier ajuste artístico del océano.',
    practicalExample:
      'Al activarse `Temporal de Levante` (`evt_temporal_levante`), `WeatherManager` eleva la intensidad a `0.94`; tanto el shader de agua como los 4 puntos de flotación del pesquero aumentan la amplitud de ola sin código extra.',
    technicalRisks:
      'Mareo visual (motion sickness) por balanceo excesivo de cámara en pantallas pequeñas.',
    mitigationStrategies:
      'Estabilización de horizonte en cámara marítima + atenuación automática de cabeceo de cámara cuando `AccessibilitySettings.reducedMotion` está activo.',
    gdbRelations: ['GDB-19', 'GDB-20', 'GDB-35', 'GDB-40'],
    crossReferences: ['TB-23', 'TB-25', 'TB-27', 'TB-46'],
  },
  {
    id: 'tb_25',
    number: 25,
    code: 'TB-25',
    partId: 'tb_part_5_vehicles_physics',
    title: 'Física',
    ownerRole: 'Principal Engine & Physics Engineer',
    objective:
      'Configurar el motor físico (Unity Physics / PhysX determinista en paso fijo) para balística fiable, colisiones de locomoción suaves, vehículos y estructuras sin desperdiciar ciclos de CPU ni generar túneles (tunneling).',
    architecture:
      'Matriz estricta de Capas de Colisión (Layer Collision Matrix) + Raycasting balístico continuo (`SegmentCast` entre frame previo y actual para proyectiles rápidos) + Paso fijo calibrado (`FixedDeltaTime = 0.02s` en PC / adaptativo seguro en simulación).',
    responsibilities: [
      'Separar capas físicas (`Player`, `AI`, `Projectile`, `Vehicle`, `Building`, `Terrain`, `TriggerInteract`, `Water`) minimizando pares de colisión innecesarios.',
      'Resolver impactos balísticos de escopeta (múltiples perdigones) y rifle sin atravesar paredes finas ni barricadas.',
      'Proveer consultas espaciales ligeras para sigilo, visión IA y colocación de edificios.',
    ],
    dependencies: ['TB-03', 'TB-13', 'TB-16', 'TB-23'],
    dataFlow:
      'Step fijo -> Movimiento proyectiles/entidades -> `BatchRaycast` / Detección de contacto -> Emisión de daño/partículas -> Sincronización con transform visual.',
    mandatoryRules: [
      'Prohibido usar `MeshCollider` dinámicos no convexos sobre entidades móviles, vehículos o enemigos.',
      'Todos los triggers de interacción de botín/POIs residen en capa dedicada sin colisión física con balas ni vehículos.',
    ],
    implementationStandards: [
      'Uso de primitivos compuestos (Cápsulas y Cajas) para hitboxes y entornos siempre que sea posible.',
    ],
    bestPractices: [
      'Agrupar consultas de línea de visión IA y proyectiles con `RaycastCommand` en paralelo mediante el Job System.',
    ],
    commonMistakes: [
      'Usar `Rigidbody` con detección continua excesiva en cientos de cajas decorativas estáticas.',
    ],
    advantages: [
      'Balística nítida sin balas atravesando puertas, menor uso de CPU y física estable entre cliente y servidor.',
    ],
    limitations: [
      'La destrucción física de edificios se implementa mediante estados de daño y sustitución limpia de prefabs/VFX, no fractura Voronoi en tiempo real.',
    ],
    impactOnOtherAreas:
      'Combate, IA, Vehículos, Construcción y Streaming de Chunks.',
    maintenanceCriteria:
      'Auditoría trimestral de la Layer Collision Matrix y conteo de colliders por chunk.',
    practicalExample:
      'Un disparo de rifle de precisión (`projectileSpeed = 1200`) avanza por segmento continuo cada tick y consulta únicamente las capas `AI`, `Player`, `Building` y `Environment`, ignorando agua y zonas de botín.',
    technicalRisks:
      'Picos de CPU ("Spiral of Death") cuando un dispositivo móvil sufre caída momentánea de FPS y ejecuta múltiples `FixedUpdate` seguidos.',
    mitigationStrategies:
      'Tope estricto `MaximumAllowedTimestep = 0.066s` y simulación ligera de partículas visuales fuera de PhysX.',
    gdbRelations: ['GDB-10', 'GDB-18', 'GDB-24', 'GDB-31'],
    crossReferences: ['TB-13', 'TB-16', 'TB-23', 'TB-24', 'TB-30'],
  },
];
