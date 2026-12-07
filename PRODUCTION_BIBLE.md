# PROJECT ESTRECHO — PRODUCTION BIBLE 1.0

**Código:** `PE-PR-1.0` · **Versión:** `1.0` · **Estado:** APROBADO · INTEGRADO EN MASTER INDEX 1.0 (PE-MI-1.0)
**Precedencia:** Precedencia Oficial #6 (Subordinada a GDB #1, TB #2, AB #3, NB #4 y Audio/Sonic #5) · **Fecha:** 2026-12-07

> Gobierno Ejecutivo, Organización del Estudio, Hitos, Pipelines, CI/CD, Calidad Multiplataforma y Operación a 5 Años

**Límite de No Redundancia:** PE-PR-1.0 no duplica reglas de diseño jugable (GDB), arquitectura de código (TB), paletas PBR (AB), lore/misiones (NB) ni buses/timbres sonoros (AU/SIM); organiza QUIÉN ejecuta cada entrega, CUÁNDO ocurre cada hito, CÓMO fluye el trabajo entre departamentos y QUÉ puertas bloqueantes validan la salida.

## Las 10 Reglas Fundamentales de Producción
1. Calidad antes que velocidad.
2. La planificación reduce riesgos.
3. La comunicación evita errores.
4. La documentación es la fuente oficial.
5. Las decisiones deben ser trazables.
6. La automatización debe eliminar tareas repetitivas.
7. Cada departamento debe conocer claramente sus responsabilidades.
8. El desarrollo debe ser escalable.
9. Todo cambio importante debe quedar registrado.
10. La producción debe favorecer la estabilidad a largo plazo.

## Reglas de Gobierno del Comité
- SUBORDINACIÓN AL CANON: Ningún hito, recorte de alcance o contrato externo puede alterar las reglas aprobadas en GDB, TB, AB, NB, AU o SIM sin dictamen previo del Comité de Revisión de Biblias.
- CERO CRUNCH ESTRUCTURAL: La desviación de capacidad se resuelve reordenando alcance secundario o moviendo ventanas con 6 semanas de antelación, jamás quemando al equipo ni rompiendo puertas de calidad.
- PUERTAS BLOQUEANTES MULTIPLATAFORMA: Ningún hito (VS, Alpha, Beta, RC, Gold Master, Parche Live) supera su Gate si falla simultáneamente la paridad funcional en PC, Tablet y Teléfono Móvil.

## Matriz RACI Oficial del Estudio
| Proceso / Puerta | Prod | Diseño | Ing | Arte | Narr | Audio | QA | LiveOps |
|---|---|---|---|---|---|---|---|---|
| Aprobación de Cambios en Biblias (Comité) | A | R | C | C | C | C | C | I |
| Definición y Sign-Off de Hitos (VS / Alpha / Beta / GM) | A | R | R | R | C | C | R | C |
| Gestión de Alcance, Backlog y Dependencias de Sprint | A | C | R | R | C | C | I | I |
| Integración CI/CD y Validación de Presupuestos Móvil/PC | I | I | A | R | I | R | R | C |
| Contratación y Validación de Proveedores Externos | A | C | C | R | I | R | C | I |
| Certificación de Tienda, Pase del Estrecho y Regla Anti-P2W | A | R | C | C | I | C | R | R |
| Calendario de Expansiones Anuales y Eventos Mundiales | A | C | C | C | R | C | C | R |
| Respuesta a Incidentes Severidad A/B en Vivo y Rollback | A | I | R | I | I | I | R | R |

## Puertas de Hitos Multiplataforma (Gates 01 → 09)
| Código | Etapa | Objetivo Principal | Criterio de Salida | Alcance | Firmantes |
|---|---|---|---|---|---|
| `GATE-01 · PREPROD` | **Preproducción y Prototipo Arquitectónico** | Validar pilares de diseño, arquitectura desacoplada EventBus/DataManager, tono visual/sonoro y métricas móvil/PC. | Biblias 1.0 fundacionales aprobadas, núcleo de 20 sistemas desacoplado compilando y métricas de frame-time preliminares medidas. | PC + Prototipo táctil Android/iOS | Studio Director · Technical Director · Game Director |
| `GATE-02 · VS` | **Vertical Slice (Sector Vigía Sur / Muestra Jugable)** | Demostrar la calidad AAA final en una porción representativa de 25 minutos con todos los sistemas integrados. | Iluminación 60-30-10 final, audio adaptativo y radio 144.8 activos, combate, crafteo, embarcación, guardado atómico y prueba ciega de 5 minutos superada. | PC (60fps) + Tablet + Móvil gama media (30fps) | Comité de Revisión de Biblias completo |
| `GATE-03 · ALPHA` | **Alpha (Feature Complete)** | Todas las mecánicas centrales, regiones base (1–4) y flujo completo de campaña jugables de principio a fin. | Feature Freeze cerrado; 0 sistemas críticos pendientes; red autoritativa y bucle Live Ops simulado operativos sin placeholders mecánicos. | PC + Tablet + Móvil (Cross-Save activo) | Executive Producer · Technical Producer · Design & Engineering Leads |
| `GATE-04 · BETA` | **Beta (Content & Asset Complete)** | Todo el arte final, las 50 misiones, doblaje, localización, audio y tienda anti-P2W integrados. | Content Freeze y Loc Lock completados; memoria móvil <= umbral TB-30; 0 defectos bloqueantes de progresión o pérdida de inventario. | PC + Android + iOS en servidores Staging / PTR interno | Senior Producer · QA Lead · Art & Narrative & Audio Directors |
| `GATE-05 · PTR / EA` | **Early Access / Public Test Realm (Opcional Controlado)** | Validar estabilidad de red bajo concurrencia real, economía P2P/Mercado Global y balanceo antes de lanzamiento pleno. | Telemetría de estrés verificada; 0 exploits económicos críticos; plan de mitigación ejecutado tras pruebas abiertas PTR. | Servidores PTR dedicados + Cross-play validado | Live Ops Lead · Technical Producer · Executive Producer |
| `GATE-06 · RC` | **Release Candidate (RC1 → RC Final)** | Build candidata idéntica a distribución pública sometida a regresión completa y pre-certificación de tiendas. | 0 bugs Severidad A (Crash/Data Loss/Security); cumplimiento estricto de checklist Apple App Store, Google Play y Steam. | Artefactos firmados PC, iOS, Android y Tablets | Technical Producer · QA Lead · Release Manager |
| `GATE-07 · GM` | **Gold Master (Congelación Final de Distribución)** | Sellar la build 1.0 inmutable y preparar el parche Día Uno acotado exclusivamente a ajustes seguros verificados. | Firma criptográfica verificada, notas de parche aprobadas y servidores de producción listos con runbooks activos. | Todas las tiendas oficiales y CDNs | Executive Producer · Studio Director · QA Lead |
| `GATE-08 · LAUNCH` | **Lanzamiento Mundial y Guardias 24/7** | Despliegue global coordinado sin colapsos de autenticación, cola ni economía, activando la primera rotación estacional. | Disponibilidad de servidores >=99.9%, soporte multilingüe activo y ventana de respuesta de hotfix <4 horas operativa. | Global Multiplataforma | Executive Producer · Live Ops Lead · Backend Lead |
| `GATE-09 · LIVE 5Y` | **Operación Live Ops (Temporadas, 8 Eventos y 4 Expansiones)** | Sostener ritmo anual constante sin degradar rendimiento móvil ni contradecir el canon aprobado. | Cada parche pasa PTR (>=2 semanas antes), mantiene paridad anti-P2W y respeta presupuestos de disco/RAM de lanzamiento. | Paridad continua PC / Tablet / Móvil | Live Ops Producer · QA Lead · Comité de Biblias |

## Cadencia de Producción a 5 Años (Live Operations)
| Horizonte | Expansión Mayor | Foco del Estudio | Temporadas y Eventos | Puerta Técnica y Calidad |
|---|---|---|---|---|
| **Año 0 · Lanzamiento Base** | Regiones Base 1–4 (Vigía Sur, Nueva Ceuta, Puerto Bahía, Puente/Pinar) + Campaña 50 Misiones | Consolidación 1.0, estabilidad de guardado/red, optimización móvil/PC y apertura del Pase del Estrecho Temporada 1. | Rotación completa de los 8 Eventos Mundiales (Temporal de Levante -> Año Nuevo). | 0 pérdidas de inventario, latencia estable y auditoría anti-P2W al 100%. |
| **Año 1 · Expansión Gibraltar** | El Peñón (Gibraltar): túneles calizos, Vigilantes del Peñón y tramas diplomáticas/secretas | Despliegue de la primera expansión mayor manteniendo el tamaño base móvil descargable mediante Addressables modulares. | Temporadas 2–5 + evento dedicado Operación Gibraltar renovado. | Validación de oclusión acústica subterránea (`AU-32`) y streaming vertical en Tablet/Móvil. |
| **Año 2 · Expansión Aeropuerto** | Complejo del Aeropuerto Costero y Consorcio Técnico (Dr. Tomás Galván) | Incorporación de sistemas de radares, queroseno, hangares industriales e investigación científica de la Espora Salina. | Temporadas 6–9 + integración narrativa continua en 144.8 MHz. | Revisión de memoria de textura y actualización de herramientas CI/CD sin romper partidas Año 0–1. |
| **Año 3 · Expansión Las Islas** | Las Islas del Estrecho: navegación avanzada, arrecifes y Cofradía Marítima | Expansión del ciclo naval, pesca/salvamento submarino ligero y combates entre embarcaciones bajo clima Beaufort. | Temporadas 10–13 + grandes regatas/eventos de Festival del Puerto. | Prueba de estrés de física naval sincronizada en servidor autoritativo para escuadras. |
| **Año 4 · Expansión La Sierra** | La Sierra del Estrecho: aldeas de montaña, presas hidroeléctricas e Hijos de la Sierra | Apertura de bioma vertical continental, rutas de agua limpia y gran renovación cooperativa de clanes/refugios. | Temporadas 14–17 + Carnaval de Nueva Ceuta y ciclos climáticos montañosos. | Saneamiento técnico anual (Refactor controlado de Unity LTS y limpieza de Addressables). |
| **Año 5 · Convergencia y Legado** | Convergencia del Estrecho: cierre de gran arco a 5 años y apertura hacia la década siguiente | Eventos históricos persistentes que unen las 8 regiones, balanceo maestro de fin de ciclo y puente hacia Año 6–10. | Temporadas 18–21 + Edición Aniversario retrospectiva de toda la comunidad. | Auditoría completa de preservación de cuentas veteranas y preparación de hoja de ruta futura (`PE-FR-PLAN`). |

---

## Parte I — Visión, Filosofía, Organización y Roles (Capítulos 1–9)

### PR-01 · Visión general de producción
**Responsable:** Executive Producer & Studio Director

**Objetivos:**
- Establecer el sistema operativo organizativo que convierte la visión creativa y técnica de PROJECT ESTRECHO en un producto multiplataforma sostenible en Unity 6 LTS.
- Alinear la ejecución diaria de PC, Tablets y Teléfonos Móviles bajo un único marco predecible desde preproducción hasta el Año 5 de Live Operations.

**Responsabilidades:**
- Executive Producer: custodia viabilidad global, calendario estratégico y equilibrio entre ambición AAA y capacidad real.
- Development Director & Production Manager: traducen hitos maestros en cadencia operativa de sprints, dependencias y puertas de calidad.

**Procesos:**
- Planificación en tres horizontes sincronizados: Hoja de Ruta Plurianual (5 años), Ventana de Hito/Expansión (12–16 semanas) y Sprint Táctico (2 semanas).

**Estándares Obligatorios:**
- Ningún trabajo entra en producción activa sin documento de referencia aprobado (`GDB`, `TB`, `AB`, `NB`, `AU` o `SIM`) y propietario asignado.
- Toda entrega se diseña simultáneamente pensando en las tres plataformas objetivo sin relegar móvil a un "port tardío".

**Flujos de Trabajo:**
- Iniciativa de Biblia -> Desglose de Épica -> Validación Técnica/Arte -> Ejecución en Sprint -> Gate de QA -> Integración en Build Nocturna.

**Dependencias:**
- PE-MI-1.0
- PE-GDB-1.0
- PE-TB-1.0

**Riesgos:** Operar por urgencias improvisadas provocando retrabajo en artefactos de arte, doblaje o código de red.

**Mitigación:** Congelación temprana de contratos de datos (`DataManager`) y revisión obligatoria de dependencias antes de abrir cada hito.

**Criterios de Aprobación:**
- 100% de las disciplinas trabajando sobre un tablero único trazable ligado a capítulos de las Biblias aprobadas.

**Ejemplos Prácticos:**
- Antes de modelar la Aduana de Puerto Bahía, Producción verifica que GDB cerró las coberturas, AB cerró las medidas modulares, NB cerró los diálogos y TB aprobó el presupuesto LOD.

