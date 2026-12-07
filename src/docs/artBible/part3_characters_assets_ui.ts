import { ArtBibleChapter } from './types';

export const AB_CHAPTERS_PART_3: readonly ArtBibleChapter[] = [
  {
    id: 'ab_26',
    number: 26,
    code: 'AB-26',
    partId: 'ab_part_5_characters_factions',
    title: 'Personajes principales',
    ownerRole: 'Character Art Director',
    artisticIntent:
      'Diseñar a los avatares de jugadores y protagonistas clave de la historia con proporciones verosímiles, rostros expresivos y siluetas tácticas adaptables que reflejen su equipo real en el mundo (`InventoryManager`) sin perder coherencia identitaria.',
    visualObjectives: [
      'Garantizar que mochila equipada, chaleco, arma primaria en espalda/manos y herida/estado metabólico se perciban orgánicamente sobre el modelo del personaje.',
      'Mantener una silueta humana ágil y reconocible a 80m frente a la silueta encorvada de infectados y NPCs civiles.',
    ],
    visualLanguage:
      'Anatomía realista de complexión funcional (1.76m promedio), rasgos faciales mediterráneos-atlánticos variados sin idealización plástica ni exageración caricaturesca, piel con micro-detalle de sol/sal y textiles con peso real.',
    mandatoryRules: [
      'Todos los personajes jugables y cosméticos (`Live Ops v1.2.5`) comparten exactamente el mismo esqueleto humanoide (`Humanoid Rig`) y volumen de hitbox de `TB-25`/`TB-26` para impedir ventajas competitivas por tamaño.',
      'Prohibido añadir capas largas sueltas con física pesada que atraviesen vehículos o tapen la silueta del arma en tercera persona.',
    ],
    qualityStandards: [
      'Presupuesto poligonal PC/Tablet: 35k–55k triángulos (LOD0 completo) incluyendo equipo; Móvil: 18k–25k triángulos (LOD1 como máximo detalle local).',
      'Rig facial blendshapes estándar (mínimo 24 poses clave) para diálogos y chat de proximidad (movimiento de boca sincronizado al nivel de voz `AB-40`).',
    ],
    practicalExamples: [
      'Cuando el jugador equipa la Mochila Expedición, su perfil dorsal cambia claramente respecto al operador ligero sin mochila, pero su hitbox de torso en servidor permanece invariable según `ADR-003`.',
    ],
    commonMistakes: [
      'Ojos demasiado oscuros sin reflejo corneal o piel uniforme cérea por ausencia de mapa de Subsurface Scattering (SSS).',
    ],
    technicalConstraints:
      'Máximo 4 huesos influyendo por vértice (`4-Bone Skinning`) para compatibilidad de GPU Skinning en móviles y límite de 3–4 materiales por personaje ensamblado mediante Texture Atlasing (`TB-26`, `TB-30`).',
    gameplayImpact:
      'Permite identificar rápidamente qué equipamiento lleva otro jugador en PvP/Co-op antes de entablar contacto (`GDB-12`, `GDB-13`, `GDB-30`, `GDB-31`).',
    narrativeRelation:
      'Los rasgos marcados por el sol del Estrecho, cicatrices discretas y equipo reutilizado comunican veteranía y supervivencia.',
    approvalCriteria: [
      'Test de cámara en hombro (tercera persona), primera persona (brazos/manos) y retrato de inventario sin clipping en poses extremas.',
    ],
    gdbDependencies: ['GDB-11', 'GDB-12', 'GDB-13', 'GDB-30', 'GDB-31'],
    tbDependencies: ['TB-19', 'TB-25', 'TB-26', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0', 'Business Bible (Cosméticos)'],
    crossReferences: ['AB-27', 'AB-28', 'AB-29', 'AB-40'],
  },
  {
    id: 'ab_27',
    number: 27,
    code: 'AB-27',
    partId: 'ab_part_5_characters_factions',
    title: 'NPC civiles',
    ownerRole: 'Character Art Director',
    artisticIntent:
      'Poblar puertos, mercados y refugios con civiles, pescadores, mecánicos, médicos y refugiados creíbles, con gran variedad modular combinatoria que evite clones evidentes en plazas concurridas.',
    visualObjectives: [
      'Representar oficios identificables de inmediato: chubasqueros amarillos/azules de pescador, batas manchadas de médico de campo, monos de mecánico portuario y ropas cotidianas adaptadas.',
      'Mantener siluetas claramente no combatientes (postura erguida relajada, ausencia de cascos tácticos pesados o armas largas desenfundadas) para distinguirlos al instante de amenazas.',
    ],
    visualLanguage:
      'Sistema modular de partes intercambiables (Cabeza/Pelo + Torso + Pantalón + Complemento de oficio como delantal, gorra o bolsa lateral) con variaciones de tono por Shader Tint.',
    mandatoryRules: [
      'Los NPCs mercaderes e importantes de misiones (`QuestManager`) incorporan un detalle visual único (chaleco con insignias, sombrero característico, portapapeles o lámpara de mesa propia) para facilitar su localización sin icono gigante.',
      'Nunca reutilizar exactamente la misma combinación de cara + ropa + color en un radio menor a 20 metros.',
    ],
    qualityStandards: [
      'Presupuesto optimizado: 12k–18k triángulos en LOD0; fusión de malla (Mesh Merging) en runtime cuando hay > 8 NPCs en pantalla en Móvil.',
    ],
    practicalExamples: [
      'El mercader del Muelle Pesquero viste jersey azul marino deshilachado, gorra portuaria gris y chaleco multibolsillos con balanza metálica colgando en el cinturón.',
    ],
    commonMistakes: [
      'Clonar al mismo NPC barbudo con camisa roja cinco veces en el mismo mercado rompiendo la inmersión.',
    ],
    technicalConstraints:
      'Atlases compartidos de ropa civil (`2048px`) y GPU Instancing de animación (`VAT` o LOD de esqueleto simplificado a > 35m `TB-17`, `TB-30`).',
    gameplayImpact:
      'Facilita diferenciar objetivos protegibles, proveedores de comercio/misiones y amenazas hostiles en fracciones de segundo (`GDB-15`, `GDB-23`).',
    narrativeRelation:
      'Da rostro humano a quienes reconstruyen la vida civil en Nueva Ceuta y Puerto Bahía.',
    approvalCriteria: [
      'Captura grupal de 15 NPCs generados por sistema modular comprobando variedad visual y presupuesto < 4 draw calls por NPC.',
    ],
    gdbDependencies: ['GDB-15', 'GDB-23', 'GDB-26', 'GDB-27'],
    tbDependencies: ['TB-17', 'TB-26', 'TB-30'],
    affectedBiblesOnChange: ['Narrative Bible', 'PE-TB-1.0'],
    crossReferences: ['AB-26', 'AB-28', 'AB-29', 'AB-40'],
  },
  {
    id: 'ab_28',
    number: 28,
    code: 'AB-28',
    partId: 'ab_part_5_characters_factions',
    title: 'Facciones',
    ownerRole: 'Character Art Director & Principal Concept Artist',
    artisticIntent:
      'Definir identidades visuales inconfundibles para las tres facciones centrales (`Hermandad del Faro`, `Guardia del Estrecho` y `Cartel de la Bruma`) y las tipologías de Infectados (`Caminantes`, `Corredores`, `Coloso`), asegurando reconocimiento a primera vista incluso con clima adverso.',
    visualObjectives: [
      'Codificar cada grupo por trinomio exclusivo: Silueta + Paleta/Acento + Emblema/Motivo gráfico.',
      'Evitar armaduras medievales o futuristas fuera de lugar; todas las facciones visten equipo moderno verosímil de su contexto.',
    ],
    visualLanguage:
      'Hermandad del Faro: tonos marfil, arena y ámbar (`#D97706`), ponchos impermeables, linternas de hombro, símbolo de faro geométrico en tela. Guardia del Estrecho: azul naval oscuro (`#2563EB`) y gris pizarra, chalecos balísticos reglamentarios, cascos ligeros y emblema de escudo anclado. Cartel de la Bruma: negro carbón, verde oliva sucio y pañuelos/marcas carmín (`#DC2626`), máscaras de filtro asimétricas, placas improvisadas. Infectados: piel pálida salina con crecimientos de esporas contenido (`#4D7C4F`), postura quebrada asimétrica.',
    diagramAscii:
      '[MATRIZ DE LECTURA INSTANTÁNEA DE FACCIONES Y AMENAZAS]\n' +
      'Hermandad del Faro   | Silueta: Capucha/Poncho + Faro  | Color: Arena + Ámbar #D97706\n' +
      'Guardia del Estrecho | Silueta: Casco + Chaleco      | Color: Pizarra + Azul #2563EB\n' +
      'Cartel de la Bruma   | Silueta: Máscara + Asimetría  | Color: Carbón + Carmín #DC2626\n' +
      'Infectados / Coloso  | Silueta: Encorvada / Masiva   | Color: Pálido + Espora #4D7C4F',
    mandatoryRules: [
      'Las siluetas de Infectados (especialmente `Corredor` ágil y `Coloso` acorazado de 2.4m) nunca pueden confundirse con jugadores humanos ni en niebla ni de espaldas.',
      'Los emblemas de facción deben poder imprimirse a 1–2 tintas como estarcido en contenedores, brazaletes, vehículos y estandartes (`AB-36`).',
    ],
    qualityStandards: [
      'Prueba de silueta negra a 60m: un observador distingue Coloso vs Guardia vs Hermandad sin color ni texto.',
    ],
    practicalExamples: [
      'En la penumbra del Desguace Este, una patrulla del Cartel se reconoce inmediatamente por la combinación de máscara antigás de un solo filtro, hombrera metálica asimétrica y pañuelo carmín anudado en brazo izquierdo.',
    ],
    commonMistakes: [
      'Vender skins de tienda que replican los colores/uniformes exactos de otra facción hostil engañando visualmente en PvP/Facciones.',
    ],
    technicalConstraints:
      'Los acentos de facción en personajes usan canales de máscara tintable en un único material compartido (`TB-26`, `TB-30`).',
    gameplayImpact:
      'Permite al jugador anticipar reglas de enfrentamiento, hostilidad (`FactionEconomyManager`) y nivel de peligro antes de disparar (`GDB-24`, `GDB-25`).',
    narrativeRelation:
      'Cada facción expresa visualmente su ideología: protección comunitaria (Faro), disciplina estatal superviviente (Guardia) y saqueo pragmático (Cartel).',
    approvalCriteria: [
      'Aprobación de hojas de personaje (Character Turnarounds) + test de lectura en mapa nocturno con niebla.',
    ],
    gdbDependencies: ['GDB-22', 'GDB-24', 'GDB-25', 'GDB-31'],
    tbDependencies: ['TB-16', 'TB-17', 'TB-26'],
    affectedBiblesOnChange: ['Narrative Bible', 'PE-GDB-1.0', 'Live Ops v1.2.5'],
    crossReferences: ['AB-08', 'AB-26', 'AB-29', 'AB-36', 'AB-40'],
  },
  {
    id: 'ab_29',
    number: 29,
    code: 'AB-29',
    partId: 'ab_part_5_characters_factions',
    title: 'Vestimenta',
    ownerRole: 'Character Art Director & Live Ops Art Lead',
    artisticIntent:
      'Diseñar el vestuario modular funcional y los cosméticos del Pase del Estrecho y Tienda Oficial (`Live Ops v1.2.5`) asegurando fidelidad textil, realismo táctico contemporáneo y estricta paridad competitiva sin Pay-to-Win.',
    visualObjectives: [
      'Crear capas coherentes (camiseta/térmica -> chaqueta/impermeable -> chaleco táctico -> mochila) sin intersecciones geométricas.',
      'Ofrecer cosméticos altamente deseables (impermeables costeros de época, chaquetas portuarias vintage, ropa técnica alpina de La Sierra, trajes conmemorativos de evento) manteniendo credibilidad del mundo.',
    ],
    visualLanguage:
      'Textiles funcionales realistas: lonas enceradas, ripstop militar, neopreno costero, punto grueso marinero y cuero curtido con costuras reforzadas, velcros y cremalleras legibles.',
    mandatoryRules: [
      'Regla Anti-P2W Visual (`Live Ops v1.2.5`, `ADR-003`): prohibido diseñar trajes de pago completamente invisibles en vegetación (ghillie suits hiper-camuflados de tienda) o conjuntos completamente negro puro que desaparezcan en sombras nocturnas.',
      'Toda prenda de pago o gratuita en categoría `Ropa` y `Mochilas` mantiene contraste mínimo PBR Albedo (>= sRGB 35) y acentos/hebillas sutilmente reflectantes.',
    ],
    qualityStandards: [
      'Normal maps y maps de tejido (micro-weave) escalados físicamente según distancia para evitar patrón moiré en pantallas pequeñas.',
    ],
    practicalExamples: [
      'El "Impermeable Faro Nocturno" del Pase del Estrecho combina tejido encerado azul pizarra con cuello forrado en pana cálida, costuras selladas y ribete discreto ámbar fiel a la estética marítima.',
    ],
    commonMistakes: [
      'Añadir hebillas flotantes o ropa acartonada que parece moldeada en arcilla sin pliegues de tensión en codos, hombros y rodillas.',
    ],
    technicalConstraints:
      'Sistema de ocultación de sub-mallas internas (Body Culling Mask) al equipar chaquetas para no renderizar torso desnudo oculto debajo ni desperdiciar triángulos (`TB-26`, `TB-30`).',
    gameplayImpact:
      'Garantiza justicia en PvP (`GDB-31`) y recompensa progresión estética sin alterar peso ni defensa (`GDB-36`, `GDB-38`).',
    narrativeRelation:
      'Las prendas cuentan el clima del Estrecho (capuchas cortavientos contra el Levante, calzado impermeable de muelle).',
    approvalCriteria: [
      'Revisión Anti-P2W (test de visibilidad en bosque nocturno) + test de deformación en animaciones de agachado/sprint.',
    ],
    gdbDependencies: ['GDB-13', 'GDB-31', 'GDB-36', 'GDB-38'],
    tbDependencies: ['TB-19', 'TB-26', 'TB-30', 'TB-38'],
    affectedBiblesOnChange: ['Business Bible', 'Live Ops v1.2.5', 'PE-TB-1.0'],
    crossReferences: ['AB-10', 'AB-26', 'AB-28', 'AB-49'],
  },
  {
    id: 'ab_30',
    number: 30,
    code: 'AB-30',
    partId: 'ab_part_6_props_vehicles_interiors',
    title: 'Armas',
    ownerRole: 'Hard Surface Weapon Lead & VFX Lead',
    artisticIntent:
      'Modelar y texturizar el arsenal de PROJECT ESTRECHO (Cuchillo Táctico, Pistola 9mm, Escopeta 12G, Rifle de Asalto, Subfusil táctico y futuras variantes) así como sus Apariencias de Tienda y Armas Conmemorativas (`Live Ops v1.2.5`) con tactilidad mecánica de primer nivel.',
    visualObjectives: [
      'Priorizar la vista en primera persona (Hero Viewmodel) con biseles cuidados, grabados nítidos, desgaste de pavonado en aristas y partes móviles funcionalmente exactas (corredera, cerrojo, guardamanos).',
      'Hacer que las Armas Conmemorativas brillen por historia grabada, materiales nobles desgastados y animaciones de inspección sin alterar jamás silueta ni miras competitivas.',
    ],
    visualLanguage:
      'Ingeniería armera contemporánea verosímil (polímero mate, aluminio anodizado, acero pavonado, madera aceitada en escopetas clásicas y sujeciones improvisadas con cinta aislante o paracord en variantes de campo).',
    mandatoryRules: [
      'Ninguna apariencia de arma o Arma Conmemorativa (`Live Ops v1.2.5`) puede modificar las miras de hierro/ópticas aumentando campo de visión o transparencia respecto al arma base (cero Pay-to-Win visual).',
      'Las texturas de Viewmodel en 1ª persona se aíslan en presupuesto dedicado (`2048px`) y se sustituyen por modelo optimizado de mundo (`512px`, ~2.5k tris) cuando las porta otro jugador a distancia (`TB-30`, `AB-45`).',
    ],
    qualityStandards: [
      'Rig limpio de partes móviles (`Trigger`, `Slide`, `Magazine`, `Bolt`, `Safety`) para sincronía exacta con `AudioManager` y `CombatManager`.',
    ],
    practicalExamples: [
      'La "Escopeta 12G Centinela del Faro" conmemorativa sustituye el plástico negro por nogal salino oscurecido, receptor de latón envejecido con coordenadas del Cabo grabadas y bocacha de acero cepillado manteniendo exactamente la misma longitud y mira de punto frontal.',
    ],
    commonMistakes: [
      'Skins de armas cubiertas de oro brillante espejo o partículas flotantes de fantasía que rompen la atmósfera contenida del Estrecho.',
    ],
    technicalConstraints:
      'Separación de capa de renderizado o Near Clip calibrado en Viewmodel para impedir que el cañón atraviese paredes al acercarse (`TB-27`).',
    gameplayImpact:
      'El tamaño y forma distintiva de cada arma permite identificar desde 30m si un rival lleva escopeta o rifle (`GDB-05`, `GDB-31`).',
    narrativeRelation:
      'Las armas conmemorativas documentan historias de defensa portuaria y figuras legendarias del Estrecho.',
    approvalCriteria: [
      'Validación de alineación de mira ADS (Aim Down Sights), recarga sin clipping y comparativa de silueta frente a versión estándar.',
    ],
    gdbDependencies: ['GDB-05', 'GDB-16', 'GDB-31', 'GDB-38'],
    tbDependencies: ['TB-25', 'TB-26', 'TB-27', 'TB-38'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-GDB-1.0', 'PE-TB-1.0'],
    crossReferences: ['AB-10', 'AB-26', 'AB-40', 'AB-41'],
  },
  {
    id: 'ab_31',
    number: 31,
    code: 'AB-31',
    partId: 'ab_part_6_props_vehicles_interiors',
    title: 'Vehículos terrestres',
    ownerRole: 'Vehicle Art Lead & Technical Artist',
    artisticIntent:
      'Diseñar los vehículos conducibles (`Todoterreno 4x4`, `Camioneta de Suministros` y futuros transportes terrestres) y pecios estáticos de carreteras como máquinas robustas, utilitarias y profundamente ligadas a la vida logística del Estrecho.',
    visualObjectives: [
      'Diferenciar instantáneamente un vehículo funcional utilizable (neumáticos inflados, cristales íntegros o ligeramente sucios, faros limpios, pintura de carrocería legible) de una carcasa decorativa quemada o sin ruedas.',
      'Integrar la categoría de `Decoración de vehículos` y `Vehículos Especiales` (`Live Ops v1.2.5`) manteniendo exactamente las mismas dimensiones físicas, alturas de ventanilla y puntos de montaje.',
    ],
    visualLanguage:
      'Carrocerías utilitarias europeas/mediterráneas años 2000–2024 modificadas ligeramente con defensas tubulares, bacas de techo, bidones de combustible visibles y capas dinámicas de barro seco en pasos de rueda.',
    mandatoryRules: [
      'Los Vehículos Especiales de tienda (`ADR-003`) jamás alteran tamaño de ventanillas (protección balística), altura de chasis ni ancho de colisión respecto al modelo estándar de `VehicleManager`.',
      'Todos los vehículos conducibles deben tener faros delanteros, luces de freno e indicador visual claro en el tapón/indicador cuando están sin combustible (`GDB-18`).',
    ],
    qualityStandards: [
      'Suspensión y giro de ruedas vinculados a huesos físicos reales (`WheelColliders` / `TB-23`), cristales con transparencia controlada para ver si hay ocupantes dentro.',
      'Presupuesto PC: 40k–60k tris; Móvil LOD1: 18k–25k tris.',
    ],
    practicalExamples: [
      'La "Camioneta de Suministros" incluye caja trasera abierta donde se visualizan bidones o cajas según carga, mientras la edición especial "Correo del Faro" luce pintura blanca/ámbar desgastada, sirena apagada clásica y matrícula histórica manteniendo potencia y blindaje idénticos.',
    ],
    commonMistakes: [
      'Usar coches deportivos brillantes recién encerados que parecen sacados de un concesionario en mitad de un desguace costero.',
    ],
    technicalConstraints:
      'Los vehículos decorativos destruidos en carretera comparten 2–3 modelos comprimidos sin huesos móviles ni materiales transparentes para ahorrar memoria (`TB-23`, `TB-30`).',
    gameplayImpact:
      'Lectura inmediata de disponibilidad de vehículo, número de pasajeros visibles y cobertura dinámica en tiroteos (`GDB-18`, `GDB-31`).',
    narrativeRelation:
      'Refleja el parque móvil real del sur costero y el ingenio mecánico de supervivencia.',
    approvalCriteria: [
      'Prueba de entrada/salida de conductor y pasajero sin clipping, prueba de faros nocturnos y contraste en niebla.',
    ],
    gdbDependencies: ['GDB-18', 'GDB-30', 'GDB-38'],
    tbDependencies: ['TB-23', 'TB-25', 'TB-27', 'TB-38'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-TB-1.0', 'PE-GDB-1.0'],
    crossReferences: ['AB-10', 'AB-32', 'AB-35', 'AB-45'],
  },
  {
    id: 'ab_32',
    number: 32,
    code: 'AB-32',
    partId: 'ab_part_6_props_vehicles_interiors',
    title: 'Embarcaciones',
    ownerRole: 'Vehicle Art Lead & Environment Art Director',
    artisticIntent:
      'Dar a la navegación marítima su propia personalidad visual icónica dentro de PROJECT ESTRECHO: lanchas semirrígidas (RHIB), barcas pesqueras adaptadas de madera/fibra, patrulleras de la Guardia y variantes cosméticas navales.',
    visualObjectives: [
      'Asegurar que cada embarcación parezca diseñada para soportar el fuerte oleaje real del Estrecho (francobordo creíble, defensas laterales, bitas de amarre, consola con parabrisas salpicado).',
      'Hacer destacar las embarcaciones sobre el azul oscuro del agua mediante flotadores grises/naranjas desaturados, cascos blancos salinos o bandas identificativas de puerto.',
    ],
    visualLanguage:
      'Ingeniería naval mediterránea: fibra de vidrio con línea de flotación teñida de verde algas/óxido, motores fueraborda detallados que giran físicamente al timonear, luces de navegación babor (rojo) y estribor (verde) sutiles.',
    mandatoryRules: [
      'Cada embarcación incorpora un plano oculto de "Water Mask" en su casco interior para impedir que el mesh del agua atraviese visualmente la bañera o suelo del bote (`TB-24`, `AB-19`).',
      'Las `Apariencias de barcos` de Tienda (`Live Ops v1.2.5`) solo alteran librea, nombre pintado en amura y acabado de materiales manteniendo geometría de flotabilidad idéntica.',
    ],
    qualityStandards: [
      'Animación de hélice + inclinación física del motor fueraborda + espuma de proa y estela de popa vinculadas a velocidad en nudos (`AB-41`).',
    ],
    practicalExamples: [
      'La lancha patrullera ligera de la Guardia combina flotadores gris grafito, puente con foco orientable, matrícula naval estarcida y banda azul cobalto reglamentaria.',
    ],
    commonMistakes: [
      'Ver olas traspasando visualmente el suelo donde están de pie los pasajeros por olvidar el volumen de recorte del agua.',
    ],
    technicalConstraints:
      'Masking de agua en embarcaciones implementado con Stencil Buffer ligero en PC/Tablet y corte por vértice o máscara barata en Móvil (`TB-24`, `TB-30`).',
    gameplayImpact:
      'Facilita distinguir a distancia el tipo y facción de un barco acercándose por el Estrecho y asegura buena visibilidad para el piloto en temporal (`GDB-19`, `GDB-29`).',
    narrativeRelation:
      'Los barcos representan libertad, comercio entre orillas y peligro de patrullas o contrabandistas en aguas abiertas.',
    approvalCriteria: [
      'Test de navegación en oleaje máximo (`Temporal de Levante`) comprobando cero agua atravesando la cubierta interior y estelas limpias.',
    ],
    gdbDependencies: ['GDB-19', 'GDB-20', 'GDB-29', 'GDB-38'],
    tbDependencies: ['TB-24', 'TB-25', 'TB-27', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'Live Ops v1.2.5', 'PE-GDB-1.0'],
    crossReferences: ['AB-18', 'AB-19', 'AB-31', 'AB-41'],
  },
  {
    id: 'ab_33',
    number: 33,
    code: 'AB-33',
    partId: 'ab_part_6_props_vehicles_interiors',
    title: 'Objetos interactivos',
    ownerRole: 'Principal Concept Artist & UI Art Director',
    artisticIntent:
      'Establecer un lenguaje visual diegético inequívoco para todo objeto recogible, abrible, reparable, crafteable o peligroso (botiquines, cajas de suministro, generadores, mesas de trabajo, bidones explosivos y construcciones del jugador) sin abusar de brillos arcade artificiales.',
    visualObjectives: [
      'Hacer que el jugador detecte un botiquín o caja de munición en una habitación desordenada en menos de 1 segundo por su contraste de forma, color y luz suave.',
      'Integrar visualmente las 5 construcciones del jugador (`Fogata`, `Barricada`, `Muro de chatarra`, `Baliza de luz`, `Torreta centinela`) con estética artesanal coherente.',
    ],
    visualLanguage:
      'Siluetas limpias + etiqueta cromática naturalista (cajas médicas blancas con cruz/banda carmín limpia; munición verde militar con marca amarilla; electrónica azul técnico; combustible rojo óxido) y sutil contorno o reflejo limpio al estar al alcance de interacción.',
    mandatoryRules: [
      'Prohibido colocar columnas de luz neón verticales gigantes o halos giratorios tipo arcade sobre ítems tirados en el suelo; usar resaltado sutil en borde al enfocar y contraste físico natural.',
      'El fantasma de previsualización al construir (`BuildingManager`) usa dos estados altamente contrastados y accesibles: cian/ámbar translúcido con patrón diagonal cuando es colocable, carmín con tramado rayado cuando hay colisión (`AB-47`, `TB-22`).',
    ],
    qualityStandards: [
      'Escala hero ligeramente superior (+10–15%) únicamente en ítems pequeños críticos sobre el suelo (vendas, cargadores, analgésicos) para legibilidad en pantallas móviles.',
    ],
    practicalExamples: [
      'Una Torreta Centinela colocada por el jugador muestra un trípode de tubería soldada, batería de camión sujeta con cinchas, cámara óptica ámbar que parpadea sutilmente al rastrear y cargador lateral legible.',
    ],
    commonMistakes: [
      'Modelar vendas o cajas de antibióticos de tamaño 100% microscópico que desaparecen entre la hierba del suelo en un smartphone.',
    ],
    technicalConstraints:
      'El resaltado de interacción al mirar un objeto usa una pasada de Fresnel ligera o cambio suave de emisión en material, evitando efectos de Outline de postprocesado full-screen caros en móviles (`TB-30`).',
    gameplayImpact:
      'Acelera el loot bajo presión de combate y reduce errores al construir defensas en plena oleada (`GDB-11`, `GDB-13`, `GDB-17`).',
    narrativeRelation:
      'Las etiquetas impresas, logotipos de farmacia del Estrecho y acabados artesanales enriquecen el mundo.',
    approvalCriteria: [
      'Test de detección de 10 objetos distintos esparcidos en una estancia en sombra sobre pantalla móvil de 6 pulgadas.',
    ],
    gdbDependencies: ['GDB-11', 'GDB-13', 'GDB-16', 'GDB-17', 'GDB-35'],
    tbDependencies: ['TB-19', 'TB-22', 'TB-27', 'TB-30'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'UI/UX', 'QA Bible'],
    crossReferences: ['AB-08', 'AB-16', 'AB-35', 'AB-38', 'AB-47'],
  },
  {
    id: 'ab_34',
    number: 34,
    code: 'AB-34',
    partId: 'ab_part_6_props_vehicles_interiors',
    title: 'Interiores',
    ownerRole: 'Environment Art Director & Lighting Lead',
    artisticIntent:
      'Construir interiores habitables, tiendas, almacenes, clínicas de campaña y refugios personalizables de jugadores (`Decoración de viviendas` en `Live Ops v1.2.5`) que ofrezcan intimidad atmosférica, rutas claras de saqueo y transición lumínica fluida con el exterior.',
    visualObjectives: [
      'Asegurar que cada interior tenga identidad funcional instantánea (vivienda abandonada, ferretería marítima, dispensario médico, puesto aduanero) mediante mobiliario ancla y composición.',
      'Soportar la personalización de refugios (`Decoración de viviendas` y `Mascotas de refugio` y `Música para refugios`) con puntos de anclaje ordenados (`Sockets`) sin romper rutas de navegación.',
    ],
    visualLanguage:
      'Paredes interiores de yeso encalado o pintura pastel envejecida (verde menta lavado, crema cálido), baldosas hidráulicas o terrazo típico mediterráneo, persianas filtrando tiras de sol y polvo flotante en habitaciones cerradas.',
    mandatoryRules: [
      'Cada habitación enterable debe contar con al menos 2 salidas o 1 puerta + ventana franqueable en combate para impedir encerronas injustas en PvP (`GDB-08`, `GDB-31`).',
      'En refugios personalizables, los ítems decorativos de Tienda se colocan en zonas seguras designadas que jamás bloquean cofres, bancos de crafteo ni camas de guardado.',
    ],
    qualityStandards: [
      'Control estricto de exposición ocular entre exterior brillante y habitaciones interiores mediante volúmenes de transición suaves (`AB-24`, `AB-43`).',
    ],
    practicalExamples: [
      'En un refugio de jugador en Nueva Ceuta, las losetas hidráulicas reflejan suavemente la luz cálida de una lámpara de mesa mientras una mascota de refugio descansa junto a la estantería de suministros y un viejo receptor reproduce la música desbloqueada en tienda.',
    ],
    commonMistakes: [
      'Llenar pasillos estrechos con sillas físicas que bloquean al personaje al retroceder disparando.',
    ],
    technicalConstraints:
      'Portales de oclusión en puertas y ventanas que ocultan props interiores al estar fuera a más de 30m (`TB-12`, `TB-30`).',
    gameplayImpact:
      'El diseño claro de habitaciones facilita el CQB (combate cercano), el loot eficiente y la satisfacción emocional del hogar propio (`GDB-08`, `GDB-17`, `GDB-38`).',
    narrativeRelation:
      'Los interiores cuentan las historias íntimas de evacuaciones apresuradas, cartas dejadas en mesas y resistencia cotidiana.',
    approvalCriteria: [
      'Test de navegación en 1ª/3ª persona + prueba de colocación de 5 decoraciones de refugio + test de transición lumínica entrada/salida.',
    ],
    gdbDependencies: ['GDB-08', 'GDB-17', 'GDB-34', 'GDB-38'],
    tbDependencies: ['TB-12', 'TB-16', 'TB-22', 'TB-27'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-TB-1.0', 'Narrative Bible'],
    crossReferences: ['AB-12', 'AB-13', 'AB-24', 'AB-35', 'AB-36'],
  },
  {
    id: 'ab_35',
    number: 35,
    code: 'AB-35',
    partId: 'ab_part_6_props_vehicles_interiors',
    title: 'Props',
    ownerRole: 'Environment & Props Lead',
    artisticIntent:
      'Estandarizar la biblioteca masiva de objetos de ambientación (mobiliario urbano, equipamiento portuario, enseres domésticos, restos de campamento y chatarra) bajo criterios de reutilización inteligente, coherencia cronológica y optimización.',
    visualObjectives: [
      'Clasificar los props en 4 categorías de importancia visual y presupuesto: Hero Props (únicos/clave), Medium Props (coberturas/mobiliario), Small Props (ambientación mesa/suelo) y Micro Dressing (basura/hojas/piedras sin colisión).',
      'Evitar props anacrónicos o absurdos para el contexto contemporáneo del Estrecho.',
    ],
    visualLanguage:
      'Objetos tangibles del sur europeo-mediterráneo: sillas de plástico apilables blancas/verdes, bombonas de butano naranjas oxidadas (distintas de bidones explosivos de combate), cajas de fruta de plástico calado, palets de madera grisácea, postes eléctricos de hormigón con transformadores.',
    mandatoryRules: [
      'Los Small Props y Micro Dressing sobre mesas o suelo jamás deben tener colliders complejos que afecten el movimiento del jugador o el rendimiento de `Physics` (`TB-25`).',
      'Prohibido usar bombonas domésticas con color idéntico al de barriles explosivos interactivos salvo si realmente pueden detonar en gameplay (`AB-33`).',
    ],
    qualityStandards: [
      'Empaquetado en Atlas maestros (Props Atlas Urban / Port / Domestic) de máximo 2048px compartidos entre decenas de objetos para maximizar `SRP Batcher`.',
    ],
    practicalExamples: [
      'Una terraza abandonada frente al puerto combina 3 sillas de plástico volcadas (sin colisión propia individual), una mesa metálica (collider caja simple), una radio portátil rota y tazas cerámicas fusionadas en un único prefab de conjunto.',
    ],
    commonMistakes: [
      'Cada taza, botella y lata del escenario siendo un GameObject separado con Rigidbody activo consumiendo CPU.',
    ],
    technicalConstraints:
      'Fusionar agrupaciones estáticas de props pequeños (`Static Batching` / `Prefab Merge`) y aplicar Culling agresivo por tamaño en pantalla (`Screen Relative Height < 2%` oculto en móviles `TB-30`, `AB-45`).',
    gameplayImpact:
      'Aporta credibilidad y cobertura sin entorpecer desplazamientos tácticos ni saturar al jugador buscando objetos realmente interactivos.',
    narrativeRelation:
      'Pequeñas viñetas de props (maletas junto a un muelle, velas junto a fotos) transmiten drama humano sin una sola línea de diálogo.',
    approvalCriteria: [
      'Revisión de lista de materiales por prefab (< 2 materiales por prop) y comprobación de capa de colisión correcta.',
    ],
    gdbDependencies: ['GDB-07', 'GDB-08', 'GDB-09'],
    tbDependencies: ['TB-13', 'TB-25', 'TB-27', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-06', 'AB-11', 'AB-33', 'AB-34', 'AB-45'],
  },
  {
    id: 'ab_36',
    number: 36,
    code: 'AB-36',
    partId: 'ab_part_6_props_vehicles_interiors',
    title: 'Señalética',
    ownerRole: 'UI Art Director & Environment Art Director',
    artisticIntent:
      'Integrar un sistema diegético de orientación en el mundo (carteles viales del Estrecho, numeración portuaria, pintadas estarcidas de facciones, señales de peligro biológico y rótulos comerciales) que permita jugar y orientarse con mínima dependencia del minimapa.',
    visualObjectives: [
      'Unificar un diseño gráfico ficticio propio para señales de tráfico costeras, placas de calles de Nueva Ceuta y rotulación industrial de Puerto Bahía.',
      'Permitir que símbolos y flechas pintadas por supervivientes guíen hacia agua potable, refugios de la Hermandad o adviertan de zonas infectadas.',
    ],
    visualLanguage:
      'Tipografía geométrica limpia de señalización vial europea desgastada por el sol + pintura en espray/plantilla cruda aplicada por facciones sobre hormigón y chapa.',
    mandatoryRules: [
      'Todas las indicaciones críticas de dirección entre POIs (`Puerto Bahía`, `Nueva Ceuta`, `Cabo Negro`, `Desguace Este`) deben ser legibles a 25–30 metros sin zoom en resolución 1080p/tablet.',
      'Mantener coherencia bilingüe/ficticia regional realista en cartelería pública sin copiar placas de organismos gubernamentales reales.',
    ],
    qualityStandards: [
      'Uso de un único Atlas de Señalética + Decals nítidos con Mipmap Bias ajustado para evitar texto borroso en ángulo oblicuo (Anisotropic Filtering).',
    ],
    practicalExamples: [
      'En un cruce de carretera costera, una señal metálica doblada indica `PUERTO BAHÍA -> 1.2 km` y `CABO NEGRO <-`, mientras debajo una plantilla amarilla de la Hermandad señala un faro hacia un sendero seguro.',
    ],
    commonMistakes: [
      'Carteles con texto tan minúsculo o comprimido en mipmaps que parecen manchas ilegibles incluso pegado a ellos.',
    ],
    technicalConstraints:
      'Texturas de señalética marcadas como `ASTC 4x4` de alta calidad en móviles para preservar nitidez tipográfica (`TB-30`, `AB-39`).',
    gameplayImpact:
      'Hace viable jugar con HUD reducido/inmersivo (`GDB-06`, `GDB-09`, `GDB-34`) y comunica control territorial de facciones (`GDB-25`).',
    narrativeRelation:
      'La superposición de cartelería institucional previa sobre pintadas urgentes post-crisis cuenta la transformación del poder en el Estrecho.',
    approvalCriteria: [
      'Prueba de lectura desde vehículo en movimiento a velocidad media en PC y smartphone.',
    ],
    gdbDependencies: ['GDB-06', 'GDB-09', 'GDB-25', 'GDB-34'],
    tbDependencies: ['TB-27', 'TB-30'],
    affectedBiblesOnChange: ['Narrative Bible', 'Level Design', 'UI Design'],
    crossReferences: ['AB-13', 'AB-14', 'AB-28', 'AB-38', 'AB-39'],
  },
  {
    id: 'ab_37',
    number: 37,
    code: 'AB-37',
    partId: 'ab_part_7_ui_animation_vfx',
    title: 'UI visual',
    ownerRole: 'UI Art Director',
    artisticIntent:
      'Establecer el lenguaje gráfico de menús, HUD táctico, inventario, mapa, tienda oficial y Pase del Estrecho: elegante, editorial, legible bajo luz solar o nocturna y perfectamente adaptado a ratón/teclado, mando y pantallas táctiles.',
    visualObjectives: [
      'Alinear la estética del UI con la identidad del Estrecho: pizarra marina oscura (`#0B0D10` / `#11151B`), divisores capilares sutiles (`#242B35`) y acento único Ámbar Faro (`#D97706`) reservado a acciones activas y focos.',
      'Eliminar ruido ornamental ("AI slop"): cero cápsulas decorativas innecesarias, cero puntos parpadeantes falsos, cero telemetría artificial en el HUD.',
    ],
    visualLanguage:
      'Minimalismo táctico editorial ("Maritime Tactical Editorial"): superficies planas limpias con separación espacial y líneas de 1px, ausencia total de bordes gruesos laterales decorativos (`border-l-4` prohibido), jerarquía tipográfica nítida y numeración tabular alineada.',
    diagramAscii:
      '[ARQUITECTURA VISUAL DE INTERFAZ PE-AB-1.0]\n' +
      'Lienzo Base (60%): #0B0D10 Pizarra Oscura | Superficie (30%): #11151B + Borde 1px #242B35\n' +
      'Acento CTA (10%): #D97706 Ámbar Faro      | Texto Primario: #F5F7FA / Secundario: #9AA4B2\n' +
      'Estados: Salud #16A34A | Alerta/Infección #D97706 | Crítico #DC2626 (siempre con etiqueta/icono)',
    mandatoryRules: [
      'HUD limpio en exploración: barras vitales, brújula/radar discreto, arma equipada y notificaciones efímeras ocupan menos del 12% del área de pantalla en PC y respetan zonas seguras de pulgar y notch en móviles/tablets (`GDB-34`, `AB-47`).',
      'Toda pantalla UI debe escalar limpiamente a través de los perfiles PC, Tablet y Teléfono Móvil con áreas táctiles >= 44px en controles móviles.',
      'Prohibido usar texto en mayúsculas sostenidas con tracking exagerado o prefijos pseudo-código (`//`, `>_`) en etiquetas de UI.',
    ],
    qualityStandards: [
      'Contraste WCAG AA garantizado (>= 4.5:1 texto normal, >= 3:1 componentes) sobre cualquier fondo del juego mediante scrims oscuros calibrados.',
      'Transiciones de paneles en <= 180ms usando curvas suaves sin bloquear entrada inmediata del jugador.',
    ],
    practicalExamples: [
      'El menú principal y la pantalla de Tienda Oficial muestran paneles limpios de pizarra oscura sobre ilustraciones nítidas del Estrecho, destacando exclusivamente la acción primaria en Ámbar Faro con cifras de CR/FL en fuente monoespaciada tabular.',
    ],
    commonMistakes: [
      'Llenar tarjetas de inventario de bordes luminosos de neón, degradados púrpuras, píldoras de etiquetas apiladas y textos ilegibles sobre fondo fotográfico sin scrim.',
    ],
    technicalConstraints:
      'Construido en Unity UI Toolkit (UXML/USS) con Atlas UI unificado y renderizado sin sombras Gaussianas pesadas por cuadro en móviles (`TB-27`, `TB-30`).',
    gameplayImpact:
      'Permite gestionar inventario, crafteo y comercio rápidamente en mitad de zonas tensas sin confusión ni errores de clic/toque (`GDB-13`, `GDB-34`, `GDB-35`).',
    narrativeRelation:
      'Mantiene el tono maduro, serio y operativo del universo sin romper la inmersión atmosférica.',
    approvalCriteria: [
      'Auditoría visual en 1440p PC, iPad Pro y teléfono 6.1" con comprobación de contraste WCAG AA y ergonomía táctil.',
    ],
    gdbDependencies: ['GDB-06', 'GDB-34', 'GDB-35', 'GDB-38'],
    tbDependencies: ['TB-28', 'TB-29', 'TB-30', 'TB-39'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-07', 'AB-08', 'AB-38', 'AB-39', 'AB-47'],
  },
  {
    id: 'ab_38',
    number: 38,
    code: 'AB-38',
    partId: 'ab_part_7_ui_animation_vfx',
    title: 'Iconografía',
    ownerRole: 'UI Art Director & Icon Artist',
    artisticIntent:
      'Crear un sistema de iconografía coherente, instantáneamente legible a 16px en HUD móvil y a 128px en inventario/tienda, que unifique ítems, armas, estados metabólicos, construcciones, clima y navegación.',
    visualObjectives: [
      'Diferenciar limpiamente dos familias icónicas: Iconos funcionales de interfaz (trazo geométrico limpio 1.5px–2px estilo técnico naval) e Iconos de ítems/recompensas (siluetas de render/ilustración limpia con alto contraste sobre fondo oscuro).',
      'Eliminar toda dependencia cultural ambigua o lenguaje icónico inconsistente entre plataformas.',
    ],
    visualLanguage:
      'Trazos geométricos consistentes en rejilla de 24×24px con esquinas ligeramente biseladas coherentes con el lenguaje formal (`AB-06`), sin rellenos abigarrados.',
    mandatoryRules: [
      'Cada estado negativo (`Hambre`, `Sed`, `Infección`, `Frío/Tormenta`, `Combustible bajo`) posee un pictograma exclusivo inequívoco además de su color, garantizando lectura daltónica (`AB-47`, `GDB-35`).',
      'Prohibido usar iconos genéricos decorativos junto a títulos o tablas; cada icono cumple función clara de navegación o reconocimiento rápido.',
    ],
    qualityStandards: [
      'Test de silueta en 16×16px: todo icono de HUD debe seguir siendo identificable a ese tamaño sin emborronarse.',
    ],
    practicalExamples: [
      'La moneda gratuita `CR` (Créditos del Estrecho) usa un icono octogonal metálico con trazo interior limpio de puente/estrecho, mientras `FL` (Faros) usa el perfil geométrico de un haz de faro distintivo para nunca confundirse al comprar.',
    ],
    commonMistakes: [
      'Mezclar iconos de trazo fino vectorial en una pestaña con iconos sólidos pixelados o ilustraciones detalladas en la pestaña contigua.',
    ],
    technicalConstraints:
      'Iconos de HUD exportados como SVG vectoriales o MSDF (Multi-channel Signed Distance Field) para nitidez perfecta en cualquier DPI de PC, Tablet y Móvil (`TB-28`–`TB-30`).',
    gameplayImpact:
      'Acelera la lectura periférica de estados críticos de supervivencia y selección rápida de armas/botiquines (`GDB-11`, `GDB-13`, `GDB-34`).',
    narrativeRelation:
      'Los símbolos de facciones, eventos y rangos del Pase del Estrecho refuerzan el imaginario marítimo y territorial.',
    approvalCriteria: [
      'Validación en matriz de tamaños (16px, 24px, 48px, 96px) y revisión de ambigüedad con usuarios nuevos.',
    ],
    gdbDependencies: ['GDB-11', 'GDB-13', 'GDB-34', 'GDB-35'],
    tbDependencies: ['TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'Business Bible'],
    crossReferences: ['AB-33', 'AB-36', 'AB-37', 'AB-39', 'AB-47'],
  },
  {
    id: 'ab_39',
    number: 39,
    code: 'AB-39',
    partId: 'ab_part_7_ui_animation_vfx',
    title: 'Tipografía',
    ownerRole: 'UI Art Director',
    artisticIntent:
      'Definir la jerarquía tipográfica oficial (regla 2+1 familias) tanto en el juego como en sus herramientas y documentación, combinando carácter editorial autoritativo con legibilidad cristalina en pantallas móviles y tablas económicas.',
    visualObjectives: [
      'Combinar una familia Display condensada/robusta con personalidad táctica-editorial (`Rajdhani` / `Barlow Condensed` o equivalente con licencia) para títulos principales, sectores y cabeceras de capítulo.',
      'Emplear una familia Sans limpia y humanista de alta legibilidad (`IBM Plex Sans` / `Plus Jakarta Sans`) para descripciones, diálogos, misiones y UI.',
      'Usar estrictamente una familia Monoespaciada Tabular (`JetBrains Mono` / `IBM Plex Mono`) para coordenadas, munición, pesos, precios CR/FL, tiempos y matrices técnicas.',
    ],
    visualLanguage:
      'Jerarquía clara mediante contraste de escala y peso (solo Regular 400 y SemiBold/Bold 600–700 activos), interlineado generoso (1.45–1.65) y compensación óptica sutil en texto claro sobre oscuro.',
    mandatoryRules: [
      'Prohibido usar fuentes por defecto genéricas o cansinas (`Arial`, `Roboto` cruda, `Inter` como fuente única) y prohibido exceder 2 familias principales + 1 monoespaciada.',
      'Todos los números dinámicos (vida, balas, distancia, cronómetros, mercado CR/FL) deben usar `tabular-nums` para evitar vibración horizontal del texto cuando cambian cada segundo.',
      'Tamaño mínimo de cuerpo en móvil legible equivalente a 13–14px escalables hasta >= 18px mediante ajustes de accesibilidad (`GDB-35`, `AB-47`).',
    ],
    qualityStandards: [
      'Renderizado obligatorio mediante TextMeshPro SDF (Signed Distance Field) con ligero contorno/sombra sutil únicamente cuando se superpone sobre mundo 3D luminoso.',
    ],
    practicalExamples: [
      'En el marcador de un sector: título "PUERTO BAHÍA" en Display Bold con ancho contenido, subtítulo descriptivo en Sans Regular y distancia `142 m` en Mono Tabular.',
    ],
    commonMistakes: [
      'Usar fuentes display muy estrechas y ornamentadas para párrafos largos de lore o diálogos cansando la vista en 30 segundos.',
    ],
    technicalConstraints:
      'Fallbacks completos de glifos incluidos para localización multilingüe (`ES`, `EN` y futuros idiomas) empaquetados en Atlas SDF dinámicos eficientes (`TB-30`).',
    gameplayImpact:
      'Garantiza comprensión rápida de misiones, costes de mercado y advertencias vitales sin detener el ritmo de juego (`GDB-34`, `GDB-35`).',
    narrativeRelation:
      'Los archivos `story_lore` y diálogos mantienen una cadencia editorial agradable que invita a leer la historia del Estrecho.',
    approvalCriteria: [
      'Test de lectura a 1 metro en PC, distancia normal en Tablet y brazo extendido en smartphone de gama media.',
    ],
    gdbDependencies: ['GDB-26', 'GDB-34', 'GDB-35'],
    tbDependencies: ['TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['Localization', 'PE-GDB-1.0'],
    crossReferences: ['AB-36', 'AB-37', 'AB-38', 'AB-47'],
  },
];
