# PROJECT ESTRECHO — WORLD MASTER PLAN 1.0

**Código:** `PE-WMP-1.0` · **Estado:** **OFICIAL · VIGENTE PARA PRODUCCIÓN** · **Versión:** `1.0` · **Fecha:** 2026-12-07
**Basado en Dictamen:** PE-WMPR-1.0 (APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES)
**Archivo Oficial de Plano:** `/assets/aistudio/7CDB7520-E603-4B1B-AE08-C93BF5C55BA9_a9965409.png`

> Documento rector de geografía de producción para PROJECT ESTRECHO. Declara el plano evaluado como la única referencia espacial oficial y congela su topografía, costas, islas, núcleos urbanos y ejes viarios frente a alteraciones unilaterales.

## Cláusulas Oficiales de Gobierno Geográfico

### Cláusula 1. Declaración de Plano Oficial de Producción
Se declara formalmente el plano oficial revisado en `PE-WMPR-1.0` como el Mapa Oficial de Producción de PROJECT ESTRECHO en todas las plataformas (PC Desktop, Tablet y Móvil 6 GB RAM). Toda referencia en terrenos 3D, navmesh, cine, marketing y navegación táctica deberá construirse sobre su trazado.
- *Referencia verificable:* `OFFICIAL_WMP_MAP_ASSET + WMPR_MAP_PINS (16 nodos maestros)`

### Cláusula 2. Congelación Geográfica y Control del Comité
Cualquier modificación futura de la geografía macro —incluyendo líneas de costa, posición o escala de ciudades, islas, montañas, carreteras principales, autopistas, ferrocarril o límites regionales— queda terminantemente prohibida sin justificación técnica/de diseño documentada y aprobación expresa del Comité Oficial de Revisión del Mundo y Comité de Revisión de Biblias (`PE-MI-1.0`).
- *Referencia verificable:* `PE-MI-1.0 Reglas 1 y 4 · Comité Oficial de Revisión del Mundo`

### Cláusula 3. Registro en el Master Index para World Design
Se registra `WORLD MASTER PLAN 1.0 (PE-WMP-1.0)` junto con su auditoría de origen (`PE-WMPR-1.0`) en el catálogo oficial de documentos fundacionales y matriz de trazabilidad del `MASTER INDEX 1.0 (PE-MI-1.0)` como referencia única de World Design, sin alterar ninguna Biblia de Precedencia 1–8.
- *Referencia verificable:* `PE-MI-1.0 · OFFICIAL_DOCUMENT_CATALOG & MASTER_TRACEABILITY_SUMMARY`

### Cláusula 4. Compatibilidad Certificada de Streaming 400 × 400 m (Sprint 0)
Se confirma la compatibilidad total entre el trazado espacial de `PE-WMP-1.0` y el sistema de streaming por cuadrantes de 400 × 400 metros e histéresis de 40 metros implementado en Sprint 0 (`PE-S0-1.0`), clasificando sectores en `LandDense`, `LandRural`, `CoastPort`, `IslandNode`, `OceanOnly` y `ExpansionGate` para cumplir el techo móvil de 2.4 GB activos.
- *Referencia verificable:* `PE-S0-1.0 (S0-25, ADR-S0-006) · /src/engine/kernel/SceneStreamContract.ts`

### Cláusula 5. Línea Base Oficial de Ciclo Completo (VS → Live Operations)
A partir de la firma de este estatuto, `PE-WMP-1.0` pasa a ser la base obligatoria para la construcción progresiva de `Vertical Slice`, `Alpha`, `Beta`, `Release Candidate`, `Gold Master` y la hoja de ruta a cinco años de `Live Operations`, integrando los 6 ajustes menores no destructivos (`AJ-WMP-01..06`) en capa táctica y nivel antes de cerrar Vertical Slice.
- *Referencia verificable:* `PE-PR-1.0 · PE-QA-1.0 · PE-MDP-1.0 · Live Ops v1.2.5`

## Compatibilidad con Streaming 400 × 400 m (Sprint 0)
Certificado al 100 % con el contrato `SceneStreamContract` de Sprint 0 (`PE-S0-1.0`): partición en cuadrantes modulares de 400 × 400 metros, histéresis de 40 metros, límites de carga concurrente (PC = 4 / Tablet = 2 / Móvil 6 GB = 1), celdas marítimas `OceanOnly` ligeras y aislamiento modular Addressables para expansiones.