**Relación con Biblias:** PE-MI-1.0 (Precedencia #6) · PE-GDB-1.0 · PE-TB-1.0 · PE-AB-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0

**Referencias Cruzadas:** PR-02, PR-12, PR-20, PR-49

```text
[ BIBLIAS FUNDACIONALES (#1-#5) ] ---> [ PLANIFICACIÓN DE HITO ] ---> [ SPRINTS 2 SEMANAS ]
                                                                               |
[ LIVE OPS 5 AÑOS ] <--- [ GOLD MASTER / LAUNCH ] <--- [ CI/CD & QUALITY GATES ]
```

### PR-02 · Filosofía de producción
**Responsable:** Studio Director & Executive Producer

**Objetivos:**
- Codificar las diez leyes innegociables de comportamiento productivo del estudio para proteger la calidad del juego y la salud del equipo.

**Responsabilidades:**
- Toda la cúpula directiva modela estas diez reglas con sus decisiones diarias, especialmente al decir "no" a prisas dañinas.

**Procesos:**
- Evaluación explícita de cada solicitud urgente frente a los diez pilares antes de autorizar cambios de prioridad.

**Estándares Obligatorios:**
- Calidad antes que velocidad: jamás se sacrifica estabilidad ni identidad mediterránea por cumplir una fecha cosmética.
- Automatización obligatoria de validaciones repetitivas; las personas toman decisiones creativas y de ingeniería, no copian ficheros a mano.
- Estabilidad a largo plazo sobre parches apresurados que generan deuda técnica impagable en Live Ops.

**Flujos de Trabajo:**
- Dilema de calendario -> Evaluación de Calidad/Deuda Técnica -> Ajuste de alcance secundario o desplazamiento de ventana -> Registro ADR.

**Dependencias:**
- PE-MI-1.0 (Regla 5: Calidad sobre volumen)

**Riesgos:** Normalizar "arreglos temporales" antes de ferias o temporadas que terminan congelados en producción durante años.

**Mitigación:** Todo atajo temporal aprobado lleva fecha límite de saneamiento en el sprint inmediato siguiente bajo ticket bloqueante.

**Criterios de Aprobación:**
- Adhesión demostrada en retrospectivas de hito sin horas extras estructurales ni deuda crítica sin plan de pago.

**Ejemplos Prácticos:**
- Si un evento estacional de Navidad no supera el test de memoria móvil a 10 días del lanzamiento, se desactiva un adorno secundario o se pospone antes que publicar con caídas de framerate.

**Relación con Biblias:** PE-MI-1.0 · PE-GDB-1.0 · PE-TB-1.0

**Referencias Cruzadas:** PR-01, PR-15, PR-41, PR-43

### PR-03 · Objetivos del proyecto
**Responsable:** Project Director & Executive Producer

**Objetivos:**
- Traducir la ambición creativa en objetivos medibles de producto, plataforma, servicio y retención ética sin monetización abusiva.

**Responsabilidades:**
- Project Director alinea métricas de experiencia (`GDB-43`) con hitos de entrega y objetivos operativos de Live Ops.

**Procesos:**
- Revisión trimestral de OKRs de producción vinculados al estado de cada pilar jugable y técnico.

**Estándares Obligatorios:**
- Objetivo 1 (Producto): mundo abierto persistente de 8 regiones progresivas, 50 misiones principales y juego cruzado PC/Tablet/Móvil.
- Objetivo 2 (Servicio): operación estable a 5 años con 4 grandes expansiones gratuitas en contenido jugable y economía justa anti-P2W.
- Objetivo 3 (Ingeniería y Arte): 60fps estables en PC de referencia, 30/60fps limpios en Tablet y Móvil gama media, 0 pérdida de guardado.

**Flujos de Trabajo:**
- Definición anual de objetivos -> Desglose trimestral por celda -> Revisión en Build Review mensual.

**Dependencias:**
- PE-GDB-1.0 (GDB-01, GDB-43)
- Live Ops v1.2.5

**Riesgos:** Desviarse hacia métricas de monetización agresiva que destruyen la confianza de la comunidad.

**Mitigación:** Integración de métricas de salud comunitaria y cumplimiento anti-P2W como bloqueadores de igual peso que la retención.

**Criterios de Aprobación:**
- Tabla maestra de objetivos verificada en cada transición de etapa (VS, Alpha, Beta, Lanzamiento y cada Año Live).

**Ejemplos Prácticos:**
- Durante Beta, el objetivo no es "meter 20 cosméticos más", sino confirmar tasas de guardado atómico >99.99% y tiempos de carga móvil <12 segundos.

**Relación con Biblias:** PE-GDB-1.0 (GDB-43) · Live Ops v1.2.5 · PE-TB-1.0 (TB-42)

**Referencias Cruzadas:** PR-01, PR-20, PR-30

### PR-04 · Organización del estudio
**Responsable:** Studio Director & Development Director

**Objetivos:**
- Estructurar el estudio en células multidisciplinares autónomas apoyadas por núcleos transversales de plataforma, herramientas y QA.

**Responsabilidades:**
- Studio Director diseña el equilibrio entre equipos verticales de contenido ("Feature/Region Pods") y equipos horizontales de arquitectura.

**Procesos:**
- Agrupación operativa en: Núcleo de Motor/Red, Células de Mundo y Regiones, Célula de Combate/IA/Vehículos, Célula Narrativa/Misiones, Núcleo de Arte/UI, Núcleo de Audio, Live Ops/Backend y QA/Certificación.

**Estándares Obligatorios:**
- Cada célula vertical reúne Diseño + Ingeniería + Arte + QA embebido para entregar funcionalidades completas end-to-end sin pasarse patatas calientes.

**Flujos de Trabajo:**
- Célula diseña e implementa extremo a extremo -> Núcleo Técnico/Arte valida arquitectura y estilo -> Integración en rama principal.

**Dependencias:**
- PE-TB-1.0 (TB-02 · .asmdef)
- PE-MI-1.0 (Matriz de Responsabilidades)

**Riesgos:** Silos rígidos por departamento donde Arte termina escenarios que Diseño o Red no pueden optimizar.

**Mitigación:** Embebido obligatorio de un QA y un Technical Artist/Engineer en cada célula regional.

**Criterios de Aprobación:**
- Cada épica importante tiene exactamente una célula responsable de su entrega íntegra y un Director de Disciplina que valida su estándar.

**Ejemplos Prácticos:**
- La expansión de Gibraltar se asigna a una Célula Regional dedicada con Level Designer, Environment Artist, AI/NavMesh Engineer, Sound Designer y QA integrados.

**Relación con Biblias:** PE-MI-1.0 · PE-TB-1.0 (TB-02)

**Referencias Cruzadas:** PR-05, PR-06, PR-08, PR-38

### PR-05 · Organigrama
**Responsable:** Studio Director

**Objetivos:**
- Clarificar la jerarquía de decisión, escalado y tutela creativa/técnica evitando vacíos o duplicidades de mando.

**Responsabilidades:**
- Mantener publicado y vigente el organigrama oficial en el portal interno del estudio ante cada incorporación o expansión.

**Procesos:**
- Doble línea clara: reporte operativo diario dentro de la Célula (Producer/Dev Director) y reporte de excelencia disciplinaria con el Lead/Director de especialidad.

**Estándares Obligatorios:**
- Toda persona sabe con certeza quién prioriza su semana (Producer) y quién aprueba la calidad de su oficio (Director de Disciplina).

**Flujos de Trabajo:**
- Dirección Ejecutiva -> Dirección Creativa y Producción -> Directores de Disciplina -> Leads de Célula -> Especialistas e Integración.

**Dependencias:**
- PR-04
- PR-06
- PE-MI-1.0

**Riesgos:** Órdenes contradictorias recibidas simultáneamente desde Creativo, Técnico y Producción.

**Mitigación:** Ningún ajuste de prioridad semanal es válido si no entra por el Producer asignado a la célula.

**Criterios de Aprobación:**
- Organigrama sin ambigüedades verificado durante el onboarding de cada miembro del equipo.

**Ejemplos Prácticos:**
- El Environment Artist de Puerto Bahía coordina sus entregas diarias con su Producer y recibe feedback visual del Environment Art Director.

**Relación con Biblias:** PE-MI-1.0 (Sección 5 · Matriz de Responsabilidades)

**Referencias Cruzadas:** PR-04, PR-06, PR-07, PR-08

```text
                     [ STUDIO DIRECTOR & EXECUTIVE PRODUCER ]
                                         |
         +-------------------------------+-------------------------------+
         v                               v                               v
 [ CREATIVE / GAME / NAR / ART / AUDIO ]   [ DEVELOPMENT DIRECTOR / PRODUCERS ]   [ TECHNICAL DIRECTOR / CTO ]
         |                                           |                                     |
         +-------------------------------+-----------+-------------------------------------+
                                         v
      [ CÉLULAS MULTIDISCIPLINARES (Regiones, Combate/IA, Sistemas, Live Ops) + QA EMBEBIDO ]
```

### PR-06 · Roles y responsabilidades
**Responsable:** Development Director & Production Manager

**Objetivos:**
- Delimitar con precisión qué decide, qué ejecuta y qué aprueba cada cargo directivo, lead y miembro operativo.

**Responsabilidades:**
- Executive Producer (negocio, hitos macro, riesgo global); Senior Producer (hoja de ruta, presupuestos, entregas externas); Technical Producer (CI/CD, herramientas, plataforma, rendimiento); Production Manager (sprints, métricas, flujo diario).

**Procesos:**
- Aplicación de `STUDIO_RACI_MATRIX` en cada ceremonia de aprobación, cambio de Biblia o liberación de parche.

**Estándares Obligatorios:**
- Un solo `A` (Accountable / Responsable último) por cada proceso o puerta de entrega.
- Separación estricta: Diseño decide "qué hace divertido el sistema"; Ingeniería decide "cómo se construye sin romper rendimiento"; Producción decide "cuándo y con qué secuencia se ejecuta".

**Flujos de Trabajo:**
- Consulta a matriz RACI -> Asignación clara en herramienta de seguimiento -> Firma de Gate por el `A` designado.

**Dependencias:**
- PE-MI-1.0
- PR-05

**Riesgos:** Microgestión entre directores o parálisis por espera cuando nadie asume la firma final.

**Mitigación:** Resolución inmediata por escala en comité diario de Leads con RACI vinculante.

**Criterios de Aprobación:**
- 100% de los procesos clave cubiertos con único responsable `A` en `STUDIO_RACI_MATRIX`.

**Ejemplos Prácticos:**
- Para aprobar la salida de una expansión, Producción es `A`, QA e Ingeniería/Arte/Narrativa son `R` en sus criterios y Diseño/Audio confirman paridad como `C`.

**Relación con Biblias:** PE-MI-1.0 (Sección 5) · PE-TB-1.0

**Referencias Cruzadas:** PR-05, PR-07, PR-10, PR-13

### PR-07 · Modelo de liderazgo
**Responsable:** Studio Director & Executive Producer

**Objetivos:**
- Cultivar un liderazgo servidor basado en claridad, transparencia psicológica, rendición de cuentas y protección frente al caos.

**Responsabilidades:**
- Todo Director y Lead protege la concentración de su equipo eliminando bloqueos y traduciendo decisiones estratégicas con honestidad.

**Procesos:**
- Reuniones breves orientadas a desbloqueo, mentoría técnica/artística continua y revisiones sin culpabilización ("Blameless Post-Mortems").

**Estándares Obligatorios:**
- Prohibido ocultar riesgos o retrasos por temor político: ocultar un problema dos semanas se considera falta grave; elevarlo pronto es excelencia profesional.
- Decisiones tomadas con datos y prototipos jugables reales, nunca por jerarquía egoica.

**Flujos de Trabajo:**
- Detección temprana de bloqueo -> Escalado directo al Lead/Producer en <24h -> Desbloqueo o reajuste de alcance.

**Dependencias:**
- PR-02
- PR-06
- Studio Manual

**Riesgos:** Cultura de silencio donde los equipos maquillan el estado verde de hitos hasta colapsar en Beta.

**Mitigación:** Auditorías quincenales sobre la build jugable real ("Playable Truth Reviews") en lugar de presentaciones de diapositivas.

**Criterios de Aprobación:**
- Encuestas internas de claridad/confianza y post-mortems constructivos tras cada hito.

**Ejemplos Prácticos:**
- Si la IA naval presenta inestabilidad en oleaje Beaufort 7, el Lead expone el vídeo de fallo en el Sync semanal y Producción asigna soporte de física antes del Gate.

**Relación con Biblias:** PE-MI-1.0 · Studio Manual

**Referencias Cruzadas:** PR-02, PR-06, PR-09, PR-17

### PR-08 · Estructura de departamentos
**Responsable:** Development Director

**Objetivos:**
- Describir los ocho departamentos operativos, sus entregas estándar y sus fronteras de interacción.

**Responsabilidades:**
- Los ocho departamentos: (1) Producción y Dirección; (2) Game Design y Balanceo; (3) Ingeniería, Red y Herramientas; (4) Arte, Iluminación, VFX y UI; (5) Narrativa y Localización; (6) Audio y Música; (7) QA y Certificación; (8) Live Operations y Backend.

**Procesos:**
- Cada departamento mantiene su propia guía operativa subordinada a la Biblia correspondiente y entrega artefactos validados por contrato al siguiente eslabón.

**Estándares Obligatorios:**
- Ningún departamento modifica activos o código propiedad de otro sin ticket y revisión cruzada.

**Flujos de Trabajo:**
- Contratos de entrega entre departamentos gobernados por el pipeline oficial (`PR-38`).

**Dependencias:**
- PR-04
- PR-38
- PR-44..47

**Riesgos:** Solapamientos destructivos entre UI Art e Ingeniería o entre Narrativa y Audio en escenas finales.

**Mitigación:** Tablas claras de propiedad de carpetas en repositorio y reuniones semanales de enlace interdepartamental.

**Criterios de Aprobación:**
- Cada archivo en el repositorio pertenece inequívocamente a un único departamento propietario.

**Ejemplos Prácticos:**
- Arte UI entrega prefabs y tokens visuales según `AB-31..35`; Programación conecta eventos de `UIManager` sin alterar proporciones tipográficas ni paletas.

**Relación con Biblias:** PE-TB-1.0 (TB-02 · Carpetas) · PE-AB-1.0 (AB-49) · PE-AU-1.0 (AU-50)

**Referencias Cruzadas:** PR-04, PR-38, PR-44, PR-45, PR-46, PR-47

### PR-09 · Comunicación interna
**Responsable:** Production Manager

**Objetivos:**
- Mantener a todo el estudio sincronizado con el mínimo número posible de reuniones eficaces y trazabilidad escrita.

**Responsabilidades:**
- Production Manager gestiona el calendario de rituales, actas concisas de decisión y canales asíncronos oficiales.

**Procesos:**
- Ritmo oficial: Daily de Célula (15 min), Sync de Leads Interdepartamental (2x semana, 30 min), Playtest General en Build Real (viernes), Town Hall Mensual de Estudio.

**Estándares Obligatorios:**
- Toda decisión tomada en voz o chat que cambie alcance, diseño o fecha carece de validez hasta quedar escrita en el ticket o registro correspondiente.
- Reuniones prohibidas sin agenda previa, responsable y acta de acuerdos en <2 horas.

**Flujos de Trabajo:**
- Propuesta asíncrona -> Discusión acotada -> Decisión escrita con enlace a Biblia -> Difusión automática al canal del hito.

**Dependencias:**
- PR-06
- PR-11
- PR-40

**Riesgos:** Fatiga de reuniones continuas o decisiones clave perdidas en hilos privados de mensajería.

**Mitigación:** Bloques protegidos de foco profundo ("No-Meeting Mornings") y regla estricta de registro escrito único.

**Criterios de Aprobación:**
- Reducción de interrupciones no planificadas y 100% de acuerdos clave localizables por búsqueda.

**Ejemplos Prácticos:**
- Durante los Playtests de los viernes todo el estudio juega 45 minutos en servidores compartidos PC/Móvil y registra feedback directamente en el tablero de QA/Diseño.

**Relación con Biblias:** PE-MI-1.0

**Referencias Cruzadas:** PR-07, PR-10, PR-11

## Parte II — Aprobación, Gobierno, Alcance, Riesgos y Dependencias (Capítulos 10–19)

### PR-10 · Flujo de aprobación
**Responsable:** Senior Producer & Development Director

**Objetivos:**
- Asegurar que cada pieza de código, arte, misión, audio y build pase por revisiones objetivas antes de tocar la rama principal.

**Responsabilidades:**
- Leads de Disciplina aprueban calidad técnica/estética; Technical Producer y QA validan estabilidad; Producer cierra el estado "Done".

**Procesos:**
- Flujo en 4 filtros: Autoverificación del Autor -> Revisión Par de Disciplina -> Validación Automatizada CI/CD -> Aprobación en Entorno de Integración.

**Estándares Obligatorios:**
- Prohibido hacer merge directo a `main` sin Pull Request revisado y verde en compilación PC + Android + iOS.
- Todo activo visual o sonoro aprobado pasa por inspección dentro del juego iluminado y mezclado, nunca solo en visor aislado.

**Flujos de Trabajo:**
- Draft -> Peer Review -> In-Engine Look/Sound Check -> Automated CI Gate -> Merged & Done.

**Dependencias:**
- PE-TB-1.0 (TB-43)
- PE-AB-1.0 (AB-47)
- PE-AU-1.0 (AU-47)

**Riesgos:** Cuellos de botella por centralizar todas las aprobaciones en un único Director saturado.

**Mitigación:** Delegación escalonada de aprobaciones cotidianas en Leads de Célula dejando al Director solo cambios estructurales y hitos.

**Criterios de Aprobación:**
- Tiempo medio de revisión PR/Asset < 24 horas hábiles sin saltarse ningún filtro.

**Ejemplos Prácticos:**
- Una misión nueva de Acto III no se marca "Lista" cuando compila el diálogo, sino cuando un QA la completa de inicio a fin con subtítulos, audio y guardado intactos.

**Relación con Biblias:** PE-TB-1.0 (TB-43) · PE-AB-1.0 (AB-47) · PE-AU-1.0 (AU-47)

**Referencias Cruzadas:** PR-13, PR-38, PR-42, PR-43

### PR-11 · Gestión documental
**Responsable:** Project Director & Production Manager

**Objetivos:**
- Mantener las Biblias y especificaciones operativas vivas, accesibles, sin duplicidades y sincronizadas con el código real.

**Responsabilidades:**
- Production Manager audita mensualmente que no proliferen documentos paralelos ni hojas de cálculo huérfanas que contradigan `PE-MI-1.0`.

**Procesos:**
- Todo documento nace clasificado en `MASTER INDEX 1.0`, cumple la regla de existencia no redundante y posee un único propietario.

**Estándares Obligatorios:**
- Una sola fuente oficial para cada tema: las tablas de datos viven en `DataManager`, no copiadas en documentos de texto muertos.
- Versionado estricto `MAJOR.MINOR` sincronizado con repositorio Git y visor in-app.

**Flujos de Trabajo:**
- Necesidad detectada -> Comprobación de no redundancia en MI -> Borrador -> Revisión Comité -> Publicación y Markdown sincronizado.

**Dependencias:**
- PE-MI-1.0 (Secciones 2, 4, 9, 10)

**Riesgos:** Pérdida de confianza del equipo si las Biblias quedan obsoletas respecto a lo implementado.

**Mitigación:** Ninguna feature mayor cierra hito sin verificar que su referencia documental está actualizada.

**Criterios de Aprobación:**
- Cero documentos oficiales desincronizados en las auditorías previas a cada hito.

**Ejemplos Prácticos:**
- Al añadir una nueva categoría cosmética en Live Ops, primero se actualiza el catálogo único de datos y la referencia en el plan maestro sin crear copias en wikis aisladas.

**Relación con Biblias:** PE-MI-1.0 (Reglas 1–5 y Control de Versiones)

**Referencias Cruzadas:** PR-09, PR-13, PR-16

### PR-12 · Gobierno del proyecto
**Responsable:** Executive Producer & Studio Director

**Objetivos:**
- Establecer foros de decisión claros para resolver conflictos entre alcance, presupuesto de tiempo, calidad y servicio en vivo.

**Responsabilidades:**
- Comité Ejecutivo Semanal (Producto/Calendario/Riesgo) y Comité Técnico-Creativo (Coherencia de Pilares).

**Procesos:**
- Toda discrepancia no resuelta en célula en 48 horas sube automáticamente al foro correspondiente con dos opciones viables documentadas.

**Estándares Obligatorios:**
- El Orden de Precedencia `1 → 8` de `PE-MI-1.0` es la ley máxima de desempate normativo.

**Flujos de Trabajo:**
- Conflicto en Célula -> Propuesta de 2 alternativas por Leads -> Resolución en Comité -> Registro en bitácora.

**Dependencias:**
- PE-MI-1.0 (Orden de Precedencia)
- PR-13

**Riesgos:** Empates eternos entre Diseño y Tecnología que congelan sprints enteros.

**Mitigación:** Regla de decisión en <72 horas con firma vinculante del `A` competente.

**Criterios de Aprobación:**
- Historial auditable de resoluciones ejecutivas sin bloqueos prolongados.

**Ejemplos Prácticos:**
- Si un efecto climático volumétrico supera el presupuesto móvil de `TB-30`, Producción convoca a Art Director y Technical Director aplicando precedencia #2 (TB) para pactar sustituto shader ligero.

**Relación con Biblias:** PE-MI-1.0 (Sección 6 · Precedencia 1–8) · PE-TB-1.0

**Referencias Cruzadas:** PR-06, PR-13, PR-15, PR-16

### PR-13 · Comité de Revisión de Biblias
**Responsable:** Project Director & Comité Interdisciplinar

**Objetivos:**
- Operacionalizar dentro del calendario de producción el órgano colegiado definido en `MASTER INDEX 1.0`.

**Responsabilidades:**
- Integrado por Game Director, Technical Director, Art Director, Narrative Director, Audio Director y Executive/Senior Producer.

**Procesos:**
- Ejecución obligatoria de los 5 pasos de comité: (1) Justificación, (2) Análisis de Impacto, (3) Revisión Cruzada, (4) Validación en Prototipo/Tabla, (5) Actualización de Changelog.

**Estándares Obligatorios:**
- Sesión ordinaria quincenal (y extraordinaria en <48h ante bloqueos de producción); quórum completo obligatorio para modificar capítulos `APROBADOS`.

**Flujos de Trabajo:**
- Solicitud RFC de Biblia -> Dossier de Impacto -> Votación / Consenso en Comité -> Actualización de Biblia + ADR + `MASTER_CHANGE_LOG`.

**Dependencias:**
- PE-MI-1.0 (Sección 7 · Comité)
- PR-11
- PR-16

**Riesgos:** Burocratizar tanto el Comité que el equipo evite documentar cambios reales.

**Mitigación:** Separar "clarificaciones menores compatibles" (vía rápida en 48h) de "cambios estructurales MAJOR" (revisión plena).

**Criterios de Aprobación:**
- 100% de alteraciones sustanciales del canon respaldadas por acta y entrada en el changelog global.

**Ejemplos Prácticos:**
- Para incorporar una nueva herramienta de crafteo en Temporada 2, Diseño presenta impacto sobre economía (`GDB`), esquema (`TB`), icono (`AB`), mención radio (`NB`) y foley (`AU`).

**Relación con Biblias:** PE-MI-1.0 (Sección 7) · PE-AB-1.0 (AB-49) · PE-NB-1.0 (NB-49) · PE-AU-1.0 (AU-49)

**Referencias Cruzadas:** PR-11, PR-12, PR-16, PR-49

### PR-14 · Gestión de requisitos
**Responsable:** Senior Producer & Product Owner de Sistema

**Objetivos:**
- Convertir capítulos de las Biblias en requisitos verificables, estimables y libres de ambigüedad antes de asignar desarrollo.

**Responsabilidades:**
- Producers y Leads de Diseño/Tecnología redactan criterios de aceptación claros ("Definition of Ready") para cada ticket.

**Procesos:**
- Refinamiento continuo ("Backlog Grooming") dos semanas por delante del sprint activo asegurando 2 sprints siempre listos.

**Estándares Obligatorios:**
- Cero tickets entran en sprint sin: código de Biblia origen, criterios de aceptación para PC/Tablet/Móvil, dependencias identificadas y pruebas requeridas.

**Flujos de Trabajo:**
- Capítulo de Biblia -> Especificación Funcional Ligera -> Refinamiento Técnico/Arte/QA -> Ready for Sprint.

**Dependencias:**
- PE-GDB-1.0
- PE-TB-1.0
- PR-15

**Riesgos:** Programadores y artistas interpretando requisitos vagos y construyendo sistemas incompatibles.

**Mitigación:** Revisión obligatoria de "Tres Amigos" (Diseño + Ingeniería + QA) antes de iniciar cualquier sistema nuevo.

**Criterios de Aprobación:**
- Tasa de retrabajo por requisito mal entendido < 5% por sprint.

**Ejemplos Prácticos:**
- Un requisito de "Embarcación Patrullera" incluye velocidad máxima, consumo de combustible, física de oleaje (`TB-22`), capacidad de inventario, paridad anti-P2W (`GDB-35`) y timbre naval (`AU-29`).

**Relación con Biblias:** PE-GDB-1.0 · PE-TB-1.0 · PE-AU-1.0

**Referencias Cruzadas:** PR-10, PR-15, PR-19

### PR-15 · Gestión del alcance
**Responsable:** Executive Producer & Project Director

**Objetivos:**
- Proteger el núcleo excelente de PROJECT ESTRECHO frente al síndrome de inflación constante ("Scope Creep").

**Responsabilidades:**
- Executive Producer custodia la línea base del alcance de cada hito y exige compensación explícita ante cualquier añadido.

**Procesos:**
- Regla de Intercambio ("One In, One Out"): ninguna nueva funcionalidad entra en un hito cerrado sin retirar o desplazar a una expansión futura un coste equivalente.

**Estándares Obligatorios:**
- Las cuatro regiones de expansión (`Gibraltar`, `Aeropuerto`, `Islas`, `La Sierra`) permanecen estrictamente fuera del alcance de Lanzamiento Base salvo trabajo preparatorio autorizado.
- Clasificación MoSCoW en todo hito: Must (Bloqueante), Should (Deseable), Could (Corte limpio si falta margen), Won’t (Reserva Live Ops).

**Flujos de Trabajo:**
- Nueva idea brillante -> Evaluación de valor vs coste -> Aprobación únicamente con intercambio o asignación a Temporada futura.

**Dependencias:**
- PR-03
- PR-14
- PR-22
- Live Ops v1.2.5

**Riesgos:** Intentar meter sistemas de Año 3 en la versión 1.0 dejando sin pulir combate, red o Nueva Ceuta.

**Mitigación:** Congelación firme de funcionalidades ("Feature Freeze") antes de Alpha y congelación total de contenido antes de Beta.

**Criterios de Aprobación:**
- Cero nuevas características no planificadas incorporadas tras Feature Freeze de Alpha.

**Ejemplos Prácticos:**
- Si surge la idea de añadir pesca manual avanzada cerca de Alpha, se documenta en el backlog de Año 3 (`Las Islas`) en vez de desestabilizar el lanzamiento base.

**Relación con Biblias:** PE-GDB-1.0 (GDB-38) · Live Ops v1.2.5

**Referencias Cruzadas:** PR-02, PR-14, PR-16, PR-24

### PR-16 · Gestión de cambios
**Responsable:** Development Director & Comité de Biblias

**Objetivos:**
- Evaluar, costear y trazar toda petición de cambio tras aprobarse el alcance o una Biblia.

**Responsabilidades:**
- Cualquier Lead puede iniciar una Solicitud de Cambio (`CHG`); Producción evalúa coste en días/riesgo y el Comité aprueba o rechaza.

**Procesos:**
- Evaluación cuádruple de cada cambio: impacto en ingeniería/red, impacto en arte/localización/audio, impacto en QA y riesgo sobre fecha del hito.

**Estándares Obligatorios:**
- Cambios tardíos tras Beta solo se admiten para corregir bugs críticos, seguridad, cumplimiento legal o métricas bloqueantes de certificación.

**Flujos de Trabajo:**
- Ticket `CHG_` -> Análisis de Impacto en 48h -> Decisión de Comité de Cambios -> Actualización de Roadmap y Biblias afectadas.

**Dependencias:**
- PE-MI-1.0 (Sección 11 · Gestión de Cambios)
- PR-13
- PR-15

**Riesgos:** Cambios "inocentes" en última semana que rompen partidas guardadas o traducción de textos ya locutados.

**Mitigación:** Lock de localización ("Loc Lock") y bloqueo de esquema de guardado ("Save Schema Freeze") semanas antes de RC.

**Criterios de Aprobación:**
- Trazabilidad del 100% de cambios posteriores al cierre de hito mediante registros `CHG_` firmados.

**Ejemplos Prácticos:**
- Cambiar el nombre de una facción tras grabar VO queda bloqueado salvo crisis legal grave, debido a su coste multiplicado en localización y audio.

**Relación con Biblias:** PE-MI-1.0 (Gestión de Cambios) · PE-TB-1.0 (TB-11 · SaveManager)

**Referencias Cruzadas:** PR-11, PR-13, PR-15, PR-19

### PR-17 · Gestión de riesgos
**Responsable:** Executive Producer & Senior Producer

**Objetivos:**
- Identificar, puntuar y mitigar de forma proactiva amenazas técnicas, creativas, económicas y operativas antes de que impacten en fechas o calidad.

**Responsabilidades:**
- Cada Lead mantiene sus riesgos de área actualizados; Senior Producer consolida el Registro Vivo de Riesgos revisado quincenalmente.

**Procesos:**
- Matriz Probabilidad x Impacto (`1..5 x 1..5`), asignación de propietario único de riesgo ("Risk Owner"), plan preventivo y disparador de contingencia ("Trigger").

**Estándares Obligatorios:**
- Todo riesgo con puntuación >= 15 exige plan de mitigación activo en ejecución en el sprint actual, nunca mera observación pasiva.

**Flujos de Trabajo:**
- Detección -> Puntuación P x I -> Plan Preventivo + Plan B -> Seguimiento Quincenal -> Cierre o Activación de Contingencia.

**Dependencias:**
- PE-GDB-1.0 (GDB-42)
- PE-TB-1.0 (TB-48)
- PE-AB-1.0 (AB-48)
- PE-NB-1.0 (NB-46)

**Riesgos:** Tratar la matriz de riesgos como documento estático creado una vez en preproducción y olvidado después.

**Mitigación:** Integrar los Top 10 Riesgos del Proyecto como primer punto obligatorio en cada Comité Ejecutivo bisemanal.

**Criterios de Aprobación:**
- Registro de riesgos actualizado antes de cada Gate con planes de contingencia verificados.

**Ejemplos Prácticos:**
- Riesgo: "Thermal throttling en móviles durante Temporal de Levante". Trigger: >42°C a los 15 min. Contingencia aprobada: degradación adaptativa escalonada de partículas y voces virtuales (`TB-30`, `AU-44`).

**Relación con Biblias:** PE-GDB-1.0 (GDB-42) · PE-TB-1.0 (TB-48) · PE-AB-1.0 (AB-48) · PE-NB-1.0 (NB-46)

**Referencias Cruzadas:** PR-15, PR-18, PR-22

### PR-18 · Gestión de incidencias
**Responsable:** QA Lead & Production Manager

**Objetivos:**
- Establecer clasificación, triaje y resolución ágil de defectos durante desarrollo y operación en vivo.

**Responsabilidades:**
- QA Lead clasifica severidad/prioridad; Production Manager coordina el triaje diario; Leads asignan corrección.

**Procesos:**
- Triaje diario de bugs entrantes (`Triage Board`) bajo 4 severidades: Sev-A (Bloqueante/Crash/Pérdida de datos), Sev-B (Mayor jugable/Visual grave), Sev-C (Menor), Sev-D (Cosmético).

**Estándares Obligatorios:**
- Regla "Zero Sev-A Accumulation": un bug Sev-A detiene trabajo de features nuevas en el propietario responsable hasta quedar resuelto.
- En vivo (`Live Ops`), cualquier vulnerabilidad económica o corrupción de inventario activa protocolo de respuesta inmediata en <2 horas.

**Flujos de Trabajo:**
- Reporte con vídeo/logs/build-ID -> Reproducción QA -> Triaje Diario -> Fix en rama -> Verificación cruzada PC/Móvil -> Cierre.

**Dependencias:**
- PE-TB-1.0 (TB-44)
- PR-43
- PR-44

**Riesgos:** Acumular cientos de defectos Sev-B hasta llegar a Beta con una deuda inmanejable.

**Mitigación:** Presupuesto fijo del 20% de cada sprint dedicado a saneamiento de bugs ("Bug Zero Budget").

**Criterios de Aprobación:**
- Cero defectos Sev-A abiertos en cualquier candidato a hito; curva de bugs descendente antes de Beta y RC.

**Ejemplos Prácticos:**
- Si un jugador pierde objetos al transferir entre vehículo y refugio en corte de red, se marca automáticamente Sev-A bloqueante de Beta.

**Relación con Biblias:** PE-TB-1.0 (TB-44) · QA & LiveOps Bible

**Referencias Cruzadas:** PR-17, PR-26, PR-30, PR-44

### PR-19 · Gestión de dependencias
**Responsable:** Development Director & Technical Producer

**Objetivos:**
- Visualizar y desbloquear a tiempo los cruces críticos entre departamentos para eliminar tiempos muertos.

**Responsabilidades:**
- Development Director mantiene el mapa de dependencias entre células; Producers revisan bloqueos en horizonte de 4 semanas.

**Procesos:**
- Tablero visual de dependencias cruzadas ("Dependency Board") con enlace explícito bloqueador -> bloqueado y fecha límite de entrega ("Need-By Date").

**Estándares Obligatorios:**
- Toda dependencia entre sistemas desacoplados utiliza contratos de interfaz o tablas de `DataManager` simulables con datos dummy mientras concluye el sistema vecino.

**Flujos de Trabajo:**
- Identificación en planificación de hito -> Contrato de interfaz temporal -> Seguimiento semanal -> Handoff validado.

**Dependencias:**
- PE-TB-1.0 (TB-03, TB-04, TB-05)
- PR-14
- PR-38

**Riesgos:** Narrativa parada esperando animaciones finales o Audio detenido por cambios continuos en eventos de combate.

**Mitigación:** Uso de placeholders estandarizados (cajas grises métricas `AB`, audio TTS `[TEMP_VO]`, eventos tipados congelados) para trabajar en paralelo.

**Criterios de Aprobación:**
- Cero bloqueos no avisados con más de 48h de paro en cualquier célula productiva.

**Ejemplos Prácticos:**
- La Célula de Misiones prueba la campaña de Puerto Bahía sobre geometría "whitebox" aprobada por Diseño mientras Arte finaliza las fachadas definitivas en paralelo.

**Relación con Biblias:** PE-TB-1.0 (TB-05 · EventBus) · PE-NB-1.0 (NB-40)

**Referencias Cruzadas:** PR-08, PR-14, PR-38

## Parte III — Estrategia, Roadmap y Puertas de Entrega (VS → Lanzamiento) (Capítulos 20–29)

### PR-20 · Planificación estratégica
**Responsable:** Executive Producer & Studio Director

**Objetivos:**
- Alinear fases de creación, buffers de estabilización, ventanas de localización, marketing y Live Ops en una secuencia realista.

**Responsabilidades:**
- Executive Producer fija ventanas estratégicas anuales evitando colisiones con festivos críticos de certificación de tiendas.

**Procesos:**
- Planificación hacia atrás desde fechas de salida ("Milestone Back-Scheduling") integrando siempre al menos un 15% de colchón de estabilización y QA.

**Estándares Obligatorios:**
- Jamás consumir el colchón de estabilización durante preproducción o Alpha para añadir contenido nuevo.
- Coordinación temprana de ventanas de cierre de Apple/Google en diciembre y ferias internacionales.

**Flujos de Trabajo:**
- Meta Estratégica -> Back-Scheduling con buffers -> Validación de capacidad real -> Aprobación de Hoja de Ruta.

**Dependencias:**
- Live Ops v1.2.5
- PR-03
- PR-21
- PR-35

**Riesgos:** Calendarios optimistas sin colchón donde cualquier imprevisto fuerza recortes caóticos o crunch.

**Mitigación:** Reservas explícitas de tiempo ("Hardening Sprints") cada 3 sprints de desarrollo activo.

**Criterios de Aprobación:**
- Plan estratégico validado frente a capacidad real histórica ("Velocity") sin asumir horas extras.

**Ejemplos Prácticos:**
- Cada cuatro sprints (8 semanas), el cuarto sprint o medio sprint se dedica íntegro a refactor, perfilado móvil, bug fixing y herramientas.

**Relación con Biblias:** Live Ops v1.2.5 · PE-TB-1.0

**Referencias Cruzadas:** PR-01, PR-21, PR-22, PR-35

### PR-21 · Roadmap completo
**Responsable:** Executive Producer & Senior Producer

**Objetivos:**
- Proveer una hoja de ruta continua desde Fase 0 hasta el Año 5 post-lanzamiento compatible con todas las Biblias.

**Responsabilidades:**
- Senior Producer publica dos vistas del roadmap: Interna Detallada (por sprint/puerta) y Externa Comunitaria (por ventanas seguras verificadas).

**Procesos:**
- Actualización mensual del roadmap interno y revisión pública solo cuando una expansión ya superó su fase de pre-validación técnica.

**Estándares Obligatorios:**
- Fases maestras: Concepto/Biblias -> Preproducción -> Vertical Slice -> Alpha -> Beta -> (PTR / Early Access opcional) -> RC -> Gold Master -> Lanzamiento -> Años 1–5 Live Ops.

**Flujos de Trabajo:**
- Validación interna -> Congelación de ventana -> Comunicación transparente a jugadores.

**Dependencias:**
- Live Ops v1.2.5 (Roadmap 5 Años)
- PR-20
- PR-22

**Riesgos:** Prometer fechas públicas exactas de expansiones antes de cerrar pruebas de rendimiento móvil.

**Mitigación:** Anunciar públicamente solo trimestre o temporada cuando la funcionalidad ya es jugable internamente.

**Criterios de Aprobación:**
- Coherencia exacta entre el Roadmap de Producción, `FIVE_YEAR_PRODUCTION_CADENCE` y `Live Ops v1.2.5`.

**Ejemplos Prácticos:**
- El roadmap sincroniza la entrega de `Gibraltar` en Año 1 y `Aeropuerto` en Año 2 manteniendo un evento mundial mensual continuo en paralelo.

**Relación con Biblias:** Live Ops v1.2.5 · PE-NB-1.0 (NB-47) · PE-TB-1.0 (TB-50)

**Referencias Cruzadas:** PR-20, PR-22, PR-31, PR-48

```text
[ PREPROD ] -> [ VERTICAL SLICE ] -> [ ALPHA ] -> [ BETA ] -> [ PTR/EA ] -> [ RC ] -> [ GOLD MASTER ] -> [ LAUNCH ]
                                                                                                              |
  [ AÑO 5 CONVERGENCIA ] <--- [ AÑO 4 LA SIERRA ] <--- [ AÑO 3 LAS ISLAS ] <--- [ AÑO 2 AEROPUERTO ] <--- [ AÑO 1 GIBRALTAR ]
```

### PR-22 · Hitos (Milestones)
**Responsable:** Senior Producer & Development Director

**Objetivos:**
- Convertir cada gran etapa del proyecto en una puerta objetiva con criterios de salida binarios (Pasa / No Pasa).

**Responsabilidades:**
- Production Manager prepara el paquete de evidencias del hito; Comité de Gate firma aprobación o solicita subsanación acotada.

**Procesos:**
- Celebración de `Gate Review` 5 días antes de cerrar oficialmente cada hito para comprobar compilación, framerate, bugs y fidelidad a Biblias.

**Estándares Obligatorios:**
- Prohibido declarar superado un hito con "ya lo arreglaremos en el siguiente" para requisitos bloqueantes.

**Flujos de Trabajo:**
- Freeze de rama de hito -> Build de evaluación -> Sesión de juego real multiplataforma -> Dictamen de `PRODUCTION_MILESTONE_GATES`.

**Dependencias:**
- PR-10
- PR-23..29
- PR-43

**Riesgos:** Hitos aprobados "en papel" mientras la build sigue inestable debajo.

**Mitigación:** Exigir vídeo sin cortes de 20 minutos o prueba directa en dispositivos reales de gama media durante el Gate.

**Criterios de Aprobación:**
- Firma unánime de los `gateSignOffOwners` recogida en `PRODUCTION_MILESTONE_GATES`.

**Ejemplos Prácticos:**
- En Gate-02 (Vertical Slice), todo el comité juega 25 minutos en PC, iPad y teléfono Android real antes de autorizar la producción en masa.

**Relación con Biblias:** PE-MI-1.0 · PE-TB-1.0 (TB-42..44)

**Referencias Cruzadas:** PR-15, PR-23, PR-24, PR-25, PR-26, PR-27

### PR-23 · Vertical Slice
**Responsable:** Project Director & Development Director

**Objetivos:**
- Demostrar en escala contenida (Costa de Vigía Sur y muelle cercano) el estándar definitivo visual, sonoro, narrativo y técnico de PROJECT ESTRECHO.

**Responsabilidades:**
- Todas las disciplinas concentran esfuerzos en un único sector real para calibrar costes de producción reales por metro cuadrado.

**Procesos:**
- Medición cronometrada de cuánto tiempo y esfuerzo cuesta llevar una zona desde whitebox hasta calidad Gold, extrapolando esos datos al resto del mapa.

**Estándares Obligatorios:**
- Debe incluir: ciclo completo día/noche, clima dinámico, combate vs infectados y facción, crafteo básico, una embarcación o vehículo, diálogo con Elena/Lucas, radio `144.8 MHz` y ejecución limpia en móvil.

**Flujos de Trabajo:**
- Whitebox -> Sistemas conectados -> Arte/Audio 1.0 en sector único -> Profiling PC/Móvil -> Validación VS.

**Dependencias:**
- PE-GDB-1.0
- PE-TB-1.0
- PE-AB-1.0
- PE-AU-1.0
- PE-SIM-1.0

**Riesgos:** Trucar el Vertical Slice con código desechable que no sirve para el juego completo ("Smoke & Mirrors").

**Mitigación:** Todo sistema del VS corre obligatoriamente sobre `EventBus`, `ServiceRegistry` y `DataManager` definitivos (`TB-03..05`).

**Criterios de Aprobación:**
- Aprobación unánime del Comité y obtención de métricas reales de coste por sector/misión.

**Ejemplos Prácticos:**
- Si el Vertical Slice demuestra que un sector `400x400m` tarda 3 semanas de célula, se ajusta el calendario de las demás regiones con base empírica.

**Relación con Biblias:** PE-TB-1.0 (TB-08) · PE-AB-1.0 · PE-SIM-1.0 (Prueba 5 min)

**Referencias Cruzadas:** PR-22, PR-24, PR-35

### PR-24 · Alpha
**Responsable:** Development Director & Technical Producer

**Objetivos:**
- Alcanzar completitud total de mecánicas y flujo jugable completo de principio a fin ("Feature Complete").

**Responsabilidades:**
- Programación y Diseño completan los 20 gestores, bucle de supervivencia, misiones M-01..50 jugables, comercio, vehículos/barcos y estructura Live Ops.

**Procesos:**
- Cierre formal de nuevas funcionalidades (`Feature Freeze`) y apertura del periodo de integración masiva de contenido.

**Estándares Obligatorios:**
- Es aceptable encontrar todavía arte proxy puntual en sectores secundarios o audio temporal `[TEMP_VO]`, pero cero mecánicas principales faltantes o rotas.
- El jugador puede comenzar partida nueva, completar la historia base y guardar/cargar sin perder datos.

**Flujos de Trabajo:**
- Cierre de Épicas de Sistema -> Playthrough completo M-01..M-50 -> Feature Freeze -> Gate-03.

**Dependencias:**
- PR-15
- PR-23
- PE-GDB-1.0
- PE-TB-1.0

**Riesgos:** Entrar en Alpha con mecánicas clave sin red ni compatibilidad móvil "para añadirlas después".

**Mitigación:** Ninguna feature se acepta en Alpha sin replicación básica y esquema táctil móvil funcionando.

**Criterios de Aprobación:**
- Recorrido integral verificable de todas las mecánicas núcleo sobre PC y dispositivo móvil de referencia.

**Ejemplos Prácticos:**
- El Pase del Estrecho y las misiones de Nueva Ceuta funcionan en Alpha aunque varios iconos cosméticos finales entren en Beta.

**Relación con Biblias:** PE-GDB-1.0 · PE-TB-1.0 · PE-NB-1.0 (M-01..50)

**Referencias Cruzadas:** PR-15, PR-22, PR-25

### PR-25 · Beta
**Responsable:** Senior Producer & QA Lead

**Objetivos:**
- Completar el 100% del contenido visual, sonoro, narrativo y de localización ("Content Complete") iniciando la fase pura de pulido, rendimiento y balanceo.

**Responsabilidades:**
- Arte, Narrativa y Audio cierran todos los activos; Programación pasa al 100% a optimización, red y corrección de defectos; QA inicia pases exhaustivos de regresión.

**Procesos:**
- Bloqueo absoluto de contenido (`Content Freeze`) y cierre final de textos (`Loc Lock`) para doblaje y traducción.

**Estándares Obligatorios:**
- Cero geometría gris/whitebox visible, cero voces placeholder `[TEMP_VO]` sin grabar y presupuestos de memoria móvil/tablet cumplidos en todos los sectores.

**Flujos de Trabajo:**
- Content Freeze -> Loc Lock -> Auditorías PC/Tablet/Móvil -> Balanceo Telemetría -> Gate-04.

**Dependencias:**
- PR-24
- PR-43
- PE-AB-1.0 (AB-45..47)
- PE-AU-1.0 (AU-42..47)

**Riesgos:** Seguir metiendo contenido o reescribiendo escenas en Beta rompiendo traducciones y memoria.

**Mitigación:** Bloqueo estricto de commits de contenido nuevo en rama Beta salvo sustitución aprobada de defecto.

**Criterios de Aprobación:**
- 100% del juego base jugable en español, inglés e idiomas objetivos con 0 errores bloqueantes de campaña.

**Ejemplos Prácticos:**
- En Beta se ajusta el equilibrio de precios entre Puerto Bahía y Nueva Ceuta mediante datos de juego sin cambiar textos ni misiones.

**Relación con Biblias:** PE-AB-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0

**Referencias Cruzadas:** PR-16, PR-22, PR-26, PR-43

### PR-26 · Release Candidate
**Responsable:** Technical Producer & QA Lead

**Objetivos:**
- Producir candidatos de compilación listos para certificación comercial sin defectos críticos.

**Responsabilidades:**
- Technical Producer dirige el "War Room" de cierre; QA ejecuta pruebas integrales de certificación ("Compliance Checklists") en todas las plataformas.

**Procesos:**
- Congelación estricta de código ("Code Freeze"): únicamente entran fixes revisados por dos ingenieros senior y validados para una sola línea de regresión.

**Estándares Obligatorios:**
- 0 bugs Sev-A conocidos; 0 regresiones en guardado, pagos no P2W, tienda o inicio en frío.
- Cada candidato (`RC1`, `RC2`...) reinicia el reloj de pruebas críticas completas antes de promoverse a Gold.

**Flujos de Trabajo:**
- RC Branch -> Smoke + Regression + Platform Compliance -> War Room Daily -> Sign-off o RC+1.

**Dependencias:**
- PR-18
- PR-25
- PR-42
- PR-44

**Riesgos:** Arreglar un bug menor en RC rompiendo un flujo crítico distinto ("Fix Regression") y no detectarlo por prisa.

**Mitigación:** Todo parche en rama RC exige aprobación dual y pase automático completo antes de empaquetar.

**Criterios de Aprobación:**
- Superación limpia de ciclo completo de certificación interna sin defectos Sev-A ni Sev-B críticos abiertos.

**Ejemplos Prácticos:**
- Si RC1 falla un requisito de suspensión en iPadOS al minimizar la app durante navegación marina, se genera RC2 verificando la reconexión en los 3 sistemas operativos.

**Relación con Biblias:** PE-TB-1.0 (TB-42..44) · QA & LiveOps Bible

**Referencias Cruzadas:** PR-18, PR-22, PR-27, PR-42

### PR-27 · Gold Master
**Responsable:** Executive Producer & Studio Director

**Objetivos:**
- Declarar la compilación 1.0 oficial inmutable enviada a tiendas digitales y sellar la línea de respaldo.

**Responsabilidades:**
- Release Manager archiva símbolos de depuración, hashes y artefactos; Producción prepara inmediatamente el plan acotado del Parche Día 1 si procede.

**Procesos:**
- Etiquetado inmutable en Git (`REL_1.0_GOLD_MASTER`), verificación de firmas criptográficas y ensayo de descarga real desde servidores CDN.

**Estándares Obligatorios:**
- El producto grabado en Gold Master debe ser completamente jugable y digno incluso antes de cualquier actualización adicional.

**Flujos de Trabajo:**
- Aprobación RC Final -> Etiquetado Gold -> Envío a Plataformas -> Archivo Inmutable + Preparación Day-1.

**Dependencias:**
- PR-26
- PR-29
- PR-42

**Riesgos:** Descuidar la calidad de Gold Master confiando en arreglar medio juego en un parche Día 1 masivo.

**Mitigación:** El Parche Día 1 solo recoge mejoras detectadas durante el periodo de espera de certificación, jamás sistemas incompletos.

**Criterios de Aprobación:**
- Aprobación formal en todas las tiendas objetivo y respaldo completo de artefactos y símbolos.

**Ejemplos Prácticos:**
- Tras sellar Gold Master, la rama `release/1.0.x` queda protegida mientras la rama principal prepara las mejoras del lanzamiento mundial y Temporada 1.

**Relación con Biblias:** PE-MI-1.0 · PE-TB-1.0 (TB-43)

**Referencias Cruzadas:** PR-26, PR-28, PR-29

### PR-28 · Early Access
**Responsable:** Executive Producer & Live Ops Lead

**Objetivos:**
- Regular la ejecución de un eventual periodo de Acceso Anticipado o Reino Público de Pruebas (PTR) abierto sin dañar la reputación de la marca.

**Responsabilidades:**
- Live Ops Lead y Community/QA recogen telemetría real de equilibrio económico, servidores y bugs de concurrencia.

**Procesos:**
- Si se habilita Early Access o PTR previo al 1.0, la compilación mantiene calidad jugable estable (nivel Beta alta) con expectativas transparentes y cero borrado injusto de progresos cosméticos legítimos.

**Estándares Obligatorios:**
- Prohibido utilizar Early Access como excusa para vender un producto roto o cobrar microtransacciones sobre sistemas inacabados.
- Toda economía de prueba en PTR permanece aislada de cuentas Live reales.

**Flujos de Trabajo:**
- Checklist de Preparación EA/PTR -> Apertura controlada por oleadas -> Telemetría + Parches semanales -> Graduación a 1.0.

**Dependencias:**
- Live Ops v1.2.5 (Fidelización PTR)
- PR-25
- PR-30

**Riesgos:** Quemar la primera impresión mundial lanzando demasiado pronto sin contenido suficiente o servidores inestables.

**Mitigación:** La apertura externa únicamente ocurre tras superar Gate-04 (Beta) con servidores dimensionados al 200% de la previsión.

**Criterios de Aprobación:**
- Estabilidad de sesión >99.5% y notas públicas claras sobre el alcance incluido en el periodo de pruebas.

**Ejemplos Prácticos:**
- Los participantes en PTR prueban el Mercado Global y el Temporal de Levante recibiendo recompensas conmemorativas cosméticas en lanzamiento (`Live Ops v1.2.5`).

**Relación con Biblias:** Live Ops v1.2.5 · PE-GDB-1.0

**Referencias Cruzadas:** PR-25, PR-29, PR-30

### PR-29 · Lanzamiento mundial
**Responsable:** Executive Producer & Live Ops Director

**Objetivos:**
- Ejecutar un despliegue global sincronizado PC + Tablets + Móviles con capacidad de respuesta inmediata ante picos de carga.

**Responsabilidades:**
- Centro de Mando de Lanzamiento operativo 72 horas continuas con turnos rotativos (sin fatiga) cubriendo Backend, Cliente, QA y Soporte.

**Procesos:**
- Despliegue escalonado de infraestructura ("Pre-warm" de base de datos/matchmaking), apertura progresiva de tráfico, monitorización de latencia y protocolo preaprobado de hotfix.

**Estándares Obligatorios:**
- Disponibilidad de inventario, guardado en nube y entrega de ediciones Estándar/Deluxe/Coleccionista verificada al 100% antes de abrir colas.
- Prohibido improvisar cambios en servidor vivo sin pruebas previas en Staging.

**Flujos de Trabajo:**
- T-48h Pre-Warm -> T-0 Apertura Global -> Monitorización 72h en Turnos -> Post-Launch Stabilization Week.

**Dependencias:**
- PR-27
- PR-30
- PE-TB-1.0 (TB-45)

**Riesgos:** Colapso de inicio de sesión o corrupción de entregas de ediciones el Día 1.

**Mitigación:** Ensayos generales de carga ("Load Tests") simulando 3x el pico estimado dos semanas antes del lanzamiento.

**Criterios de Aprobación:**
- Disponibilidad global >=99.9%, cero pérdida de compras/ediciones y tiempo medio de emparejamiento <10s.

**Ejemplos Prácticos:**
- Durante la semana de lanzamiento, tres turnos de 8h cubren Europa, América y Asia garantizando descanso real y respuesta técnica en <30 minutos.

**Relación con Biblias:** Live Ops v1.2.5 · PE-TB-1.0 (TB-33..37, TB-45)

**Referencias Cruzadas:** PR-27, PR-30, PR-42

## Parte IV — Live Operations, Expansiones, Temporadas, Recursos y Outsourcing (Capítulos 30–37)

### PR-30 · Live Operations
**Responsable:** Live Ops Producer & Studio Director

**Objetivos:**
- Transformar el estudio de desarrollo único en una organización dual capaz de operar el servicio vivo diario mientras fabrica el futuro a largo plazo.

**Responsabilidades:**
- Live Ops mantiene calendario continuo de 12 meses, balanceo sano de economía CR/FL, seguridad antitrampas y rotación de eventos.

**Procesos:**
- Separación física de equipos en dos pistas ("Two-Track Model"): Pista A (Servicio Vivo, hotfixes, temporadas y eventos mensuales) y Pista B (Expansiones Mayores Anuales).

**Estándares Obligatorios:**
- Cero ventaja competitiva en tienda ni cajas aleatorias opacas (`Live Ops v1.2.5`).
- Toda actualización mayor entra al PTR con mínimo 14 días de anticipación.

**Flujos de Trabajo:**
- Calendario Anual -> Preparación en Staging/PTR -> Despliegue Sin Tiempo de Inactividad ("Zero-Downtime Rolling") -> Monitoreo 48h.

**Dependencias:**
- Live Ops v1.2.5
- PE-TB-1.0 (TB-45, TB-46)
- PR-31..34

**Riesgos:** Que los incendios de Live Ops absorban a todos los ingenieros y artistas cancelando en la práctica las expansiones futuras.

**Mitigación:** Presupuesto protegido de capacidad: al menos el 55% del estudio permanece asignado a Expansiones y Evolución en Pista B.

**Criterios de Aprobación:**
- Cadencia estable de parches quincenales/mensuales sin caída de ritmo en el desarrollo anual.

**Ejemplos Prácticos:**
- Mientras la Pista A opera Carnaval de Nueva Ceuta y ajusta el Mercado Global, la Pista B construye los túneles de Gibraltar para Año 1.

**Relación con Biblias:** Live Ops v1.2.5 · PE-GDB-1.0 (GDB-38, GDB-39) · PE-TB-1.0 (TB-45)

**Referencias Cruzadas:** PR-29, PR-31, PR-32, PR-33, PR-48

### PR-31 · Gestión de expansiones
**Responsable:** Senior Producer & Executive Producer

**Objetivos:**
- Planificar y entregar las cuatro grandes expansiones territoriales (`Gibraltar`, `Aeropuerto`, `Las Islas`, `La Sierra`) como mini-campañas AAA anuales.

**Responsabilidades:**
- Célula de Expansión ejecuta diseño, bioma, facciones nuevas y misiones; Producción coordina su descarga modular sin inflar el cliente base.

**Procesos:**
- Cada expansión sigue su propio ciclo completo comprimido: Preproducción en paralelo -> Vertical Biome Check -> Alpha Regional -> Beta + PTR -> Lanzamiento Anual.

**Estándares Obligatorios:**
- Todo contenido jugable central e historia de expansión es accesible gratuitamente post-lanzamiento (`Live Ops v1.2.5`), garantizando que la base de jugadores nunca se fragmente.
- Descarga modular vía `Addressables` respetando límites de almacenamiento móvil.

**Flujos de Trabajo:**
- Aprobación de Canon en Comité -> Producción Pista B (9–11 meses) -> PTR Público -> Lanzamiento Integrado.

**Dependencias:**
- Live Ops v1.2.5
- PE-NB-1.0 (NB-11, NB-47)
- PE-TB-1.0 (TB-08, TB-50)

**Riesgos:** Romper misiones antiguas, inventarios veteranos o balanceo de economía base al conectar un nuevo mapa.

**Mitigación:** Pruebas automatizadas de regresión sobre partidas guardadas heredadas del Año 0 antes de cada expansión.

**Criterios de Aprobación:**
- Entrega anual puntual con 100% de compatibilidad con cuentas veteranas y paridad PC/Tablet/Móvil.

**Ejemplos Prácticos:**
- Cuando sale `Las Islas` en Año 3, los jugadores nuevos empiezan normalmente en Vigía Sur mientras los veteranos zarpan hacia el archipiélago sin migraciones destructivas.

**Relación con Biblias:** Live Ops v1.2.5 · PE-NB-1.0 (NB-47) · PE-AB-1.0 (AB-47) · PE-AU-1.0 (AU-48)

**Referencias Cruzadas:** PR-21, PR-30, PR-32, PR-48

### PR-32 · Gestión de temporadas
**Responsable:** Live Ops Producer

**Objetivos:**
- Operar el ciclo trimestral del `Pase del Estrecho` (100 niveles, rama gratuita y rama cosmética premium + misiones semanales) con producción adelantada y sin fatiga.

**Responsabilidades:**
- Live Ops Producer mantiene siempre una temporada en vivo, otra en certificación/PTR y una tercera en producción artística ("3-Season Pipeline").

**Procesos:**
- Cadena de 12 semanas por temporada con cierre de diseño en Semana 1, cierre de activos cosméticos en Semana 6, balanceo/QA en Semana 9 y envío a tiendas en Semana 10.

**Estándares Obligatorios:**
- Cero elementos pay-to-win en los 100 niveles del pase; las recompensas de rama gratuita incluyen CR y FL reales (`Live Ops v1.2.5`).
- Toda apariencia de arma, vehículo o música de refugio supera filtro `AB`/`AU`/`SIM`.

**Flujos de Trabajo:**
- Tema de Temporada -> 100 Tiers + Misiones -> Look/Sound Audit -> PTR Balance -> Rotación Automática.

**Dependencias:**
- Live Ops v1.2.5
- PE-AB-1.0 (AB-29, AB-30)
- PE-SIM-1.0 (SIM-46)

**Riesgos:** Improvisar rellenos de baja calidad en los 100 niveles o retrasar el cambio de temporada.

**Mitigación:** Banco de reservas estacionales curado con 1 temporada de margen y prohibición de variantes de relleno repetitivas.

**Criterios de Aprobación:**
- Curva de progresión justa verificada (completable jugando normalmente sin exigir jornadas abusivas).

**Ejemplos Prácticos:**
- La Temporada de Otoño coordina apariencias marineras de la Cofradía con música de refugio acústica y misiones semanales ambientadas en Puerto Bahía.

**Relación con Biblias:** Live Ops v1.2.5 (Sección 5) · PE-AB-1.0 (AB-29)

**Referencias Cruzadas:** PR-30, PR-33, PR-34

### PR-33 · Gestión de eventos
**Responsable:** Live Ops Producer

**Objetivos:**
- Orquestar la ejecución fiable de los 8 Eventos Mundiales y el calendario anual de 12 meses sin requerir deploys riesgosos de última hora.

**Responsabilidades:**
- Live Ops Producer programa activación/desactivación por configuración remota verificada (`LiveOpsManager`) con pruebas previas completas.

**Procesos:**
- Todos los activos visuales, climáticos (`WeatherManager`), radiofónicos y de recompensas de un evento se integran en el parche previo en estado latente ("Dark-Launched") y se activan por reloj de servidor.

**Estándares Obligatorios:**
- Ensayo completo del arranque y cierre automático de cada evento en Staging simulando reloj acelerado 48h antes.

**Flujos de Trabajo:**
- Dark Launch en build verificada -> Ensayo de reloj en Staging -> Activación remota -> Monitoreo -> Cierre limpio sin artefactos colgados.

**Dependencias:**
- Live Ops v1.2.5 (8 Eventos y Calendario 12M)
- PE-TB-1.0 (TB-45)
- PE-SIM-1.0 (SIM-18)

**Riesgos:** Eventos que crashean al activarse en directo o dejan efectos climáticos atascados al finalizar.

**Mitigación:** Botón maestro de reversión instantánea ("Kill Switch") en backend capaz de restaurar el mundo normal en <60 segundos.

**Criterios de Aprobación:**
- 100% de eventos ensayados en transición Encendido -> Pico -> Apagado antes de fecha pública.

**Ejemplos Prácticos:**
- El `Temporal de Levante` se valida en Staging comprobando que lluvia, viento `AU-24`, spawns de rescate y el retorno al sol funcionan sin fugas de memoria.

**Relación con Biblias:** Live Ops v1.2.5 (Secciones 6 y 10) · PE-AU-1.0 (AU-14) · PE-SIM-1.0 (SIM-18)

**Referencias Cruzadas:** PR-30, PR-32, PR-34

### PR-34 · Gestión de contenido descargable
**Responsable:** Senior Producer & Technical Producer

**Objetivos:**
- Regular la empaquetación, descarga incremental, tienda oficial y packs justos sin fragmentar jugadores ni violar límites móviles.

**Responsabilidades:**
- Technical Producer controla tamaño en disco y compatibilidad de manifiestos `Addressables`; Senior Producer audita que todo pack respete `Live Ops v1.2.5`.

**Procesos:**
- Entrega de contenido opcional cosmético (10 categorías de tienda y Packs Conmemorativos sin ventaja estadística) desacoplada del paquete obligatorio móvil.

**Estándares Obligatorios:**
- Límite estricto de instalación inicial móvil respetado (`TB-30`, `AU-44`); descarga bajo demanda para idiomas extra, expansiones tardías y texturas PC 4K.
- Rechazo inmediato de cualquier DLC que otorgue armas más fuertes o vehículos más rápidos.

**Flujos de Trabajo:**
- Definición en Catálogo -> Validación Anti-P2W -> Empaquetado CDN -> Verificación de integridad multiplataforma -> Publicación.

**Dependencias:**
- Live Ops v1.2.5 (Secciones 2, 4, 7, 12)
- PE-TB-1.0 (TB-30, TB-31)

**Riesgos:** Forzar descargas gigantescas en móviles por cada parche cosmético haciendo que los jugadores desinstalen el juego.

**Mitigación:** Parches diferenciales ligeros ("Delta Patching") y separación estricta entre cliente esencial y contenido de alta definición/expansiones.

**Criterios de Aprobación:**
- Peso de actualización dentro del presupuesto definido y validación anti-P2W firmada por Diseño y QA.

**Ejemplos Prácticos:**
- Los packs cosméticos de embarcaciones comparten exactamente la misma física, velocidad y casco que el modelo base; solo descargan texturas y timbre autorizado.

**Relación con Biblias:** Live Ops v1.2.5 · PE-TB-1.0 (TB-30) · PE-AB-1.0 (AB-28, AB-29)

**Referencias Cruzadas:** PR-31, PR-32, PR-39, PR-42

### PR-35 · Planificación de recursos
**Responsable:** Development Director & Senior Producer

**Objetivos:**
- Equilibrar carga real de trabajo frente a capacidad humana disponible en cada disciplina sin sobrecargas crónicas.

**Responsabilidades:**
- Development Director proyecta capacidad a 6 meses ("Capacity Planning") detectando con antelación picos en Arte, Localización, Audio o QA.

**Procesos:**
- Cálculo realista de capacidad considerando un máximo productivo del 75% de la semana (reservando 25% para revisiones, reuniones, formación y festivos/bajas).

**Estándares Obligatorios:**
- Prohibido planificar al 100% de la jornada o asumir horas extras como método de cumplimiento de hito.
- Reasignación temprana de personal entre Pista A y Pista B o apoyo externo planificado al detectar cuellos >110%.

**Flujos de Trabajo:**
- Demanda de Roadmap -> Mapa de Capacidad por Disciplina -> Detección de Picos -> Nivelación de Alcance / Apoyo Externo.

**Dependencias:**
- PR-20
- PR-23
- PR-37

**Riesgos:** Colapsar a QA, Localización o Audio en las últimas cuatro semanas previas a Beta porque todo llega a la vez.

**Mitigación:** Entregas en oleadas escalonadas ("Wave Drops") desde Alpha: misiones y activos llegan cada 2 semanas en lotes equilibrados.

**Criterios de Aprobación:**
- Mapa de capacidad equilibrado sin ningún departamento por encima del 90% de carga nominal sostenida.

**Ejemplos Prácticos:**
- Las 50 misiones principales se graban y localizan en cuatro oleadas de 12–13 misiones entre Alpha y Beta, evitando saturar estudios de voz y QA al cierre.

**Relación con Biblias:** PE-NB-1.0 (NB-40) · PE-AU-1.0 (AU-45)

**Referencias Cruzadas:** PR-20, PR-36, PR-37

### PR-36 · Gestión de presupuesto (sin cifras económicas concretas)
**Responsable:** Executive Producer & Studio Director

**Objetivos:**
- Gobernar la eficiencia financiera y operativa mediante presupuestos relativos de esfuerzo, prioridad estratégica y retorno de calidad sin exponer cifras confidenciales.

**Responsabilidades:**
- Executive Producer asigna sobres relativos de capacidad ("Investment Buckets") por pilar: Núcleo Jugable, Mundo y Regiones, Infraestructura Online/Móvil, Arte/Audio y Reserva de Contingencia.

**Procesos:**
- Revisión mensual de "Burn Rate de Esfuerzo vs Valor Entregado": medir si el esfuerzo invertido mejora realmente lo que el jugador siente en pantalla.

**Estándares Obligatorios:**
- Regla 70/20/10 de inversión creativa: 70% en pilares centrales probados, 20% en diferenciación única del Estrecho (embarcaciones, radio `144.8`, clima vivo) y 10% en innovación/herramientas.
- Reserva obligatoria de contingencia jamás asignada al alcance base hasta superar Beta.

**Flujos de Trabajo:**
- Asignación por Sobres Relativos -> Seguimiento Mensual por Hito -> Rebalanceo Ejecutivo ante Desviaciones.

**Dependencias:**
- PR-15
- PR-20
- PR-35
- PR-37

**Riesgos:** Gastar recursos desproporcionados en sistemas secundarios decorativos dejando infrafinanciada la optimización móvil o QA.

**Mitigación:** Vinculación directa de toda partida de outsourcing o herramienta nueva a un retorno medible de calidad o ahorro de tiempo.

**Criterios de Aprobación:**
- Equilibrio verificado entre esfuerzo consumido y avance real de hitos dentro de la reserva de contingencia.

**Ejemplos Prácticos:**
- En lugar de producir cinemáticas pre-renderizadas costosas para misiones secundarias, se invierte ese esfuerzo relativo en enriquecer la IA naval, la iluminación de Nueva Ceuta y los diálogos dinámicos.

**Relación con Biblias:** PE-MI-1.0 (Regla 5) · Live Ops v1.2.5

**Referencias Cruzadas:** PR-03, PR-15, PR-35, PR-37

### PR-37 · Gestión de proveedores externos
**Responsable:** Senior Producer & Discipline Directors

**Objetivos:**
- Integrar estudios de co-desarrollo, arte 3D, localización, estudios de doblaje y QA externo sin degradar la coherencia ni perder control del canon.

**Responsabilidades:**
- Senior Producer gestiona contratos, hitos y propiedad intelectual; Directores de Disciplina validan calidad estética/técnica al 100%.

**Procesos:**
- Todo proveedor supera una "Prueba Piloto Pagada" (1 activo completo de muestra) antes de recibir lotes de producción.

**Estándares Obligatorios:**
- Prohibido externalizar arquitectura núcleo del motor, diseño principal o decisiones de marca sonora.
- Todo briefing externo incluye obligatoriamente las secciones relevantes de `AB`, `AU`, `SIM` y convenciones de nomenclatura.

**Flujos de Trabajo:**
- Paquete Briefing (`OUT_`) -> Piloto de Calibración -> Producción por Lotes -> Inspección In-Engine -> Aceptación y Pago por Hito.

**Dependencias:**
- PE-AB-1.0 (AB-49, AB-50)
- PE-AU-1.0 (AU-45, AU-50)
- PE-SIM-1.0 (SIM-46)

**Riesgos:** Recibir decenas de modelos o locuciones que violan las paletas PBR, límites de polígonos o tono emocional del estudio.

**Mitigación:** Validadores automáticos entregados al propio proveedor para filtrar errores técnicos antes incluso de enviar los ficheros.

**Criterios de Aprobación:**
- Tasa de aceptación en primera/segunda revisión >= 90% tras superar el piloto inicial.

**Ejemplos Prácticos:**
- Un estudio externo de vehículos recibe las reglas de desgaste PBR de `AB-28`, límites de malla de `TB-30`, guía de paridad acústica de `SIM-30` y el script validador oficial.

**Relación con Biblias:** PE-AB-1.0 (AB-49) · PE-AU-1.0 (AU-45) · PE-SIM-1.0 (SIM-46)

**Referencias Cruzadas:** PR-10, PR-35, PR-39, PR-46

## Parte V — Pipeline Interdepartamental, Activos, Herramientas y CI/CD (Capítulos 38–42)

### PR-38 · Pipeline entre departamentos
**Responsable:** Development Director & Technical Producer

**Objetivos:**
- Estandarizar los traspasos de trabajo ("Handoffs") entre Diseño, Arte, Narrativa, Audio, Programación y QA eliminando fricciones.

**Responsabilidades:**
- Technical Producer diseña y mantiene el flujo continuo de producción; cada Lead garantiza entregas conformes en cada frontera.

**Procesos:**
- Cadena secuencial desacoplada por contratos: (1) Diseño Whitebox + Contrato Datos -> (2) Validación Métrica/NavMesh -> (3) Pase Paralelo Arte + Narrativa + Audio -> (4) Integración Código/Eventos -> (5) QA en Build Real.

**Estándares Obligatorios:**
- Prohibido pasar un activo o nivel al siguiente departamento si aún incumple sus validaciones automáticas previas.

**Flujos de Trabajo:**
- Diseño -> Tech Metric Check -> Arte / Narrativa / Audio en Paralelo -> Integración -> QA Certification.

**Dependencias:**
- PR-08
- PR-19
- PR-39
- PR-41

**Riesgos:** Arte detallando geometría final sobre diseños de nivel cuyas coberturas aún cambian cada semana.

**Mitigación:** Compuerta "Whitebox Sign-Off": Diseño y QA juegan y aprueban la jugabilidad pura de bloques grises antes de iniciar el arte final.

**Criterios de Aprobación:**
- Cero retrabajo de arte final por cambios geométricos mayores tras Whitebox Sign-Off.

**Ejemplos Prácticos:**
- En Puerto Bahía, las alturas de contenedores y líneas de tiro quedan selladas tras probar el whitebox contra la IA; solo entonces entra Arte a vestir texturas y luces.

**Relación con Biblias:** PE-TB-1.0 · PE-AB-1.0 (AB-47) · PE-AU-1.0 (AU-45)

**Referencias Cruzadas:** PR-08, PR-10, PR-39, PR-45, PR-46, PR-47

```text
[ DISEÑO: Whitebox + Data ] ---> (GATE MÉTRICO/IA) ---> [ ARTE: PBR/LOD/Luz ] ---+
                                                   +-> [ NARRATIVA: Guion/VO ] +--> [ INTEGRACIÓN & CI/CD ] -> [ QA ]
                                                   +-> [ AUDIO: Foley/Mix    ] -+
```

### PR-39 · Gestión de activos
**Responsable:** Technical Producer & Art/Audio Leads

**Objetivos:**
- Mantener el repositorio del proyecto limpio, liviano para clonado, libre de basura huérfana y con trazabilidad total de origen.

**Responsabilidades:**
- Technical Artist y Technical Audio gestionan librerías maestras separadas ("Source Vault") de los activos optimizados exportados a Unity 6 LTS.

**Procesos:**
- Separación estricta entre archivos fuente pesados (`.psd`, `.blend`, `.zpr`, WAV 96k/24b) en almacén maestro y activos de motor (`.fbx`, `.png`/ASTC, `.wav` comprimidos, Addressables).

**Estándares Obligatorios:**
- Nomenclatura 100% conforme a `AB-50` y `AU-50`; archivos sin uso durante dos hitos se purgan automáticamente tras archivo.
- Uso obligatorio de Git LFS / control binario con bloqueo de escenas y prefabs para evitar conflictos binarios.

**Flujos de Trabajo:**
- Source Vault -> Exportador Automatizado -> Validación de Presupuesto -> Commit en Unity Addressables.

**Dependencias:**
- PE-TB-1.0 (TB-02, TB-31)
- PE-AB-1.0 (AB-49, AB-50)
- PE-AU-1.0 (AU-45, AU-50)

**Riesgos:** Repositorios inflados a cientos de gigabytes por archivos duplicados, texturas 8K sin comprimir y copias "Final_v2_REAL".

**Mitigación:** Bot nocturno auditor de pesos, duplicados y activos huérfanos no referenciados en ninguna escena o `DataManager`.

**Criterios de Aprobación:**
- 0 activos huérfanos o fuera de nomenclatura en rama principal antes de Beta y RC.

**Ejemplos Prácticos:**
- Un modelo de embarcación en alta resolución vive en la bóveda maestra mientras al proyecto de Unity solo entra la malla con sus 4 LODs y texturas comprimidas por plataforma.

**Relación con Biblias:** PE-TB-1.0 (TB-02) · PE-AB-1.0 (AB-49, AB-50) · PE-AU-1.0 (AU-50)

**Referencias Cruzadas:** PR-34, PR-38, PR-41, PR-42

### PR-40 · Herramientas de producción
**Responsable:** Technical Producer & Tools Lead

**Objetivos:**
- Dotar al equipo de herramientas internas limpias en el Editor de Unity 6 LTS y gestión de proyecto que multipliquen la productividad.

**Responsabilidades:**
- Tools Engineering construye y da soporte a validadores de `DataManager`, inspecciones de presupuesto por sector, editores de misiones y gestores de diálogo/localización.

**Procesos:**
- Todo dolor repetitivo detectado por más de tres artistas o diseñadores entra como tarea prioritaria del equipo de Herramientas.

**Estándares Obligatorios:**
- Un solo sistema maestro de seguimiento de tareas enlazado con Git commits, builds CI/CD y reportes de QA.
- Las herramientas internas de edición validan contratos de `DataManager` antes de permitir guardar cambios.

**Flujos de Trabajo:**
- Fricción detectada en célula -> Solicitud a Tools -> Prototipo en 1 sprint -> Adopción y documentación breve.

**Dependencias:**
- PE-TB-1.0 (TB-42, TB-43)
- PR-41

**Riesgos:** Desarrollar herramientas internas complejas que nadie usa mientras la gente sigue editando JSON a mano.

**Mitigación:** Diseño centrado en el usuario interno ("Internal UX") validando cada herramienta directamente sentado junto al diseñador o artista.

**Criterios de Aprobación:**
- Reducción demostrada del tiempo de integración de sectores, misiones o tablas de tienda.

**Ejemplos Prácticos:**
- El "Sector Budget Inspector" dentro de Unity muestra en verde/ámbar/rojo si un sector `400x400m` excede memoria móvil o draw calls antes incluso de hacer commit.

**Relación con Biblias:** PE-TB-1.0 (TB-42) · PE-AB-1.0 (AB-46)

**Referencias Cruzadas:** PR-39, PR-41, PR-42, PR-45

### PR-41 · Automatización de procesos
**Responsable:** Technical Producer & DevOps/Tools Lead

**Objetivos:**
- Eliminar errores humanos y tareas mecánicas repetitivas mediante automatización fiable y auditable.

**Responsabilidades:**
- Automatizar importación de texturas/audio, compilación multiplataforma, generación de notas de cambio, exportación de localización y smoke tests.

**Procesos:**
- Regla "Si una tarea se hace igual más de tres veces, se automatiza": scripts pre-commit y pipelines nocturnos.

**Estándares Obligatorios:**
- Cero creación manual de paquetes para tiendas, cero copia manual de traducciones y cero validación manual de nombres de archivo.

**Flujos de Trabajo:**
- Evento Git / Horario Nocturno -> Validadores Automáticos -> Empaquetado -> Reporte Directo al Canal del Equipo.

**Dependencias:**
- PR-40
- PR-42
- PE-TB-1.0 (TB-43)

**Riesgos:** Automatizaciones opacas que fallan silenciosamente o nadie entiende mantener cuando cambian requisitos.

**Mitigación:** Scripts declarativos versionados en el propio repositorio con alertas claras indicando qué archivo rompió qué regla y cómo corregirlo.

**Criterios de Aprobación:**
- Tiempo ahorrado verificable y 100% de builds repetibles de forma determinista desde un servidor limpio.

**Ejemplos Prácticos:**
- Al subir nuevas tablas en `DataManager`, un script valida automáticamente que no existan IDs duplicados, campos vacíos ni ítems cosméticos con bonos de combate.

**Relación con Biblias:** PE-TB-1.0 (TB-43) · PE-AU-1.0 (AU-45)

**Referencias Cruzadas:** PR-02, PR-39, PR-40, PR-42

### PR-42 · Integración con CI/CD
**Responsable:** Technical Producer & Build Engineering

**Objetivos:**
- Garantizar que la rama principal compile y arranque todos los días en PC, Tablet y Móvil sin sorpresas tardías.

**Responsabilidades:**
- Build Engineering opera la granja de compilación Unity 6 LTS con tres niveles de pipeline: Pre-Merge rápido, Nocturno Completo y Release Firmado.

**Procesos:**
- Pre-Merge (`<12 min`): `tsc`/C# compile, tests unitarios de `EventBus`/economía/guardado y validadores de esquema.
- Nocturno (`Nightly`): build completa PC + Android + iOS, prueba automatizada de arranque, vuelo de cámara por las regiones y métricas de memoria/LUFS.

**Estándares Obligatorios:**
- Rama principal rota ("Red Main") tiene prioridad absoluta sobre cualquier tarea de feature: se repara o revierte en <60 minutos.

**Flujos de Trabajo:**
- PR -> Fast CI -> Merge -> Nightly Multiplatform Build -> Bot Test Automatizado -> Distribución Matinal a QA.

**Dependencias:**
- PE-TB-1.0 (TB-43, TB-44)
- PR-10
- PR-41

**Riesgos:** Descubrir un viernes que iOS o Android llevan dos semanas sin compilar por un plugin o shader añadido en PC.

**Mitigación:** Compilación cruzada obligatoria diaria de las tres familias de plataforma sin excepción.

**Criterios de Aprobación:**
- Tasa de disponibilidad verde de build matinal para QA >= 95% durante todo el ciclo.

**Ejemplos Prácticos:**
- Si un cambio en shaders rompe el compilador móvil a medianoche, el bot etiqueta al autor automáticamente y QA recibe la última build verde verificada sin perder su mañana.

**Relación con Biblias:** PE-TB-1.0 (TB-43, TB-44) · PE-AU-1.0 (AU-47)

**Referencias Cruzadas:** PR-10, PR-26, PR-41, PR-44

```text
[ PR COMMIT ] -> [ FAST CI: Compilación + Unit + Esquema ] -> [ MAIN ]
                                                                |
[ DISTRIBUCIÓN QA ] <--- [ BOTS MEMORIA / LUFS / SMOKE ] <--- [ NIGHTLY: PC + TABLET + MÓVIL ]
```

## Parte VI — Gestión de Calidad y Coordinación por Disciplina (Capítulos 43–47)

### PR-43 · Gestión de calidad
**Responsable:** QA Lead & Executive Producer

**Objetivos:**
- Instaurar la calidad como responsabilidad compartida de todo el estudio, no como filtro final tardío de QA.

**Responsabilidades:**
- Cada autor verifica su trabajo en el juego antes de entregar; QA diseña pruebas exploratorias, de estrés, red y cumplimiento.

**Procesos:**
- Definición única de "Terminado" (`Definition of Done`): implementado + revisado + probado en PC y Móvil + sin warnings críticos + documentación sincronizada.

**Estándares Obligatorios:**
- Ninguna característica puede marcarse completa basándose solo en el editor de PC si afecta HUD, controles, red o rendimiento móvil.

**Flujos de Trabajo:**
- Auto-test del Autor -> Peer Check -> QA Feature Verification -> Regresión Multiplataforma.

**Dependencias:**
- PR-10
- PR-18
- PR-22
- PR-44

**Riesgos:** Tratar a QA como red de seguridad para código o niveles entregados sin probar ni una vez.

**Mitigación:** Rechazo inmediato de tickets devueltos al autor ("Bounce Back") si fallan la prueba mínima de humo en el arranque.

**Criterios de Aprobación:**
- Tendencia decreciente sostenida de regresiones reabiertas y satisfacción alta en playtests internos.

**Ejemplos Prácticos:**
- Un botón nuevo en el inventario debe probarse con ratón, teclado y pantalla táctil en relación de aspecto de móvil antes de enviarse a revisión.

**Relación con Biblias:** PE-GDB-1.0 (GDB-42) · PE-TB-1.0 (TB-44) · PE-AU-1.0 (AU-47)

**Referencias Cruzadas:** PR-02, PR-18, PR-42, PR-44

### PR-44 · Coordinación con QA
**Responsable:** QA Lead & Production Manager

**Objetivos:**
- Integrar a QA desde el día uno de cada funcionalidad y asegurar cobertura completa sobre juego en solitario, cooperativo, móvil y Live Ops.

**Responsabilidades:**
- QA embebido asiste al refinamiento de requisitos, redacta planes de prueba paralelos al desarrollo y lidera la certificación final.

**Procesos:**
- Tres capas de QA: QA Embebido en Células (funcional diario), QA Central Multiplataforma (regresión, guardado, red, carga, rendimiento) y Audio/Loc QA especializado.

**Estándares Obligatorios:**
- Acceso directo de QA a comandos de teletransportación, clima, tiempo y estado de misión en builds de desarrollo para reproducir escenarios extremos en segundos.

**Flujos de Trabajo:**
- Ticket Ready -> Plan de Pruebas QA -> Ejecución en Build Matinal -> Triaje Conjunto -> Sign-off.

**Dependencias:**
- PE-TB-1.0 (TB-44)
- PE-AU-1.0 (AU-47)
- PR-18
- PR-43

**Riesgos:** Aislar a QA en una fase tardía o negarles herramientas de prueba rápidas perdiendo horas caminando por el mapa.

**Mitigación:** Mantenimiento prioritario de consola/menú de QA seguro (compilado fuera de Release) con estados reproducibles.

**Criterios de Aprobación:**
- Cobertura del 100% de misiones principales, sistemas críticos y matrices de dispositivos antes de cada Gate.

**Ejemplos Prácticos:**
- Para validar `M-24`, QA carga directamente el preset de estado previo con reputación negativa en Puerto Bahía y confirma que el bloqueo aduanero responde sin errores.

**Relación con Biblias:** PE-TB-1.0 (TB-44) · QA & LiveOps Bible

**Referencias Cruzadas:** PR-18, PR-26, PR-43, PR-45

### PR-45 · Coordinación con programación
**Responsable:** Technical Producer & Technical Director

**Objetivos:**
- Proteger la arquitectura limpia de los 20 gestores desacoplados, la estabilidad de red autoritativa y los presupuestos estrictos de frame-time.

**Responsabilidades:**
- Technical Producer sincroniza prioridades entre Ingeniería de Núcleo, Gameplay, Red, Backend y las necesidades de Diseño/Arte.

**Procesos:**
- Revisión semanal de arquitectura y presupuestos ("Perf & Architecture Sync") analizando picos de CPU, asignaciones GC, tamaño de paquetes de red y tiempos de carga.

**Estándares Obligatorios:**
- Prohibido introducir dependencias circulares entre módulos ni saltarse `EventBus` y `DataManager`.
- Toda nueva mecánica multijugador define desde el día uno qué corre autoritativamente en servidor/host (`IReplicable`) y cómo degrada ante latencia.

**Flujos de Trabajo:**
- Diseño Técnico Ligero (`RFC` corto) -> Revisión de Technical Lead -> Implementación con Tests -> Profiling PC/Móvil -> Merge.

**Dependencias:**
- PE-TB-1.0 (Todo el canon)
- PR-19
- PR-40
- PR-42

**Riesgos:** Acumular deuda técnica o romper compatibilidad de partidas guardadas en actualizaciones en vivo.

**Mitigación:** Migradores automáticos versionados en `SaveManager` probados contra archivos de guardado reales de versiones anteriores.

**Criterios de Aprobación:**
- Cero regresiones de frame-time, 0 fugas de memoria en sesiones de 2h y pruebas de migración de guardado en verde.

**Ejemplos Prácticos:**
- Antes de activar un nuevo evento climático de `LiveOpsManager`, Ingeniería confirma 0 allocations por frame durante el bucle principal del temporal.

**Relación con Biblias:** PE-TB-1.0 (TB-01..50)

**Referencias Cruzadas:** PR-08, PR-38, PR-42, PR-46

### PR-46 · Coordinación con arte
**Responsable:** Senior Producer & Art Director

**Objetivos:**
- Sincronizar la producción de biomas, arquitectura modular, personajes, vehículos, armas cosméticas e interfaz bajo identidad 60-30-10 y límites móviles.

**Responsabilidades:**
- Producer de Arte y Technical Art Director traducen cada capítulo de `PE-AB-1.0` en lotes medibles con presupuestos estrictos de polígonos, materiales y UI.

**Procesos:**
- Producción modular en cuatro escalones: Kit Arquitectónico Reutilizable -> Vestido de Sector -> Pase de Iluminación y Atmósfera -> Pase Final de Optimización/LOD.

**Estándares Obligatorios:**
- Toda pieza cosmética de tienda o pase respeta la silueta jugable, realismo mediterráneo anti-slop y cero desventajas/ventajas visuales.
- Revisión de contraste y legibilidad UI simultánea en monitor 1440p y pantalla táctil móvil.

**Flujos de Trabajo:**
- Concept/Mood (`AB`) -> Bloqueo Modular -> Textura PBR -> Revisión In-Engine con Iluminación de Clima -> LOD/Móvil Gate.

**Dependencias:**
- PE-AB-1.0 (AB-01..50)
- PE-TB-1.0 (TB-29, TB-30)
- PR-37
- PR-38

**Riesgos:** Artistas creando piezas únicas carísimas no reutilizables o rompiendo draw calls en Tablet y Móvil.

**Mitigación:** Librerías modulares estrictas por región y validación de Technical Art antes de cerrar cada lote.

**Criterios de Aprobación:**
- Cumplimiento simultáneo de fidelidad artística (`Art Director`) y presupuesto de render (`Technical Art`).

**Ejemplos Prácticos:**
- Las fachadas blancas de Nueva Ceuta se construyen con 18 módulos intercambiables y calcomanías de desgaste evitando modelar cada edificio desde cero.

**Relación con Biblias:** PE-AB-1.0 (AB-01..50) · PE-GDB-1.0 (GDB-35)

**Referencias Cruzadas:** PR-08, PR-37, PR-38, PR-39

### PR-47 · Coordinación con narrativa y audio
**Responsable:** Senior Producer, Narrative Director & Audio Director

**Objetivos:**
- Orquestar el delicado encaje temporal entre escritura de misiones, localización multilenguaje, sesiones de doblaje, radio `144.8 MHz`, música adaptativa e identidad sonora.

**Responsabilidades:**
- Producer de Contenido coordina el calendario conjunto Narrativa → Edición → Localización → Dirección Actoral → Edición/Mezcla → Integración.

**Procesos:**
- Bloqueo escalonado de guiones ("Script Lock" por oleadas) impidiendo llevar al estudio de voz diálogos cuya misión aún cambia de estructura.

**Estándares Obligatorios:**
- Todo nuevo evento narrativo, música de refugio o personaje pasa doble validación: funcional/LUFS (`PE-AU-1.0`) y marca estética/prueba de 5 minutos (`PE-SIM-1.0`).
- Registro centralizado de líneas `VO_` y `RAD_` trazable a IDs de misión `M-01..50`.

**Flujos de Trabajo:**
- Diseño de Misión OK -> Guion y `[TEMP_VO]` -> Script Lock -> Traducción -> Grabación Actor -> Mastering LUFS -> Integración + Subtítulos.

**Dependencias:**
- PE-NB-1.0 (NB-40)
- PE-AU-1.0 (AU-45..47)
- PE-SIM-1.0 (SIM-03, SIM-16, SIM-46)

**Riesgos:** Regrabaciones costosísimas de actores por reescribir misiones después de cerrar estudio, o música de evento que viola el ADN mediterráneo.

**Mitigación:** Uso disciplinado de `[TEMP_VO]` durante toda la iteración jugable hasta aprobar el flujo completo en playtest antes de convocar estudio.

**Criterios de Aprobación:**
- Tasa de regrabación por cambios de guion < 3% y cumplimiento al 100% de prueba ciega sonora y legibilidad de subtítulos.

**Ejemplos Prácticos:**
- Los boletines de la radio `144.8 MHz` del Acto III se graban junto a las sesiones del elenco principal en un bloque unificado una vez validado el Acto en Alpha.

**Relación con Biblias:** PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0

**Referencias Cruzadas:** PR-16, PR-35, PR-38, PR-46

## Parte VII — Evolución 5 Años, ADRs, Trazabilidad y Apéndices (Capítulos 48–50)

### PR-48 · Evolución del proyecto durante cinco años de Live Operations
**Responsable:** Executive Producer & Live Ops Director

**Objetivos:**
- Gobernar la transición ordenada desde el lanzamiento 1.0 hasta el quinto año de servicio ininterrumpido sin fatiga del equipo ni degradación técnica.
- Sincronizar las cuatro expansiones anuales (Gibraltar, Aeropuerto, Las Islas y Tánger/África) con las temporadas del Pase del Estrecho y el ciclo de 8 eventos.

**Responsabilidades:**
- Executive Producer aprueba anualmente el balance Dual-Track entre Pista A (operación viva) y Pista B (expansiones y saneamiento de plataforma).
- Technical Producer dirige las ventanas anuales de refactorización y limpieza de Addressables en los trimestres valle para sostener la paridad móvil/PC.
- Narrative Director y Creative Director custodian el arco macro de 5 años garantizando que cada expansión expanda el mundo sin romper el canon inicial.

**Procesos:**
- Revisión anual de arquitectura viva en Q4 de cada año operativo, comparando crecimiento de peso en disco, consumo de RAM en móvil y tasas de retención saludable.
- Planificación móvil de 18 meses vista: mientras se despliega la expansión del Año N, Pista B cierra preproducción de la expansión del Año N+1.
- Ejecución obligatoria en Año 4 de un ciclo de saneamiento técnico y optimización profunda de legados antes de decidir la hoja de ruta de los años 6 a 10.

**Estándares Obligatorios:**
- Ninguna expansión anual puede incrementar los requisitos mínimos base de RAM/VRAM definidos para lanzamiento 1.0 en PC o móvil sin dictamen excepcional del Comité.
- El peso descargable obligatorio en cliente debe mantenerse acotado mediante paquetes Addressables bajo demanda por región.
- Todas las mecánicas o ítems retirados de rotación estacional deben conservar soporte retrocompatible en inventarios de veteranos.

**Flujos de Trabajo:**
- Cierre Año N -> Auditoría Técnica & Telemetría -> Saneamiento Q1 -> PTR Expansión N+1 -> Despliegue Global -> Retrospectiva Interdepartamental.

**Dependencias:**
- Capítulos PR-30 a PR-33 (Live Ops, Expansiones, Temporadas y Eventos).
- TB-28 / TB-30 (Addressables y presupuestos móvil) y Live Operations Master Plan v1.2.5.

**Riesgos:** Acumulación silenciosa de deuda técnica, bloat de almacenamiento móvil y desgaste creativo tras tres o más ciclos anuales seguidos.

**Mitigación:** Bloqueo intocable del 20% de capacidad para herramientas/saneamiento (ADR-PRD-005), rotación voluntaria entre Pista A y B y saneamiento integral en Año 4.

**Criterios de Aprobación:**
- Cumplimiento simultáneo de las metas de las 4 expansiones con tasa de crash en producción < 0.2% y 0 incidentes críticos P2W.
- Tiempo medio de generación de builds CI/CD tras Año 3 igual o inferior al registrado en Lanzamiento 1.0.

**Ejemplos Prácticos:**
- Antes de activar Año 3 (Las Islas del Estrecho), el equipo dedica 4 semanas de Pista B a migrar shaders marinos y compactar atlas heredados del Año 0–2 para liberar memoria móvil.

**Relación con Biblias:** MASTER INDEX (PE-MI-1.0) · Live Operations v1.2.5 · Technical Bible (TB-30) · Narrative Bible (NB-47).

**Referencias Cruzadas:** PR-30, PR-31, PR-32, PR-35, PR-49

```text
AÑO 0 (BASE) ──▶ AÑO 1 (GIBRALTAR) ──▶ AÑO 2 (AEROPUERTO) ──▶ AÑO 3 (LAS ISLAS) ──▶ AÑO 4 (SANEAMIENTO) ──▶ AÑO 5 (TÁNGER / ÁFRICA)
   │                    │                      │                      │                      │                      │
   ▼                    ▼                      ▼                      ▼                      ▼                      ▼
S1 + 8 Eventos      Temp 2-5 + PTR         Temp 6-9 + Radars      Temp 10-13 + Naval     Refactor + Memoria     Temp 14-17 + Arco 6-10
```

### PR-49 · Registro de decisiones de producción, matriz de trazabilidad y relación con todas las Biblias
**Responsable:** Executive Producer & Comité de Revisión de Biblias

**Objetivos:**
- Consolidar los Architecture/Production Decision Records (ADR-PRD-001 a ADR-PRD-008) y garantizar trazabilidad bidireccional entre producción y todas las Biblias hermanas.
- Aplicar estrictamente la jerarquía documental de MASTER INDEX 1.0 (Precedencia #6) evitando contradicciones o duplicidades de contenido.

**Responsabilidades:**
- Comité de Revisión de Biblias aprueba toda nueva entrada ADR-PRD antes de alterar procesos del estudio o puertas entre departamentos.
- Production Manager mantiene actualizada la matriz de correspondencia entre capítulos PR y sus referencias maestras en GDB, TB, AB, NB, AU y SIM.

**Procesos:**
- Cualquier conflicto operativo entre plazos de entrega y una especificación de diseño, ingeniería, arte, narrativa o audio se escala con el formato CHG_<YEAR>_<NNNN> bajo la regla de precedencia PE-MI-1.0.
- Revisión trimestral de trazabilidad verificando que ningún capítulo de la Production Bible duplica reglas internas que pertenecen a otra Biblia.

**Estándares Obligatorios:**
- Precedencia inviolable: 1. Game Design Bible → 2. Technical Bible → 3. Art Bible → 4. Narrative Bible → 5. Audio Bible & Sonic Identity Manual → 6. Production Bible.
- Toda decisión ADR-PRD debe declarar explícitamente contexto, decisión ejecutable, impacto en producción y Biblias afectadas.

**Flujos de Trabajo:**
- Necesidad Operativa -> Propuesta ADR-PRD -> Revisión Cruzada de Leads -> Dictamen Comité -> Publicación y Actualización de Master Index.

**Dependencias:**
- MASTER INDEX 1.0 (PE-MI-1.0) y capítulos PR-11 a PR-16 (gestión documental, comité y cambios).

**Riesgos:** Desincronización silenciosa cuando un productor ajusta procesos locales sin propagar la decisión al registro ADR ni al Master Index.

**Mitigación:** Auditoría documental al cierre de cada Gate (GATE-01 a GATE-09) como requisito obligatorio de firma.

**Criterios de Aprobación:**
- 100% de los 8 ADR-PRD activos referenciados por al menos un flujo operativo real del estudio.
- Cero contradicciones detectadas en la matriz inter-Biblias por el Comité.

**Ejemplos Prácticos:**
- Si un proveedor externo solicita cambiar el formato de entrega de audio para acelerar un parche, la decisión choca con PE-AU-1.0 (Precedencia #5) y es rechazada automáticamente conforme a ADR-PRD-008 y PR-49.

**Relación con Biblias:** PE-MI-1.0 (Centro de Gobierno) · PE-GDB-1.0 · PE-TB-1.0 · PE-AB-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0.

**Referencias Cruzadas:** PR-11, PR-12, PR-13, PR-16, PR-50

```text
MASTER INDEX 1.0 (PE-MI-1.0)
                               │
    ┌────────────┬─────────────┼─────────────┬─────────────┐
    ▼            ▼             ▼             ▼             ▼
[1] GDB      [2] TB        [3] AB        [4] NB      [5] AU + SIM
    └────────────┴─────────────┬─────────────┴─────────────┘
                               ▼
              [6] PRODUCTION BIBLE 1.0 (PE-PR-1.0)
         (Gobierna Quién · Cuándo · Gates · RACI · CI/CD)
```

### PR-50 · Apéndices, glosario oficial de producción, nomenclatura y referencias cruzadas
**Responsable:** Production Manager & Documentation Lead

**Objetivos:**
- Establecer el diccionario operativo común y las convenciones oficiales de nombrado para que todos los departamentos e integradores externos hablen exactamente el mismo idioma.
- Proveer una guía rápida de incorporación (onboarding) y verificación final para todo nuevo miembro o socio colaborador de PROJECT ESTRECHO.

**Responsabilidades:**
- Production Manager actualiza el glosario oficial y la tabla de prefijos ante la creación de cualquier nueva fase o artefacto aprobado por el Comité.
- Cada Lead departamental exige el uso exacto de los prefijos MS_, GATE_, TSK_, CHG_, RISK_, OUT_, REL_, PTR_ y ADR-PRD- en herramientas de gestión y commits.

**Procesos:**
- Validación semiautomática en tracker y CI/CD de los prefijos de ticket y paquete antes de aceptar entregas internas o de outsourcing.
- Sesión obligatoria de onboarding documental en la primera semana de incorporación cubriendo PE-MI-1.0 y las secciones clave de PE-PR-1.0.

**Estándares Obligatorios:**
- Prohibido usar alias informales en documentación de hitos o builds ("build buena", "parche rápido"); todo artefacto lleva patrón REL_ o PTR_ verificado.
- Cada término del glosario oficial prevalece sobre jerga externa de proveedores o herramientas concretas.

**Flujos de Trabajo:**
- Alta en Proyecto -> Lectura PE-MI-1.0 + PR-01..PR-13 + Glosario PR-50 -> Asignación de TSK_ bajo Definition of Done.

**Dependencias:**
- Todos los capítulos previos PR-01 a PR-49.

**Riesgos:** Ambigüedad entre equipos multidisciplinares (p. ej. confundir Feature Freeze con Content Freeze o Whitebox con Vertical Slice).

**Mitigación:** Checklist obligatorio de cada Gate redactado exclusivamente con la terminología certificada en PR-50.

**Criterios de Aprobación:**
- 9 prefijos de nomenclatura y 14 términos maestros de producción completos, coherentes y enlazados en el visor del proyecto.

**Ejemplos Prácticos:**
- Un Release Manager rechaza automáticamente un archivo denominado "Estrecho_Android_final_v2.aab" y exige regenerarlo desde CI/CD bajo la convención oficial REL_1.0.0_AND_B4820.

**Relación con Biblias:** Cierre integrador de PE-PR-1.0 en sintonía con PE-MI-1.0, TB (glosario técnico), AB (glosario visual), NB (glosario narrativo), AU (glosario sonoro) y SIM (léxico identitario).

**Referencias Cruzadas:** PR-01, PR-11, PR-39, PR-42, PR-49

## Registro de Decisiones de Producción (ADR-PRD-001 a ADR-PRD-008)
### ADR-PRD-001 — Modelo Dual-Track de Producción Post-Lanzamiento (Pista A Viva + Pista B Expansión) (OBLIGATORIA)
- **Contexto:** Project Estrecho requiere operar temporadas, 8 eventos anuales y parches de estabilidad sin retrasar las 4 expansiones anuales mayores (Gibraltar, Aeropuerto, Las Islas y Tánger/África).
- **Decisión:** Dividir el calendario operativo desde Launch en dos pistas paralelas con presupuestos de capacidad bloqueados: Pista A (Live Ops, Temporadas y Eventos) y Pista B (Expansiones Mayores y Tecnología Estructural), con rotación controlada de especialistas.
- **Impacto en Producción:** Evita que las urgencias de parches semanales devoren la preproducción de las expansiones y protege las ventanas de Feature Freeze y Loc Lock.
- **Alineación Inter-Biblias:** PE-MI-1.0 · PE-GDB-1.0 · PE-NB-1.0 · Live Ops v1.2.5
- **Capítulos Relacionados:** PR-20, PR-30, PR-31, PR-32, PR-35, PR-48

### ADR-PRD-002 — Política de Cero Crunch Estructural y Planificación Máxima al 75% de Capacidad (OBLIGATORIA)
- **Contexto:** El mantenimiento de un mundo vivo de 5 años en PC, Tablet y Móvil destruye la retención de talento y la calidad de código/audio si se recurre a horas extras recurrentes.
- **Decisión:** Toda proyección de Capacity Planning calcula el máximo productivo al 75% de la jornada estándar (25% reservado para revisiones, deuda técnica, formación e imprevistos). Las desviaciones >15% se resuelven ajustando alcance secundario o ventanas con 6 semanas de margen.
- **Impacto en Producción:** Estabiliza la velocidad real entre sprints y elimina regresiones introducidas por fatiga antes de Release Candidate.
- **Alineación Inter-Biblias:** PE-PR-1.0 · PE-TB-1.0 · PE-AU-1.0
- **Capítulos Relacionados:** PR-02, PR-17, PR-21, PR-35, PR-43

### ADR-PRD-003 — Puertas Estrictas de Congelación Escalonada (Feature → Content/Loc → Code Freeze) (OBLIGATORIA)
- **Contexto:** Los cambios tardíos de diseño o texto invalidan el doblaje, la localización multilingüe, el balanceo económico y las pasadas de regresión de QA.
- **Decisión:** Instaurar tres puertas inamovibles en cada ciclo mayor: Feature Freeze (Alpha), Content Freeze + Loc Lock (Beta) y Code Freeze (Release Candidate). Ninguna excepción entra sin Change Request aprobado por Comité.
- **Impacto en Producción:** Garantiza entregas limpias en tiendas Apple/Google/Steam y protege a Narrativa, Audio y QA frente a retrabajos destructivos.
- **Alineación Inter-Biblias:** PE-MI-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-TB-1.0
- **Capítulos Relacionados:** PR-10, PR-14, PR-16, PR-24, PR-25, PR-27, PR-46

### ADR-PRD-004 — Paridad Multiplataforma Bloqueante (PC, Tablet y Móvil) en Cada Gate (OBLIGATORIA)
- **Contexto:** Posponer la optimización táctil y móvil para el final genera arquitecturas imposibles de reducir en memoria o frame-time sin rehacer escenas enteras.
- **Decisión:** Ningún hito desde Vertical Slice hasta parches Live Ops supera su Gate si no pasa simultáneamente las pruebas automatizadas y manuales en PC, Tablet y Móvil gama media definidos en TB-30.
- **Impacto en Producción:** Detecta excesos de draw calls, VRAM, Addressables o legibilidad táctil UI dentro del mismo sprint en que se originan.
- **Alineación Inter-Biblias:** PE-TB-1.0 · PE-AB-1.0 · PE-GDB-1.0 · PE-AU-1.0
- **Capítulos Relacionados:** PR-23, PR-27, PR-38, PR-42, PR-43, PR-44

### ADR-PRD-005 — Distribución de Inversión 70/20/10 Libre de Cifras Monetarias en Documentación Maestra (APROBADA)
- **Contexto:** La Production Bible gobierna capacidades a 5 años sin depender de fluctuaciones salariales o acuerdos comerciales confidenciales.
- **Decisión:** Asignar el esfuerzo y la inversión operativa por cubos proporcionales: 70% Producción Principal y Estabilidad Core, 20% Pipeline/Herramientas/Automatización y 10% Reserva Estratégica e Innovación, auditado mensualmente sin exponer cifras monetarias en las Biblias.
- **Impacto en Producción:** Permite a cualquier Lead justificar refuerzos en CI/CD o QA sin comprometer la confidencialidad financiera del estudio.
- **Alineación Inter-Biblias:** PE-MI-1.0 · Live Ops v1.2.5
- **Capítulos Relacionados:** PR-35, PR-36, PR-40, PR-41

### ADR-PRD-006 — Ventana Obligatoria de PTR / Staging ≥ 2 Semanas Antes de Parches Mayores (OBLIGATORIA)
- **Contexto:** Las actualizaciones de economía P2P, Mercado Global, clima Beaufort o nuevas regiones acarrean riesgo sistémico en producción.
- **Decisión:** Todo parche de temporada, expansión o cambio económico debe publicarse en entorno PTR/Staging con telemetría completa al menos 14 días naturales antes del despliegue mundial, validando telemetría de exploits, latencia y paridad anti-P2W.
- **Impacto en Producción:** Reduce a cero los rollbacks traumáticos de lanzamiento y da margen real de ajuste previo a la certificación móvil.
- **Alineación Inter-Biblias:** PE-TB-1.0 · Live Ops v1.2.5 · PE-GDB-1.0
- **Capítulos Relacionados:** PR-26, PR-30, PR-31, PR-32, PR-42, PR-43

### ADR-PRD-007 — Bloqueo de Guion por Oleadas y Etiquetado Estricto [TEMP_VO] en Audio/Narrativa (OBLIGATORIA)
- **Contexto:** Esperar al último día para grabar voces o localizar 50 misiones y emisiones de radio 144.8 MHz bloquea el cierre de Beta.
- **Decisión:** Ejecutar Loc Lock y grabación por oleadas cerradas tras sign-off de misión en Whitebox. Todo audio provisional lleva prefijo obligatorio [TEMP_VO] y el pipeline de Release bloquea cualquier build RC con líneas temporales sin reemplazar.
- **Impacto en Producción:** Asegura sincronía entre Narrativa, Dirección de Voz, Composición y QA lingüístico en todos los idiomas soportados.
- **Alineación Inter-Biblias:** PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0
- **Capítulos Relacionados:** PR-25, PR-38, PR-39, PR-46

### ADR-PRD-008 — Piloto Remunerado y Validador Automático de Biblias para Proveedores Externos (APROBADA)
- **Contexto:** La producción de cosméticos anti-P2W, props mediterráneos y variantes sonoras escalará con estudios socios externos durante 5 años.
- **Decisión:** Todo estudio colaborador supera un paquete piloto pagado evaluado bajo las reglas de AB/AU/SIM y entrega mediante paquete validado por scripts CI/CD que verifican escala métrica, paleta 60-30-10, LUFS y ausencia de metadatos propietarios.
- **Impacto en Producción:** Elimina cuellos de retrabajo en Tech Art y Audio Lead al integrar decenas de activos externos por temporada.
- **Alineación Inter-Biblias:** PE-AB-1.0 · PE-AU-1.0 · PE-SIM-1.0 · PE-TB-1.0
- **Capítulos Relacionados:** PR-37, PR-39, PR-42, PR-45, PR-46

## Convenciones Oficiales de Nomenclatura
| Prefijo | Dominio | Patrón | Ejemplo | Propietario |
|---|---|---|---|---|
| `MS_` | Hitos Oficiales del Roadmap | `MS_<FASE>_<BLOQUE>_<ORDEN>` | `MS_VS_VIGIA_01 / MS_ALPHA_CORE_03` | Senior Producer |
| `GATE_` | Puertas de Aprobación Multiplataforma | `GATE_<NN>_<NOMBRE>` | `GATE_02_VS / GATE_06_RC` | Executive Producer & QA Lead |
| `TSK_` | Órdenes de Trabajo en Tracker | `TSK_<AREA>_<SISTEMA>_<ID>` | `TSK_ENG_SAVE_412 / TSK_ART_BARCO_089` | Production Manager |
| `CHG_` | Solicitudes Formales de Cambio (Change Request) | `CHG_<YEAR>_<NNNN>` | `CHG_2026_0014` | Comité de Revisión de Biblias |
| `RISK_` | Registro Vivo de Riesgos y Mitigación | `RISK_<DOMINIO>_<NNNN>` | `RISK_NET_0007 / RISK_MOB_0019` | Development Director |
| `OUT_` | Paquetes de Producción Externa | `OUT_<VENDOR>_<TIPO>_<LOTE>` | `OUT_MEDART_PROPS_B04` | Outsourcing Producer |
| `REL_` | Artefactos Inmutables de Distribución | `REL_<VER>_<PLATAFORMA>_<BUILD>` | `REL_1.0.0_IOS_B4820` | Release Manager |
| `PTR_` | Ciclos de Prueba Pública / Staging Live Ops | `PTR_<TEMP_O_EXP>_<RONDA>` | `PTR_S02_R1 / PTR_GIBRALTAR_R2` | Live Ops Producer |
| `ADR-PRD-` | Decisiones Ejecutivas de Producción | `ADR-PRD-<NNN>` | `ADR-PRD-001 a ADR-PRD-008` | Executive Producer & Technical Producer |

## Glosario Oficial de Producción
- **Vertical Slice (VS)** *(Hitos y Releases)*: Porción jugable de 25 minutos en el Sector Vigía Sur con calidad final de arte, audio, 144.8 MHz, combate, crafteo y paridad móvil/PC destinada a validar la viabilidad AAA antes de escalar el contenido completo. [PR-23, PR-24]
- **Feature Freeze** *(Hitos y Releases)*: Cierre definitivo de nuevas mecánicas de gameplay o sistemas de motor en Alpha; a partir de ese instante solo se integran contenidos, optimizaciones y correcciones. [PR-14, PR-24]
- **Content Freeze & Loc Lock** *(Hitos y Releases)*: Momento de Beta en que quedan bloqueados textos, misiones, guiones de voz, activos visuales y tablas económicas para completar doblaje, traducción y regresión. [PR-25, PR-38, PR-46]
- **Code Freeze** *(Hitos y Releases)*: Bloqueo estricto de rama Release Candidate donde cada commit exige ticket Severidad A/B verificado y aprobación dual de Technical Producer y QA Lead. [PR-26, PR-27, PR-42]
- **Modelo Dual-Track (Pista A / Pista B)** *(Live Ops y Riesgos)*: Separación organizativa de capacidad post-lanzamiento: Pista A opera temporadas, 8 eventos anuales y tienda ética; Pista B construye las 4 expansiones anuales y evoluciones de plataforma. [PR-30, PR-31, PR-32, PR-48]
- **Oleadas de Contenido (Wave Drops)** *(Pipeline y CI/CD)*: Entrega escalonada de sectores, misiones y lotes sonoros en paquetes verificados cada 2 sprints para evitar cuellos de botella en Beta y localización. [PR-38, PR-46]
- **Whitebox Sign-Off** *(Pipeline y CI/CD)*: Aprobación formal de un espacio jugable en geometría simple (sin arte final) comprobando lecturas, coberturas, rutas de IA, cobertura acústica y métricas móviles. [PR-38, PR-44, PR-45]
- **Public Test Realm (PTR)** *(Live Ops y Riesgos)*: Entorno abierto o semiabierto activo al menos 2 semanas antes de expansiones o temporadas para detectar exploits económicos, desincronizaciones de red y regresiones de hardware. [PR-26, PR-28, PR-30, PR-32]
- **Presupuesto Bug Zero** *(Organización y Gobierno)*: Regla operativa que detiene nuevas funcionalidades cuando un equipo supera su umbral máximo de defectos Severidad A o B pendientes, priorizando el saneamiento. [PR-18, PR-43]
- **Red Main Bloqueante** *(Pipeline y CI/CD)*: Estado de alarma automática cuando un commit rompe compilación, tests de DataManager/SaveSystem o validadores de Addressables; congela integraciones hasta su reparación. [PR-41, PR-42]
- **Dark Launch** *(Live Ops y Riesgos)*: Inclusión segura de datos de eventos o cosméticos inactivos en una build certificada para activarlos de forma remota sincronizada por servidor sin descarga extra de cliente. [PR-30, PR-33, PR-34]
- **Kill Switch de Producción** *(Live Ops y Riesgos)*: Interruptor remoto controlado por Live Ops y Backend que desactiva en segundos un objeto de tienda, intercambio P2P, misión o evento afectado por exploit sin bajar servidores. [PR-18, PR-29, PR-30]
- **Accountable (A) en Matriz RACI** *(Organización y Gobierno)*: Único rol responsable último de firmar la salida de un proceso o Gate; nunca puede haber cero ni dos personas con etiqueta A simultánea en una misma fila. [PR-05, PR-06, PR-10, PR-12]
- **Definition of Done (DoD)** *(Pipeline y CI/CD)*: Lista verificable de condiciones técnicas, artísticas, sonoras, localizables y de QA móvil/PC que toda tarea debe cumplir antes de marcarse completada en el tracker. [PR-10, PR-38, PR-43]