## Catálogo Oficial de Nodos Geográficos Maestros (16)
| ID | Nombre | Categoría | Fase | Facción Canónica | Coord. (X, Z) | Etiqueta Streaming | Ajuste Menor / Nota |
|---|---|---|---|---|---|---|---|
| `pin_sierra` | **Sierra de los Alcornocales** | Bioma / Frontera | Expansión Anual | Hijos de la Sierra (Montaraces) | (1280, 320) | `ExpansionGate` | Sellar desfiladeros norte con controles/túnel A-369 en Año 0 y poblar faldas iniciales con atalayas. |
| `pin_valle_verde` | **Valle Verde** | Ciudad / Pueblo | Lanzamiento Base | Hermandad del Faro / Granjeros Locales | (304, 1024) | `LandRural` | AJ-WMP-02: Marcar perímetro seguro verde y añadir dispensario médico básico. |
| `pin_puerto_bahia` | **Puerto Bahía** | Ciudad / Pueblo | Lanzamiento Base | Guardia del Estrecho & Gremios Portuarios | (800, 1184) | `LandDense` | AJ-WMP-01: Añadir marcador de Hospital comarcal al oeste y Base de la Guardia en sector norte. |
| `pin_puerto_industrial` | **Puerto Industrial** | Puerto | Lanzamiento Base | Guardia del Estrecho / Contrabandistas | (1040, 1312) | `CoastPort` | Separar frontera de cuadrante 400×400m respecto al Aeropuerto para proteger techo de 2.4 GB móvil. |
| `pin_tarifa_norte` | **Tarifa Norte** | Faro / Costa | Lanzamiento Base | Hermandad del Faro | (272, 1584) | `CoastPort` | Añadir escalerillas/calas de rescate cada 250–300 m bajo los acantilados. |
| `pin_campos_sur` | **Campos del Sur** | Bioma / Frontera | Lanzamiento Base | Neutral / Disputado Cartel | (576, 1792) | `LandRural` | Sembrar muros bajos rurales e invernaderos semiderruidos como cobertura intermedia. |
| `pin_aeropuerto` | **Aeropuerto del Estrecho** | Aeropuerto | Expansión Anual | Consorcio Técnico del Aeropuerto | (896, 1856) | `ExpansionGate` | Delimitar perímetro de valla aeroportuaria como puerta Addressable independiente. |
| `pin_gibraltar` | **Gibraltar (Territorio del Peñón)** | Enclave Especial | Expansión Anual | Vigilantes del Peñón & Guardia | (1440, 944) | `ExpansionGate` | AJ-WMP-03/04: Emblema ficticio en UI (NB-10) + pin de Túnel interior y dársena oeste secundaria. |
| `pin_estrecho` | **Estrecho de Gibraltar (Canal)** | Bioma / Frontera | Lanzamiento Base | Globales / Cofradía / Cartel de la Bruma | (1632, 1392) | `CoastPort` | Etiquetar celdas de agua abierta como OceanOnly (< 12 MB RAM) en SceneStreamContract. |
| `pin_isla_palomas` | **Isla de las Palomas** | Isla | Expansión Anual | Cofradía Marítima / Neutral Disputada | (1632, 1840) | `IslandNode` | Garantizar embarcadero sur/norte legible con baliza de atraque rápido. |
| `pin_isla_faro` | **Isla del Faro** | Isla | Expansión Anual | Hermandad del Faro / Corsarios | (1248, 2192) | `IslandNode` | Registrar su haz rotatorio como Global Landmark independiente del chunk completo. |
| `pin_isla_tiranos` | **Isla de Tiranos** | Isla | Expansión Anual | Cartel de la Bruma / Contrabandistas | (1728, 2320) | `IslandNode` | Confirmar 2 calas de desembarco clandestino opuestas al muelle vigilado. |
| `pin_nueva_ceuta` | **Nueva Ceuta** | Ciudad / Pueblo | Lanzamiento Base | Cofradía de Armadores & Supervivientes | (2240, 1712) | `LandDense` | AJ-WMP-01/02: Añadir icono Hospital, ancla de puerto norte y microzona Segura verde en plaza/lonja. |
| `pin_monte_hacho` | **Monte Hacho** | Bioma / Frontera | Lanzamiento Base | Guardia / Supervivientes Fortificados | (2624, 1472) | `LandRural` | Añadir icono de Base Militar / galería de Túnel defensivo bajo la cumbre. |
| `pin_frontera_sur` | **Frontera Sur** | Ciudad / Pueblo | Lanzamiento Base | Guardia del Estrecho / Tensiones Locales | (2400, 2080) | `LandDense` | Garantizar paso lateral por costa/loma para evitar bloqueo PvP único sobre la carretera amarilla. |
| `pin_costa_levante` | **Costa de Levante** | Faro / Costa | Lanzamiento Base | Hermandad del Faro / Pescadores | (2704, 2368) | `CoastPort` | Sembrar micro-embarcadero y botín arrastrado para potenciar ruta oriental en lancha. |

## Línea Base de Hitos Oficiales (Vertical Slice → Live Operations)
- M2 — Vertical Slice (Costa Occidental, Puerto Bahía base, Tarifa/Valle Verde y travesía insular piloto)
- M3 — Alpha (Cierre geográfico jugable de ambas orillas base, carreteras A-7/A-369, ferrocarril y puertos)
- M4 — Beta & PTR (Estrés multijugador PvE/PvP, cuadrantes completos 400×400m y optimización móvil 6 GB)
- M5 — Release Candidate (Validación Sev-0, Zero-GC streaming soak test y certificación multiplataforma)
- M6 — Gold Master (Base cartográfica definitiva 1.0 bloqueada en Addressables)
- M7 — Live Operations 5+ Años (Acoplamiento sucesivo de Gibraltar, Aeropuerto, Islas y Sierra sobre este mismo WMP)

## Firmas de Certificación del Comité
- World Director — Comité Oficial de Revisión del Mundo
- Lead Level Designer — Aprobado con ajustes menores AJ-WMP-01..06
- Lead Environment Artist — Identidad visual y biomas certificados
- Technical World Architect — Rejilla 400×400m y presupuestos verificados
- Open World Director — Escalabilidad de mundo abierto y rutas confirmadas
- Principal Gameplay Designer — Flujo, supervivencia, PvE y PvP validados
- Production Director — Base oficial autorizada para VS → GM → Live Ops
