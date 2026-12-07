# PROJECT ESTRECHO — QA & LIVE OPERATIONS BIBLE 1.0

**Código:** `PE-QA-1.0` · **Versión:** `1.0` · **Estado:** APROBADO · INTEGRADO EN MASTER INDEX 1.0 (PE-MI-1.0)
**Precedencia:** Precedencia Oficial #7 (Poder de Veto sobre Certificación, Builds, PTR y Parches Live) · **Fecha:** 2026-12-07

> Aseguramiento de Calidad, Ingeniería de Pruebas, Certificación Multiplataforma, Despliegues Progresivos, Seguridad, Telemetría, Resiliencia y Operación Continua

**Límite de No Redundancia:** PE-QA-1.0 no reescribe reglas de diseño (GDB), arquitectura interna de Unity/C# (TB), paletas PBR (AB), lore/misiones (NB), mezcla sonora (AU/SIM) ni calendarios/RACI ejecutivos del estudio (PR); legisla cómo se VERIFICA cada requisito, cómo se BLOQUEAN defectos, cómo se CERTIFICA cada plataforma y cómo se OPERA, MONITORIZA, DESPLIEGA y RECUPERA el servicio vivo 24/7.

## Filosofía de QA y Live Operations (9 Principios Inviolables)
1. La calidad es responsabilidad de todo el estudio.
2. Todo error debe ser reproducible, documentado y trazable.
3. Automatizar siempre que sea posible.
4. La experiencia del jugador es la prioridad.
5. Prevenir es mejor que corregir.
6. Cada despliegue debe ser reversible.
7. Los datos deben guiar las decisiones.
8. La operación del juego continúa muchos años después del lanzamiento.
9. La seguridad y la estabilidad son requisitos permanentes.

## Reglas de Gobernanza del Comité
- PODER DE VETO DE CERTIFICACIÓN: QA & Release Management tienen autoridad vinculante para detener cualquier Gate (GATE-01 a GATE-09) o despliegue Live que presente Sev-0 activos, pérdidas de guardado, exploits anti-P2W o regresión crítica móvil/PC.
- CERO DESPLIEGUES IRREVERSIBLES: Todo cambio de servidor, tabla económica, evento mundial o cliente debe contar con plan de rollback verificado y Kill Switch remoto operativo antes de salir a producción.
- VALIDACIÓN CRUZADA SIN CONTRADICCIÓN: Ningún hotfix o ajuste de Live Ops puede alterar mecánicas, economía, lore o audio en contra de las Biblias 1–6 sin dictamen formal del Comité de Revisión de Biblias.

## Matriz RACI Operativa de QA y Live Operations
| Proceso / Puerta | QA | QE | Release | LiveOps | Backend | DevOps | Support/Comm | Prod/Eng |
|---|---|---|---|---|---|---|---|---|
| Aprobación de Sign-Off QA para Hitos (VS → GM) | A | R | R | C | C | C | I | R |
| Suites Automatizadas, Soak Tests y Gates de CI/CD | C | A | C | I | R | R | I | R |
| Certificación Apple App Store, Google Play y Steam | R | C | A | C | C | R | I | C |
| Despliegue Progresivo (PTR / Canary Rings) y Rollback | R | C | A | R | R | R | I | C |
| Activación de 8 Eventos Mundiales y Rotación de Temporadas | R | C | C | A | R | C | R | I |
| Contención de Incidentes Críticos Sev-0 / Kill Switch | C | C | R | R | A | R | R | R |
| Compensación a Jugadores, Tickets y Restauración de Guardado | C | I | I | R | R | I | A | I |
| Auditorías Trimestrales de Calidad y Simulacros DRP | A | R | C | R | R | R | C | C |

## Matriz de Severidad y SLA (Sev-0 a Sev-3)
| Severidad | Triage SLA | Resolución SLA | Política de Release | Criterios |
|---|---|---|---|---|
| **Sev-0 · Blocker** | ≤ 15 minutos (24/7 en Live) | ≤ 4 horas (Hotfix / Kill Switch) | BLOQUEO TOTAL DE BUILD Y CERTIFICADO | Crash de arranque o frecuencia > 0.5%, corrupción o pérdida de SaveData/inventario, exploit duplicador de CR/FL o ventaja P2W, caída de autenticación, vulnerabilidad de seguridad o bloqueo duro de misión principal. |
| **Sev-1 · Crítica** | ≤ 2 horas laborables | ≤ 24–48 horas | BLOQUEA RC / GOLD MASTER Y PARCHE MAYOR | Fallo funcional grave sin workaround razonable, caída de FPS > 25% bajo Temporal de Levante en móvil gama media, desincronización de embarcación en co-op o fallo de subtítulos obligatorios de accesibilidad. |
| **Sev-2 · Mayor** | ≤ 1 día laborable | Dentro del Sprint / Máx. 2 semanas | PERMITIDA SOLO CON WAIVER FORMAL EXCEPCIONAL EN BETA; 0 EN GM PARA CORE | Error funcional con workaround aceptable, anomalía visual clara de LOD/Z-fighting en clima extremo, desajuste menor de traducción/texto cortado en tablet o colisión no crítica. |
| **Sev-3 · Menor** | ≤ 3 días laborables | Backlog priorizado de pulido / Parche ordinario | NO BLOQUEANTE · PERMITIDA EN RELEASE CON SEGUIMIENTO DE PULIDO | Imperfección cosmética mínima, micro-inconsistencia de animación periférica o errata menor que no afecta comprensión ni experiencia de juego. |

## Perfiles de Compatibilidad Multiplataforma
| Plataforma | Perfil Hardware | FPS / Frame-Time | Límite Memoria | Certificación de Tienda |
|---|---|---|---|---|
| **PC (Windows / Steam)** | Mínimo GTX 1060 / 16 GB RAM · Recomendado RTX 3060 / 16–32 GB | ≥ 60 FPS objetivo (16.6 ms; p99 ≤ 20 ms) sin stuttering en streaming | ≤ 6.5 GB RAM proceso · ≤ 5.2 GB VRAM en Ultra/Alto | Steamworks SDK, Cloud Saves sincronizados, Input Teclado/Ratón + Mando sin fallos de foco |
| **Tablets (iPadOS / Android Tablet)** | iPad Air M1+ / Galaxy Tab S8+ · Relación 4:3, 16:10 y multitarea | 60 FPS en gama alta / 45–30 FPS bloqueado estable sin caídas > 4 FPS | ≤ 2.4 GB pico residente (margen seguro frente a Jetsam/LMK) | Escalado dinámico UI HUD táctil + mando externo, sin solapamiento con Notch/Home Bar |
| **Teléfonos Móviles (iOS / Android)** | iPhone 12+ / Snapdragon 778G+ / 4–6 GB RAM física · Uso en movimiento | 30 FPS estables sostenidos (33.3 ms) en tormenta Beaufort y puerto lleno | ≤ 1.45 GB huella estricta · Audio limitado a 8 canales simultáneos protegidos | Apple App Store Guidelines + Google Play Target API / Play Asset Delivery / Permisos micrófono claros |

## Anillos de Despliegue Progresivo (Ring 0 → Ring 3)
| Anillo | Audiencia | Tráfico | Ventana Bake | Umbral Automático de Aborto |
|---|---|---|---|---|
| `RING-0 · CANARY INTERNO` | Estudio completo + cuentas QA automatizadas en producción real | 100% tráfico interno (< 0.1% global) | 24 horas mínimas | Cualquier Sev-0, error de migración de SaveData o latencia +20% |
| `RING-1 · PTR / CANARY 5%` | Servidores PTR y cohorte aleatoria opt-in multiplataforma (PC/Tablet/Móvil) | 5% tráfico elegible (expansiones pasan 14 días previos en PTR) | 48 horas (parches) / 14 días (expansiones y economía) | Crash-Free < 99.4%, error transacciones > 0.05% o fuga memoria > 5% |
| `RING-2 · DESPLIEGUE REGIONAL 25%` | Regiones iniciales de baja congestión escalando progresivamente | 25% tráfico global activo | 24 horas | Caída Crash-Free > 0.2% sobre línea base o p99 API > 300 ms |
| `RING-3 · GLOBAL 100%` | Toda la base de jugadores PC, Tablets y Móviles en sincronía mundial | 100% producción mundial | Vigilancia intensiva 72 horas post-apertura | Activación instantánea de Kill Switch / Rollback ante Sev-0 |

## Playbooks de Respuesta a Incidentes Críticos
- **PB-SEV0-ECON (SEV-0) — Exploit económico, duplicación de CR/FL o ventaja P2W inadvertida en tienda**: Disparador: Alerta de Ledger Conservation Check (> 0.1% desvío emisión/destrucción) o reporte validado. MTTD: ≤ 5 minutos · MTTR: ≤ 15 minutos contención · ≤ 4 h resolución definitiva. Contención: Activar Kill Switch en Mercado Global / P2P / artículo afectado; congelar cuentas involucradas para auditoría forense.
- **PB-SEV0-AUTH (SEV-0) — Caída global de autenticación, Cross-Save o pérdida de acceso a servidores**: Disparador: Error rate Login/Save > 2% durante 3 min o caída sintética de probes multi-región. MTTD: ≤ 2 minutos · MTTR: ≤ 30 minutos. Contención: Activar modo de degradación segura (cola ordenada + modo local protegido si aplica) y conmutar tráfico a región/réplica sana.
- **PB-SEV1-CRASH (SEV-1) — Pico de crashes tras parche o evento mundial en dispositivo móvil/PC específico**: Disparador: Crash-Free Rate desciende por debajo de 99.2% en cualquier plataforma o cohorte Canary. MTTD: ≤ 10 minutos · MTTR: ≤ 45 minutos pausa/rollback · ≤ 6 h hotfix. Contención: Pausar despliegue progresivo en tiendas (App Store/Google Play), revertir Feature Flag causante o activar perfil seguro remoto.
- **PB-SEV1-VOICE (SEV-1) — Fallo de privacidad, fuga de canal silenciado o caída masiva de nodos SFU de voz**: Disparador: Error de ACL reportado en SFU o pérdida > 5% de sesiones VoIP activas. MTTD: ≤ 3 minutos · MTTR: ≤ 20 minutos. Contención: Aislar/drenar nodo SFU afectado o desactivar temporalmente chat de proximidad manteniendo texto rápido y 144.8 MHz.
- **PB-SEV2-EVENT (SEV-2) — Desfase climático, bloqueo de paso de Pase del Estrecho o fallo de evento mundial**: Disparador: Desviación en telemetría de progresión de evento o acumulación súbita de tickets > 3× base. MTTD: ≤ 15 minutos · MTTR: ≤ 2 horas. Contención: Ajustar Remote Config de evento, desbloquear hito afectado por script idempotente en servidor y ampliar ventana del evento.

---

## Parte I — Visión, Organización, Estrategia y Ciclo de Bugs (Capítulos 1–11)

### QA-01 · Visión de QA y Live Operations
**Responsable:** Executive QA Director & Live Operations Director

**Objetivos:**
- Garantizar que PROJECT ESTRECHO mantenga calidad AAA estable desde el prototipo hasta su quinto año de operación continua sin comprometer la integridad del mundo ni la confianza del jugador.
- Unificar el aseguramiento preventivo en desarrollo con la operación resiliente en producción bajo un único continuo de ingeniería de fiabilidad.

**Responsabilidades:**
- Executive QA Director establece la estrategia maestra de verificación transversal en PC, Tablet y Móvil.
- Live Operations Director gobierna la salud operativa del servicio en vivo, ciclos estacionales y continuidad de experiencia post-lanzamiento.

**Procesos:**
- Integración temprana ("Shift-Left") de QA desde la definición de requisitos hasta la telemetría en producción.
- Retroalimentación cerrada: cada incidente reportado por soporte o comunidad genera una prueba automatizada de regresión permanente.

**Estándares Obligatorios:**
- Cero lanzamientos o parches Live sin validación previa documentada en matriz multiplataforma.
- La estabilidad técnica, la paridad anti-P2W y la reversibilidad prevalecen sobre fechas comerciales tácticas.

**Métricas:**
- Disponibilidad global del servicio ≥ 99.90% anual.
- Crash-Free Sessions ≥ 99.7% en PC y ≥ 99.5% en Móvil/Tablet.

**Riesgos:** Tratar QA y Live Operations como silos separados donde QA solo detecta fallos al final y Live Ops apaga fuegos reactivamente.

**Estrategia de Mitigación:** Embebido de Quality Engineers en squads de desarrollo y rotación controlada entre QA de certificación y Live Ops QA.

**Criterios de Aprobación:**
- Aprobación formal por el Comité de Revisión de Biblias y alineación verificada con PE-PR-1.0 y PE-MI-1.0.

**Ejemplos Prácticos:**
- Al diseñarse una nueva ruta de contrabando marítimo para Año 1 (Gibraltar), QA participa en la revisión de whitebox antes de modelar costa definitiva.

**Integración con Biblias Aprobadas:** MASTER INDEX 1.0 (Precedencia #7) · Production Bible 1.0 (PR-01, PR-43) · Game Design Bible 1.0.

**Referencias Cruzadas:** QA-02, QA-04, QA-05, QA-46, QA-48

```text
[Shift-Left Preprod] ──▶ [CI Quality Gates] ──▶ [Certificación Multiplataforma] ──▶ [Canary / PTR] ──▶ [Live Ops 24/7 + Telemetría]
         ▲                                                                                                        │
         └────────────────────────── Regresión Automatizada desde Incidentes Reales ──────────────────────────────┘
```

### QA-02 · Filosofía de calidad
**Responsable:** Executive QA Director & Head of Player Experience

**Objetivos:**
- Arraigar en todo el estudio las 9 leyes de calidad y operación en vivo como norma cultural y criterio técnico diario.
- Transformar el rol de QA de mero detector de errores en guardián activo de la prevención y la experiencia del jugador.

**Responsabilidades:**
- Todos los Leads departamentales aplican la regla de calidad compartida antes de abrir cualquier Pull Request hacia la rama principal.
- Head of Player Experience audita que ninguna métrica interna desplace la percepción real del jugador en supervivencia, combate o economía.

**Procesos:**
- Revisión obligatoria de Definition of Done verificando testabilidad, logs de diagnóstico y reproducibilidad antes de declarar una tarea completada.
- Post-mortems sin culpabilización ("Blameless") centrados exclusivamente en fallos de proceso, barreras automáticas o huecos de detección.

**Estándares Obligatorios:**
- Todo bug registrado exige pasos exactos de reproducción, build hash, plataforma, evidencia visual/log y semilla/estado.
- Prohibido ocultar deuda de calidad mediante etiquetas cosméticas o posposición indefinida de fallos Sev-0/Sev-1.

**Métricas:**
- Tasa de Defect Escapados a Producción < 2% en severidades Sev-0/Sev-1.
- Porcentaje de incidencias reproducibles al primer intento ≥ 92%.

**Riesgos:** Erosión cultural bajo presión de hitos donde programación o contenido presionan para aceptar builds "suficientemente buenas".

**Estrategia de Mitigación:** Derecho de veto explícito recogido en Comité de Biblias y política Cero Crunch Estructural sincronizada con PR-02.

**Criterios de Aprobación:**
- Evidencia auditable en tracker de cero merges de alto riesgo sin revisión de calidad ni cobertura de regresión.

**Ejemplos Prácticos:**
- Un programador que modifica InventoryManager añade junto al cambio sus pruebas unitarias y de atomicidad antes de solicitar revisión a QE.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-02 Reglas anti-crunch) · Technical Bible 1.0 (TB-43 QA Técnico).

**Referencias Cruzadas:** QA-01, QA-03, QA-07, QA-47

### QA-03 · Objetivos estratégicos
**Responsable:** Executive QA Director & Quality Engineering Director

**Objetivos:**
- Traducir la filosofía de calidad en metas operativas medibles por trimestre para desarrollo previo a lanzamiento y operación de 5 años.
- Reducir sistemáticamente el coste de verificación manual mediante automatización inteligente de humo, contratos y regresión.

**Responsabilidades:**
- Quality Engineering Director fija metas anuales de cobertura automatizada, tiempo de ejecución de suites CI y detección temprana.
- Executive QA Director presenta trimestralmente a Dirección el cuadro de mando consolidado de estabilidad, escape de bugs y satisfacción.

**Procesos:**
- Establecimiento de OKRs trimestrales de calidad alineados con los hitos del Roadmap (VS, Alpha, Beta, PTR, RC, GM, Expansiones 1–4).
- Revisión mensual de tendencia de densidad de defectos por módulo del núcleo (los 20 sistemas) y por plataforma.

**Estándares Obligatorios:**
- Tiempo máximo de feedback de suite Smoke en CI ≤ 15 minutos por commit.
- Cero pérdida de progresión o inventario tolerada como objetivo absoluto (0.00% pérdida irreversible tolerada).

**Métricas:**
- MTTD (Tiempo Medio de Detección) de incidentes en vivo ≤ 5 minutos.
- MTTR (Tiempo Medio de Recuperación) ante fallo crítico ≤ 45 minutos mediante rollback o Kill Switch.

**Riesgos:** Fijar objetivos meramente numéricos (como "cerrar 200 bugs") que incentiven cierres prematuros o fragmentación artificial de tickets.

**Estrategia de Mitigación:** Balancear métricas de velocidad con métricas de calidad de cierre (Tasa de Reapertura < 5% y Crash-Free Rate).

**Criterios de Aprobación:**
- Cuadro de objetivos estratégicos publicado en cada inicio de trimestre y revisado en Gate correspondiente.

**Ejemplos Prácticos:**
- Meta de transición Beta → RC: reducir tiempo de prueba manual de regresión de economía P2P de 16 horas/tester a 20 minutos automáticos.

**Integración con Biblias Aprobadas:** Game Design Bible 1.0 (GDB-43 KPIs) · Production Bible 1.0 (PR-20 a PR-29).

**Referencias Cruzadas:** QA-01, QA-29, QA-37, QA-46

### QA-04 · Organización del departamento de QA
**Responsable:** Executive QA Director

**Objetivos:**
- Estructurar el departamento de QA en células especializadas capaces de dar servicio simultáneo al desarrollo core, las plataformas móviles/PC y los lanzamientos continuos.
- Evitar cuellos de botella mediante combinación equilibrada de QA Embebido en squads y equipos horizontales de Especialidad.

**Responsabilidades:**
- QA Embedded Leads operan diariamente dentro de Gameplay, Mundo/Streaming, Narrativa/Audio y Economía/UI.
- Core Compliance & Hardware Lab Lead gobierna la granja de dispositivos físicos PC, iPad/Android Tablets y Smartphones gama baja/media/alta.

**Procesos:**
- Modelo híbrido: 60% capacidad embebida en squads de desarrollo + 40% células horizontales (Certificación, Automatización QE, Seguridad/Anti-Cheat, Rendimiento/Soak, Localización/Accesibilidad).
- Sincronización diaria de 15 minutos entre QA Leads para escalar bloqueantes transversales.

**Estándares Obligatorios:**
- Independencia jerárquica: QA reporta a Executive QA Director para proteger la objetividad de los dictámenes Go/No-Go.
- Todo miembro de QA dispone de acceso a herramientas de telemetría, logs de SaveManager y consolas de debug en Staging.

**Métricas:**
- Ratio saludable de cobertura entre equipos de desarrollo y analistas QA ajustado en hitos críticos.
- Utilización ≥ 85% de la granja física de dispositivos en regresiones pre-release.

**Riesgos:** Centralización excesiva que desconecta a QA del contexto del código, o dispersión total que impide mantener estándares comunes de certificación.

**Estrategia de Mitigación:** Rotación semestral planificada entre squads embebidos y célula de certificación sin pérdida de conocimiento institucional.

**Criterios de Aprobación:**
- Organigrama vigente sin vacantes críticas en células de Certificación, Seguridad y Automatización antes de Alpha.

**Ejemplos Prácticos:**
- Mientras la célula embebida de Mundo valida un nuevo enclave costero en Pinar, el Lab Horizontal ejecuta batería térmica nocturna en 18 teléfonos reales.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-04, PR-05, PR-08 Estructura de departamentos).

**Referencias Cruzadas:** QA-05, QA-06, QA-23, QA-25, QA-46

```text
EXECUTIVE QA DIRECTOR
                               │
       ┌───────────────────────┼───────────────────────┐
       ▼                       ▼                       ▼
[QA Embebido (60%)]   [Quality Engineering]   [Lab & Especialidades (40%)]
 · Gameplay & Combate  · Suites CI/CD          · Certificación Tiendas
 · Mundo & Streaming   · Bots & Stress         · Granja PC/Tablet/Móvil
 · Narrativa & Audio   · Herramientas QA       · Seguridad / Anti-Cheat
 · Economía & LiveOps                          · LQA & Accesibilidad
```

### QA-05 · Organización de Live Operations
**Responsable:** Live Operations Director & Online Services Director

**Objetivos:**
- Operar el ecosistema vivo de PROJECT ESTRECHO las 24 horas del día en todo el mundo garantizando transiciones limpias de eventos, temporadas, economía y soporte.
- Integrar Live Operations, DevOps, Backend, Community Management y Customer Support en un mando unificado de operaciones.

**Responsabilidades:**
- Live Operations Director aprueba el calendario operativo mensual, configuraciones remotas y acciones correctivas de economía.
- Online Services Director y DevOps Director aseguran la capacidad elástica de servidores autoritativos, bases de datos y nodos SFU de voz.

**Procesos:**
- Estructura de turnos rotativos Follow-the-Sun con guardia activa de Ingeniería Backend, SRE/DevOps, Live Ops Producer y Moderación.
- Revisión semanal "Live Readiness Review" cada martes evaluando parches de la semana, rotación de tienda anti-P2W y salud de eventos.

**Estándares Obligatorios:**
- Cualquier cambio en configuración remota (Remote Config) requiere revisión dual ("Four-Eyes Principle") y prueba previa en Staging.
- Ningún evento mundial o rotación estacional se activa sin verificación previa de relojes UTC y zonas horarias.

**Métricas:**
- Precisión de activación de eventos programados: 100% dentro de ±30 segundos de ventana UTC.
- Tasa de éxito de transacciones de Mercado Global y P2P ≥ 99.98%.

**Riesgos:** Descoordinación entre cambios en el backend, publicación de notas de parche en comunidad y preparación de respuestas en soporte al jugador.

**Estrategia de Mitigación:** Tablero único de mando Live Ops con checklist unificado de publicación firmado por DevOps, Release, Support y Community.

**Criterios de Aprobación:**
- Cobertura 24/7 probada en PTR antes de GATE-08 Lanzamiento Mundial.

**Ejemplos Prácticos:**
- Al iniciarse el Temporal de Levante global, el Centro de Operaciones Live monitoriza simultáneamente carga de física meteorológica, colas de login y picos de tickets.

**Integración con Biblias Aprobadas:** Live Operations Master Plan v1.2.5 · Production Bible 1.0 (PR-30 a PR-33).

**Referencias Cruzadas:** QA-04, QA-06, QA-38, QA-39, QA-40, QA-41

### QA-06 · Roles y responsabilidades
**Responsable:** Executive QA Director & Live Operations Director

**Objetivos:**
- Eliminar toda zona gris de autoridad entre QA, Quality Engineering, Release Management, DevOps, Backend, Soporte y Comunidad.
- Aplicar la regla de Accountable único recogida en la Matriz RACI de PE-QA-1.0.

**Responsabilidades:**
- Executive QA Director: autoridad última de Sign-Off de calidad de producto.
- Quality Engineering Director: arquitectura de automatización, marcos de pruebas y estabilidad del pipeline de validación.
- Release Manager: gobierno de ramas de entrega, notas de versión, certificación en tiendas y anillos de despliegue.
- Live Operations Director & Online Services Director: operación continua, temporadas, eventos y salud de servicios online.
- DevOps Director & Backend Lead: infraestructura cloud, observabilidad, copias de seguridad, seguridad perimetral y DRP.
- Head of Player Experience: voz del jugador, soporte técnico, restauración ética de cuentas y comunicación transparente.

**Procesos:**
- Mantenimiento trimestral de la Matriz RACI operativa frente a nuevas herramientas o expansión de plataformas.
- Asignación explícita de Comandante de Incidentes (IC) rotativo en guardias de producción.

**Estándares Obligatorios:**
- En incidentes críticos Sev-0, el Comandante de Incidentes asume autoridad operativa inmediata por encima de jerarquías habituales hasta restaurar el servicio.

**Métricas:**
- 0% de incidentes con escalado ambiguo > 10 minutos por duda de propietario.

**Riesgos:** Solapamiento entre Release Manager y DevOps durante despliegues de emergencia o difusión de responsabilidad entre QA manual y QE.

**Estrategia de Mitigación:** Contratos claros en RACI: QE posee el código de prueba y CI; QA posee la exploración, validación de experiencia y Sign-Off; Release posee el botón de publicación.

**Criterios de Aprobación:**
- Firma de RACI por todos los directores de área implicados.

**Ejemplos Prácticos:**
- Ante un fallo en Mercado Global, Backend Lead ejecuta mitigación en servidor, QA verifica en Staging la corrección, Release valida el parche y Player Experience informa a los afectados.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-06 y STUDIO_RACI_MATRIX) · MASTER INDEX 1.0.

**Referencias Cruzadas:** QA-04, QA-05, QA-32, QA-40

### QA-07 · Estrategia general de pruebas
**Responsable:** Executive QA Director & Quality Engineering Director

**Objetivos:**
- Definir una pirámide de pruebas multi-capa adaptada a un mundo abierto de supervivencia con persistencia atómica, economía viva y paridad PC/Tablet/Móvil.
- Optimizar esfuerzo combinando automatización determinista con exploración humana de jugabilidad, atmósfera y explotación emergente.

**Responsabilidades:**
- Programación + QE construyen la base de pruebas unitarias e integración sobre los 20 gestores desacoplados.
- QA Analistas ejecutan pruebas exploratorias, de sesión, de secuencia narrativa y verificación multiplataforma real.

**Procesos:**
- Pirámide en 5 niveles: (1) Unit Tests de lógica pura & EventBus, (2) Integration Tests de Save/DataManager/Economía, (3) Automated Soak/Performance Bots en escena headless, (4) Regression & Compatibility Suites en dispositivos reales, (5) Exploratory & PTR Live Testing.
- Matrices basadas en riesgo: mayor densidad de pruebas donde converge pérdida de datos, dinero/CR/FL o progresión.

**Estándares Obligatorios:**
- Prohibido depender únicamente de pruebas manuales para validar integridad de guardado, tablas DataManager o balanceo anti-P2W.
- Toda funcionalidad nueva requiere plan de pruebas ("Test Plan") revisado antes de terminar implementación.

**Métricas:**
- Distribución objetivo de verificación: ≥ 70% automatizable en regresiones técnicas + 30% exploratorio/UX humano de alto valor.

**Riesgos:** Pirámide invertida (cono de helado) donde casi toda la detección recae en clics manuales repetitivos que se rompen en cada build.

**Estrategia de Mitigación:** Bloqueo de deuda en automatización: si un bug se escapa por segunda vez, su ticket exige test automatizado adjunto para poder cerrarse.

**Criterios de Aprobación:**
- Cobertura completa de los 20 gestores del núcleo verificada antes de Alpha y mantenida en todo parche.

**Ejemplos Prácticos:**
- La lógica de impuestos del 5% y topes de reputación de FactionEconomyManager se verifica en <2s vía unit tests en cada commit, mientras QA explora rutas creativas de saqueo en puerto.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (TB-43, TB-49 Matriz 20 Sistemas) · Game Design Bible 1.0.

**Referencias Cruzadas:** QA-12, QA-13, QA-14, QA-29, QA-30

```text
/         [5] Exploratory, UX & PTR Human Playtests
               /          [4] Real-Device PC/Tablet/Mobile Compatibility
              /────       [3] Automated Soak, Perf & Netcode Bots
             /──────      [2] Integration (DataManager, Save, Economy, Quests)
            /────────     [1] Unit Tests & EventBus Contract Checks (Fast CI)
```

### QA-08 · Clasificación de incidencias
**Responsable:** QA Operations Lead

**Objetivos:**
- Establecer una taxonomía única, inequívoca y analizable para todos los defectos detectados internamente, en PTR o reportados por jugadores.
- Permitir analítica precisa por sistema, plataforma, causa raíz y origen de fase.

**Responsabilidades:**
- Todo autor de ticket clasifica obligatoriamente tipo, componente del núcleo, plataforma, severidad, prioridad y fase de detección.
- QA Operations Lead audita semanalmente la higiene taxonómica evitando etiquetas genéricas ("Otros", "Varios").

**Procesos:**
- Taxonomía en 6 ejes: Tipo (Crash, Funcional, Red, Persistencia, Rendimiento, Arte/VFX, Audio/Radio, UI/UX, LQA, Seguridad/Exploit), Área de Sistema (20 gestores o Infra Live), Plataforma, Severidad, Prioridad y Causa Raíz post-cierre.
- Diferenciación clara entre Defecto (desviación respecto a Biblia aprobada), Cambio de Diseño (va al Comité) y Mejora.

**Estándares Obligatorios:**
- Formato estricto de título: [AREA][PLATAFORMA] Descripción concisa del fallo y condición observable.
- Prohibido mezclar múltiples fallos independientes en un solo ticket.

**Métricas:**
- Tasa de tickets devueltos por información incompleta o mala clasificación < 4%.

**Riesgos:** Taxonomía caótica que impide descubrir qué sistemas concentran fallos reales antes de Certificación.

**Estrategia de Mitigación:** Campos obligatorios validados por el tracker y plantillas preconfiguradas por plataforma y departamento.

**Criterios de Aprobación:**
- 100% de los bugs activos mapeados a un componente oficial del núcleo o servicio online.

**Ejemplos Prácticos:**
- [SAVE][IOS] Corrupción parcial de ranura al cerrar app durante guardado en muelle de Puerto Bahía -> Área: SaveManager · Tipo: Persistencia · Sev-0.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (20 Gestores) · Production Bible 1.0 (PR-50 Convenciones).

**Referencias Cruzadas:** QA-09, QA-10, QA-11, QA-37

### QA-09 · Ciclo de vida de un bug
**Responsable:** QA Operations Lead & Engineering Leads

**Objetivos:**
- Definir el flujo completo de estados desde el descubrimiento hasta la verificación final en build limpia y archivo.
- Impedir cierres silenciosos ("Closed without fix verification") sin validación cruzada en plataforma afectada.

**Responsabilidades:**
- QA detecta, aísla pasos mínimos de reproducción y asigna a Triage.
- Triage Board confirma severidad y asigna propietario técnico.
- Ingeniería/Arte/Audio implementa solución enlazando commit y notas de verificación.
- QA verifica la reparación exactamente en la build objetivo y todas las plataformas hermanas afectadas antes de cerrar.

**Procesos:**
- Máquina de estados estricta: Nuevo → En Triage → Abierto/Asignado → En Progreso → Resuelto (Requiere Verificación) → Verificado/Cerrado | Reabierto | Diferido (Aprobado).
- Regla de cierre: el desarrollador que corrige nunca puede marcar un bug como "Cerrado"; solo pasa a "Resuelto" para validación independiente de QA.

**Estándares Obligatorios:**
- Cada ticket en estado "Resuelto" debe incluir commit hash, explicación de causa raíz y rango de pruebas ejecutadas.
- Si falla en verificación, pasa inmediatamente a "Reabierto" aumentando su bandera de atención en el siguiente Triage.

**Métricas:**
- Tasa de Reapertura < 5%.
- Tiempo medio en estado "Resuelto sin Verificar" < 48 horas.

**Riesgos:** Tickets zombies acumulados en "Resuelto" que en realidad nunca arreglaron el problema en móvil o tablet.

**Estrategia de Mitigación:** Alertas automáticas de envejecimiento y exigencia de verificación multiplataforma antes de pasar a RC.

**Criterios de Aprobación:**
- Flujo automatizado en herramienta de seguimiento bloqueando transiciones ilegales de estado.

**Ejemplos Prácticos:**
- Un bug de colisión en muelle corregido en PC pasa a "Resuelto"; QA verifica en PC y Android antes de cerrarlo al confirmar que el LOD móvil tampoco genera hueco.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-18 Gestión de incidencias, PR-42 CI/CD).

**Referencias Cruzadas:** QA-08, QA-10, QA-11, QA-31

```text
[Nuevo] ──▶ [Triage] ──▶ [Abierto/Asignado] ──▶ [En Progreso] ──▶ [Resuelto (Commit+Notas)]
               │                                                          │
               ▼                                                          ▼
        [Duplicado /                                              [Verificación QA
         No Bug / Diferido*]                                      Multiplataforma]
                                                                     │         │
                                                                 Pasa│         │Falla
                                                                     ▼         ▼
                                                                [Cerrado]  [Reabierto]
```

### QA-10 · Gestión del backlog de errores
**Responsable:** QA Operations Lead & Senior Producer

**Objetivos:**
- Mantener el backlog de defectos limpio, saneado y libre de acumulación crónica que distorsione el estado real del proyecto.
- Establecer cadencia de Triage diario/semanal y política de Presupuesto Bug Zero.

**Responsabilidades:**
- Triage Committee (QA Lead, Technical Producer, Design/Eng Lead) se reúne diariamente desde Beta y 3 veces por semana antes de Beta.
- Senior Producer aplica los frenos de Presupuesto Bug Zero cuando un equipo excede su umbral de defectos pendientes.

**Procesos:**
- Limpieza trimestral de tickets obsoletos ("Grooming") tras confirmar en build actual si el fallo sigue vigente.
- Política "Fix Before Feature": si un squad supera 3 bugs Sev-1 o 15 Sev-2 abiertos por persona técnica, se pausa trabajo en nuevas funcionalidades hasta sanear.

**Estándares Obligatorios:**
- Prohibido diferir fallos Sev-0 bajo ningún concepto.
- Todo diferimiento de Sev-1 en fases tempranas debe tener fecha de revisión vinculada a la entrada del siguiente Gate.

**Métricas:**
- Deuda neta de bugs (Abiertos - Cerrados) negativa sostenida en transición Alpha → Beta → RC.
- Antigüedad media de bugs Sev-1 abiertos < 5 días.

**Riesgos:** Acumular cientos de bugs antiguos sin verificar ("Quiebra de QA") hasta perder visibilidad del riesgo real de lanzamiento.

**Estrategia de Mitigación:** Auditorías quincenales de backlog y caducidad automática de revisión cada 30 días para bugs Sev-3 sin movimiento.

**Criterios de Aprobación:**
- 0 bugs Sev-0 y ≤ umbral aprobado de Sev-1 para superar GATE-03/04 y 0 Sev-0/Sev-1 para GATE-06 RC.

**Ejemplos Prácticos:**
- Al superar 12 fallos Sev-1 en física de embarcaciones antes de Alpha, se activa semana de estabilización suspendiendo prototipos de nuevas islas.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-15 Alcance, PR-18 Incidencias, PR-43 Calidad).

**Referencias Cruzadas:** QA-08, QA-09, QA-11, QA-47

### QA-11 · Criterios de severidad y prioridad
**Responsable:** QA Operations Lead & Executive QA Director

**Objetivos:**
- Separar objetivamente la Severidad (impacto técnico o de experiencia en el jugador) de la Prioridad (urgencia de negocio o ventana de hito/parche).
- Aplicar la Matriz Sev-0 a Sev-3 de forma uniforme en todos los departamentos y estudios externos.

**Responsabilidades:**
- QA determina de forma objetiva la Severidad basándose en la matriz oficial.
- Triage Board junto a Producción/Live Ops asigna la Prioridad (P0 Inmediata, P1 Hito Actual, P2 Siguiente Sprint, P3 Backlog).

**Procesos:**
- Evaluación estandarizada considerando frecuencia de aparición, reversibilidad del daño al jugador, existencia de workaround y alcance multiplataforma.
- Escalamiento automático a Sev-0 de cualquier brecha de seguridad, pérdida de moneda/inventario o ruptura de la promesa anti-P2W.

**Estándares Obligatorios:**
- Todo bug de economía o tienda que otorgue ventaja estadística pagada se clasifica automáticamente como Sev-0 por violación fundacional de PE-GDB-1.0.
- La prioridad nunca puede rebajar la severidad técnica registrada.

**Métricas:**
- Consistencia inter-analistas en clasificación de severidad ≥ 95% en auditorías de Triage.

**Riesgos:** Inflación de severidades (marcar todo como crítico) o rebaja artificial de severidades para cumplir falsamente requisitos de un hito.

**Estrategia de Mitigación:** Reglas binarias en la Matriz BUG_SEVERITY_MATRIX auditadas por Executive QA Director antes de cada Gate.

**Criterios de Aprobación:**
- Cero discrepancias sin resolver sobre clasificación Sev-0/Sev-1 en actas de Triage pre-release.

**Ejemplos Prácticos:**
- Un error tipográfico en el nombre de una edición en la pantalla de compra tiene Severidad baja (Sev-3) pero Prioridad P0 antes de salir a certificación legal de tienda.

**Integración con Biblias Aprobadas:** Game Design Bible 1.0 (Anti-P2W) · Production Bible 1.0 (Gates).

**Referencias Cruzadas:** QA-08, QA-09, QA-10, QA-28, QA-40

## Parte II — Pruebas Especializadas, Plataformas, Seguridad y Certificación (Capítulos 12–28)

### QA-12 · Pruebas funcionales
**Responsable:** Gameplay & Feature QA Leads

**Objetivos:**
- Verificar que cada sistema, mecánica, misión, diálogo, receta, vehículo, edificio e interfaz cumple punto por punto lo especificado en GDB 1.0 y NB 1.0.
- Validar casos límite, entradas inválidas y secuencias no lineales de jugador en mundo abierto.

**Responsabilidades:**
- Squad QA diseña suites de casos de prueba (TC_) derivadas de criterios de aceptación funcionales.
- Narrative & Economy QA validan respectivamente ramificaciones de las 50 misiones y todas las reglas de comercio, crafteo y Pase del Estrecho.

**Procesos:**
- Pruebas positivas, negativas y de frontera ("Boundary Testing") sobre inventario lleno, energía en 0, clima extremo, combate simultáneo y navegación.
- Pruebas de Sequence Breaking en misiones: llegar antes a un enclave, matar o ignorar un PNJ opcional, desconectar durante diálogo.

**Estándares Obligatorios:**
- Ninguna característica puede pasar a Alpha/Beta sin ejecución completa de su plan funcional en al menos PC y un dispositivo táctil.
- Todos los flujos de tienda y comercio P2P exigen doble validación contra exploits de duplicación o cancelación.

**Métricas:**
- Tasa de cobertura funcional ejecutada sobre requisitos de hito = 100%.
- Pass Rate funcional requerido en RC ≥ 99.5% (100% en flujos críticos).

**Riesgos:** Probar únicamente el "camino feliz" ignorando cómo los jugadores rompen secuencias al combinar vehículos, construcción y clima dinámico.

**Estrategia de Mitigación:** Listas de verificación combinatorias obligatorias (ej. probar crafteo + combate + lluvia fuerte + transición día/noche).

**Criterios de Aprobación:**
- 100% de misiones principales y bucles centrales jugables de principio a fin sin softlocks.

**Ejemplos Prácticos:**
- TC_QUEST_SB_014: destruir o desmontar la fogata del campamento justo después de recibir el objetivo de descanso nocturno; el sistema debe permitir reconstruir o reasignar marcador sin bloquear M-04.

**Integración con Biblias Aprobadas:** Game Design Bible 1.0 (Supervivencia, Combate, Crafteo) · Narrative Bible 1.0 (M-01..M-50).

**Referencias Cruzadas:** QA-07, QA-13, QA-14, QA-21

### QA-13 · Pruebas de integración
**Responsable:** Quality Engineering Director & Core Systems QA Lead

**Objetivos:**
- Garantizar la correcta interacción entre los 20 gestores desacoplados a través de EventBus, ServiceRegistry y colas diferidas sin condiciones de carrera ni dependencias circulares.
- Verificar la cadena completa cliente ↔ servidor ↔ base de datos ↔ servicios externos (tiendas, telemetría, SFU).

**Responsabilidades:**
- QE escribe arneses de prueba de integración entre pares/grupos de gestores (p. ej. WeatherManager -> DayNightManager -> AIManager -> AudioManager).
- Backend QA valida contratos API, idempotencia de compras y sincronización de estado entre cliente Unity y servicios cloud.

**Procesos:**
- Pruebas de contrato sobre eventos tipados y orden de inicialización en 4 fases (Foundation → Platform → Simulation → Domain).
- Simulación de fallos parciales en integraciones externas (timeout de pasarela de pago, latencia en servicio de reputación, pérdida temporal de cola de telemetría).

**Estándares Obligatorios:**
- Prohibido aprobar integraciones donde un fallo en LiveOpsManager o telemetría bloquee el ciclo de arranque local o el guardado offline/atómico.
- Todo cambio de esquema en DataManager dispara suite de integridad referencial entre catálogos.

**Métricas:**
- Cobertura de contratos críticos entre los 20 gestores = 100%.
- 0 dependencias circulares detectadas en grafos .asmdef y runtime.

**Riesgos:** Cada gestor funciona aislado en sus unit tests, pero el encadenamiento de eventos diferidos en fin de frame provoca duplicaciones o estados inconsistentes.

**Estrategia de Mitigación:** Pruebas de integración deterministas multi-frame en headless runner en cada Merge Request.

**Criterios de Aprobación:**
- Suite completa de integración de las 4 fases ejecutando en verde antes de cualquier promoción de rama.

**Ejemplos Prácticos:**
- Verificar que al activarse el evento mundial Temporal de Levante en LiveOpsManager, WeatherManager cambia oleaje Beaufort, AudioManager aplica el perfil SIM de tormenta sin saturar voces y las embarcaciones ajustan deriva sin desync.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (EventBus, ServiceRegistry, Fases 0–3, TB-49).

**Referencias Cruzadas:** QA-07, QA-12, QA-19, QA-21, QA-29

### QA-14 · Pruebas de regresión
**Responsable:** QA Operations Lead & Release Manager

**Objetivos:**
- Asegurar que correcciones de bugs, nuevos eventos, temporadas o expansiones no rompan funcionalidades previas ya certificadas.
- Mantener la retrocompatibilidad completa de partidas y progresos heredados de versiones anteriores (Año 0 → Año 5).

**Responsabilidades:**
- QA mantiene baterías de regresión divididas en Smoke (30 min), Core Regression (4 h) y Full Release Regression (48 h multiplataforma).
- QE automatiza progresivamente los casos estables para liberar horas de exploración en contenido nuevo.

**Procesos:**
- Regresión dirigida basada en análisis de impacto de archivos modificados en cada Pull Request.
- Regresión completa multiplataforma obligatoria antes de PTR, RC y cada parche de temporada o expansión anual.

**Estándares Obligatorios:**
- Todo bug Sev-0 o Sev-1 resuelto incorpora obligatoriamente su caso de prueba a la suite de regresión permanente.
- Prohibido recortar la suite de regresión de guardado/economía bajo presión de calendario.

**Métricas:**
- Tasa de regresiones introducidas por parche en producción < 1.5%.
- Porcentaje de la batería Core Regression automatizada ≥ 65% en Lanzamiento y ≥ 80% en Año 2.

**Riesgos:** Parches rápidos de Live Ops o hotfixes urgentes que solucionan un bug menor pero rompen progresión antigua o rendimiento móvil.

**Estrategia de Mitigación:** Ejecución automática de Smoke + Save Migration Regression obligatoria incluso para hotfixes de emergencia.

**Criterios de Aprobación:**
- Informe completo de regresión firmado por QA Lead sin fallos bloqueantes antes de generar build candidato a tienda.

**Ejemplos Prácticos:**
- Antes de publicar Año 2 (Aeropuerto), una partida real guardada en v1.0.0 se carga y completa misiones y comercio sin perder cosméticos ni reputación acumulada.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Migración de SaveData) · Production Bible 1.0 (PR-26, PR-27).

**Referencias Cruzadas:** QA-12, QA-21, QA-29, QA-32

### QA-15 · Pruebas de rendimiento
**Responsable:** Performance QA Lead & Technical Audio/Art Directors

**Objetivos:**
- Validar de forma continua los presupuestos de frame-time, CPU, GPU, memoria RAM/VRAM, draw calls, canales de audio y ancho de banda fijados en TB-30 y AU.
- Detectar regresiones de rendimiento en el mismo sprint en que se introducen mediante telemetría automatizada en hardware de referencia.

**Responsabilidades:**
- Performance QA ejecuta recorridos ("Flythroughs" y escenarios de combate/oleaje) automatizados en perfiles de referencia PC, Tablet y Móvil.
- Technical Producer bloquea cualquier hito que exceda el presupuesto de memoria o caiga por debajo del suelo de FPS objetivo.

**Procesos:**
- Benchmark nocturno automatizado comparando cada build contra la línea base de la semana anterior en los 4 peores escenarios (puerto congestionado, tormenta Beaufort alta, combate nocturno de facciones, bosque con streaming).
- Captura automática de trazas Profiler ante cualquier desviación > 8% en frame-time o > 5% en RAM.

**Estándares Obligatorios:**
- PC Objetivo: ≥ 60 FPS sostenidos (p99 frame-time ≤ 20 ms) en perfil Alto recomendado y estables en mínimo.
- Móvil Gama Media Objetivo: ≥ 30 FPS sostenidos sin thermal throttling severo tras 45 minutos, respetando techo de RAM y 8 canales de audio protegidos.

**Métricas:**
- Percentil 99 de frame-time, picos de GC Allocation (< 0 KB/frame en bucle caliente), uso máximo de VRAM/RAM y draw calls por bioma.

**Riesgos:** Degradación gradual ("death by a thousand cuts") por acumulación de shaders, partículas VFX, Audio Buses o assets de temporadas.

**Estrategia de Mitigación:** Presupuestos duros automatizados en CI (QA-30) que alertan al instante si una escena o paquete Addressable cruza su cuota.

**Criterios de Aprobación:**
- Informes nocturnos en verde durante 7 días consecutivos en las 3 familias de hardware antes de cerrar Alpha, Beta y RC.

**Ejemplos Prácticos:**
- Si un nuevo pack cosmético de barco añade 45 draw calls extra en vista lejana, el benchmark nocturno bloquea su integración hasta reducir LODs conforme a PE-AB-1.0.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (TB-30 Presupuestos) · Art Bible 1.0 (LODs) · Audio Bible 1.0 (8 Canales móviles).

**Referencias Cruzadas:** QA-16, QA-18, QA-23, QA-24, QA-25, QA-30

### QA-16 · Pruebas de estrés
**Responsable:** Performance & Backend QA Leads

**Objetivos:**
- Someter cliente y servidores autoritativos a condiciones límite más allá de la operación normal para identificar puntos de rotura, cuellos de botella ocultos y degradación elegante.
- Verificar qué ocurre cuando concurrencia, físicas, audio, meteorología e inventario trabajan al extremo.

**Responsabilidades:**
- Backend & QE diseñan bots masivos que saturan combate simultáneo, creación de barricadas, peticiones de Mercado Global y tormentas simultáneas.
- Client Perf QA fuerza saturación deliberada de VRAM, desconexiones intermitentes de red y límites extremos de partículas/proyectiles.

**Procesos:**
- Pruebas de picos súbitos ("Spike Testing") al 250% de la concurrencia prevista en eventos mundiales y aperturas de expansión.
- Pruebas de degradación controlada: verificar que ante sobrecarga extrema el sistema activa backpressure/colas limpias y nunca corrompe inventario ni cae en cascada.

**Estándares Obligatorios:**
- Bajo sobrecarga extrema del 200%, el servidor debe degradar latencia no crítica o activar cola de acceso ordenada manteniendo integridad total de transacciones y guardados.
- Prohibido que una avalancha de colisiones o VFX en cliente provoque cierre abrupto ("OOM Crash").

**Métricas:**
- Factor de ruptura verificado ≥ 2.5× concurrencia esperada en lanzamiento y eventos pico.
- Tiempo de recuperación del clúster tras cesar pico de estrés ≤ 2 minutos.

**Riesgos:** Servicios dependientes (base de datos económica, broker de voz SFU, CDN) que funcionan al 80% de carga y colapsan de golpe al 105% en el minuto 1 de lanzamiento.

**Estrategia de Mitigación:** Pruebas trimestrales de caos controlado ("Chaos/GameDay") en Staging clonado a escala real.

**Criterios de Aprobación:**
- Informe de estrés con margen ≥ 2.5× validado antes de GATE-05 PTR y antes de cada expansión anual.

**Ejemplos Prácticos:**
- Simulación de 15.000 peticiones simultáneas de listado/compra en Mercado Global durante el primer minuto del Festival del Puerto sin bloqueos de base de datos ni doble cobro de CR/FL.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Red autoritativa y escalado) · Live Operations v1.2.5.

**Referencias Cruzadas:** QA-15, QA-17, QA-18, QA-19, QA-45

### QA-17 · Pruebas de carga
**Responsable:** Online Services Director & Quality Engineering Director

**Objetivos:**
- Modelar y ejecutar perfiles realistas de tráfico diario, transiciones entre biomas, emparejamiento, comercio P2P, voz de proximidad y sincronización horaria de eventos.
- Validar capacidad económica y latencia de servidores regionales antes de exponerlos al público.

**Responsabilidades:**
- QE y DevOps generan tráfico sintético realista que reproduce distribución de jugadores PC/Tablet/Móvil, densidad de inventario y ciclos día/noche.
- Online Services Director dimensiona instancias y autoescalado basándose en curvas reales medidas en Staging.

**Procesos:**
- Ejecución de perfiles sostenidos al 100%–125% de DAU/CCU proyectados durante ventanas de 4 a 12 horas.
- Medición de latencia p50/p95/p99 de RPCs autoritativos, consultas de subastas, login cross-platform y descarga CDN de Addressables.

**Estándares Obligatorios:**
- Latencia servidor autoritativo p95 ≤ 45 ms dentro de región objetivo; operaciones de tienda y guardado p99 ≤ 250 ms.
- Autoescalado verificado activándose por debajo del 65% de saturación de CPU/Memoria en nodos de juego.

**Métricas:**
- Throughput sostenido de peticiones/seg, tasa de errores HTTP/RPC (< 0.01%) y coste por jugador concurrente dentro de presupuesto.

**Riesgos:** Probar con tráfico artificial uniforme que no refleja picos reales (todos los jugadores entrando a la vez al sonar la alerta de Operación Gibraltar).

**Estrategia de Mitigación:** Modelos de carga con "Thundering Herd" y sincronización de tormentas/eventos basada en datos históricos de PTR.

**Criterios de Aprobación:**
- Curva de carga aprobada sin cuello de botella de I/O, conexiones BD ni límites de CDN.

**Ejemplos Prácticos:**
- Ensayo de carga previo a Navidad simulando apertura masiva simultánea de recompensas gratuitas y envío de regalos en 3 continentes sin degradar combate co-op.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Arquitectura Online) · Production Bible 1.0 (PR-28 Lanzamiento Mundial).

**Referencias Cruzadas:** QA-16, QA-18, QA-19, QA-35, QA-41

### QA-18 · Pruebas de estabilidad prolongada
**Responsable:** Performance & Soak QA Lead

**Objetivos:**
- Detectar fugas de memoria (RAM/VRAM), fragmentación de pools, handles de archivo o audio abiertos, deriva de precisión en punto flotante y degradación térmica tras horas de sesión continua.
- Garantizar sesiones largas de mundo abierto y embarcación sin degradación progresiva.

**Responsabilidades:**
- Soak QA mantiene granja de ejecución continua de 12 a 72 horas por plataforma antes de Alpha, Beta y cada expansión.
- DevOps & Backend monitorean fugas de memoria o conexiones huérfanas en nodos dedicados durante ciclos continuos de 7 días.

**Procesos:**
- Bots autónomos recorren en bucle Vigía Sur → Nueva Ceuta → Puerto Bahía → Pinar activando combate, crafteo, guardado cada 5 minutos y transiciones climáticas.
- Muestreo continuo de memoria gestionada/nativa, objetos Addressables sin liberar, fuentes de audio activas y temperatura de SoC móvil.

**Estándares Obligatorios:**
- Pruebas Soak obligatorias: ≥ 12 h en Móvil/Tablet (alimentación estable + perfil térmico) y ≥ 48 h continuas en PC y Servidores antes de RC.
- Pendiente de crecimiento lineal de RAM después de los primeros 30 minutos de calentamiento debe ser ≈ 0 MB/hora.

**Métricas:**
- Delta de memoria tras 8 horas de soak ≤ 2% respecto al estado estabilizado en minuto 30.
- 0 handles filtrados de SaveManager, AudioManager o RenderTargets.

**Riesgos:** Eventos EventBus o texturas dinámicas sin desuscribir al descargar chunks de 400×400m que solo provocan OOM tras 2 horas reales de juego.

**Estrategia de Mitigación:** Auditoría automatizada de ref-counts en WorldManager y bloqueo automático de RC si un soak de 24h muestra tendencia ascendente sostenida.

**Criterios de Aprobación:**
- Certificado Soak limpio en PC (48h), Tablet (12h), Móvil (12h) y Servidor (7 días).

**Ejemplos Prácticos:**
- Un bot en embarcación cruza 60 veces la frontera de sector Vigía Sur ↔ Puerto Bahía detectando una fuga de 1.8 MB por transición en partículas de estela antes de salir Beta.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Streaming 400×400m, Addressables, Object Pooling) · Audio Bible 1.0.

**Referencias Cruzadas:** QA-15, QA-16, QA-22, QA-25, QA-29

### QA-19 · Pruebas de red y multijugador
**Responsable:** Multiplayer & Netcode QA Lead

**Objetivos:**
- Validar la autoridad del servidor, interpolación, predicción/reconciliación, tolerancia a pérdida de paquetes, jitter, cambios Wi-Fi↔4G/5G y coherencia co-op/PvP.
- Impedir desincronizaciones injustas de combate, conducción vehicular o estado de inventario.

**Responsabilidades:**
- Multiplayer QA ejecuta matrices con emulador de red simulando 50ms, 150ms, 300ms RTT, 5% packet loss y microcortes de 10 segundos.
- Online Services Lead audita reconexión limpia, migración de sesión y validación estricta de paquetes autoritativos.

**Procesos:**
- Pruebas cruzadas Cross-Play simultáneas en sesión mixta: 1 jugador PC + 1 Tablet + 2 Móviles compartiendo vehículo/embarcación y combate bajo tormenta.
- Pruebas de desconexión abrupta ("Cable Pull") en momentos críticos: intercambio P2P, abordaje, apertura de cofre, entrega de misión y transición de sector.

**Estándares Obligatorios:**
- Ninguna desconexión voluntaria o accidental puede duplicar o destruir ítems del inventario.
- Cambio Wi-Fi a datos móviles en teléfono debe reconectar la sesión sin pérdida de personaje ni congelar UI > 5 segundos.

**Métricas:**
- Tasa de éxito de reconexión tras corte ≤ 15 s ≥ 99%.
- Desync severo en combate o posición de vehículo bajo 150 ms RTT + 2% pérdida = 0 casos bloqueantes.

**Riesgos:** Diferencias de precisión entre clientes móviles a 30fps y PC a 60fps generando hits fantasma o teletransportación de embarcaciones.

**Estrategia de Mitigación:** Tick autoritativo unificado en servidor y validación automatizada con clientes sintéticos heterogéneos.

**Criterios de Aprobación:**
- Matriz completa de condiciones de red degradada aprobada en sesión Cross-Play real antes de PTR.

**Ejemplos Prácticos:**
- Forzar corte de Wi-Fi a 4G en iPhone justo al confirmar un trueque en Mercado Global; el servidor resuelve transacción atómica idempotente y el cliente sincroniza estado exacto al volver.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Red Autoritativa, IReplicable) · Game Design Bible 1.0 (Co-op/PvP/Comercio).

**Referencias Cruzadas:** QA-13, QA-16, QA-20, QA-21, QA-27

### QA-20 · Pruebas de chat de proximidad
**Responsable:** Audio & Online QA Lead

**Objetivos:**
- Verificar la atenuación espacial por distancia, oclusión arquitectónica/terreno, canales de facción/emisora, calidad de códec en ancho de banda bajo y privacidad total del jugador.
- Garantizar cero fugas de audio tras mutear, bloquear o abandonar zona de escucha.

**Responsabilidades:**
- Audio QA verifica curvas de atenuación, transición de ducking respecto a música y compatibilidad con los 8 canales protegidos móviles.
- Online & Trust/Safety QA auditan silenciado instantáneo, reporte de abuso, bloqueo bidireccional y cumplimiento legal de privacidad infantil/permisos OS.

**Procesos:**
- Pruebas de campo con múltiples nodos reales midiendo distancia exacta de corte de voz, oclusión tras muros de Puerto Bahía y ruido de viento Beaufort.
- Pruebas de privacidad: mutear/bloquear a un jugador debe cortar el flujo RTP en el SFU en < 200 ms sin residual en búfer local.

**Estándares Obligatorios:**
- Silenciar ("Mute") o modo Streamer debe garantizar 0 bytes de voz ajena reproducidos ni grabados.
- El chat de proximidad jamás puede saturar ni desplazar señales tácticas críticas de combate ni los avisos de radio 144.8 MHz.

**Métricas:**
- Latencia vidrio-a-vidrio en voz de proximidad ≤ 180 ms dentro de región.
- 0 fallos de fuga de privacidad en auditoría de Mute/Block.

**Riesgos:** Desajuste del SFU dejando canales de voz abiertos tras cambiar de región o permitir escucha a través de paredes sólidas en interiores.

**Estrategia de Mitigación:** Pruebas automatizadas de ACLs en SFU + matriz manual de oclusión acústica en cada nueva región/expansión.

**Criterios de Aprobación:**
- 100% cumplimiento de privacidad, permisos iOS/Android/Windows y legibilidad bajo lluvia/tormenta.

**Ejemplos Prácticos:**
- Dos jugadores dentro de los túneles de Gibraltar se comunican con eco calizo coherente, mientras un tercer jugador bloqueado al otro lado del muro queda totalmente excluido a nivel SFU.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (SFU) · Audio Bible 1.0 (AU-32, Voz espacial) · Game Design Bible 1.0.

**Referencias Cruzadas:** QA-19, QA-26, QA-27, QA-28

### QA-21 · Validación del sistema de guardado y persistencia
**Responsable:** Core Persistence QA Lead & Backend Lead

**Objetivos:**
- Garantizar integridad matemática, atomicidad y recuperabilidad absoluta de SaveManager (local `.sav` con checksum SHA-256, rotación de copias y Cross-Save en nube).
- Verificar migración limpia de esquemas entre todas las versiones desde 1.0.0 hasta Año 5.

**Responsabilidades:**
- QE mantiene banco histórico de partidas reales congeladas de cada versión publicada (1.0, 1.1, Exp 1, Exp 2...).
- Persistence QA ejecuta inyección de fallos ("Fault Injection") en discos casi llenos, pérdida eléctrica simulada durante escritura y conflictos de reloj entre PC y Móvil.

**Procesos:**
- Pruebas atómicas: interrumpir proceso exactamente a mitad de volcado en archivo temporal comprobando que la ranura principal o su backup intacto recuperan sin corrupción.
- Pruebas Cross-Save: jugar 20 minutos en PC, cerrar limpio o forzado, abrir en Tablet/Móvil comprobando resolución determinista de conflictos.

**Estándares Obligatorios:**
- Tolerancia de pérdida silenciosa de datos = 0.00%. Todo checksum inválido dispara recuperación automática del backup anterior y alerta comprensible.
- Prohibido lanzar cualquier versión sin ejecutar migración automática sobre todo el archivo histórico de saves de producción.

**Métricas:**
- 100% éxito en banco histórico de migración de esquemas.
- Tiempo de guardado y carga en móvil gama media ≤ 1.5 s.

**Riesgos:** Un campo nuevo añadido en Temporada 3 sin valor por defecto rompe la carga de veteranos o sobrescribe su mochila al cambiar de PC a móvil.

**Estrategia de Mitigación:** Contrato de versionado estricto en SaveManager + suite CI bloqueante sobre corpus de saves heredados.

**Criterios de Aprobación:**
- Cero errores de integridad tras 500 ciclos de guardado interrumpido y validación completa de Cross-Save.

**Ejemplos Prácticos:**
- Simular escritura con almacenamiento al 99.9% en Android durante autoguardado tras misión: el sistema aborta escritura temporal, preserva el archivo válido previo y notifica espacio insuficiente sin corromper partida.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Guardado atómico SHA-256) · Production Bible 1.0 (Retrocompatibilidad).

**Referencias Cruzadas:** QA-13, QA-14, QA-19, QA-28, QA-45

### QA-22 · Validación del mundo abierto y streaming
**Responsable:** World & Level QA Lead

**Objetivos:**
- Verificar que el mapa continuo de 3200×3200m (y las expansiones Gibraltar, Aeropuerto, Islas y Tánger) cargan y descargan sus cuadrículas de 400×400m sin costuras, huecos de caída ni tirones.
- Asegurar navmesh correcto para IA, navegación marítima coherente y cobertura física/colisión al 100%.

**Responsabilidades:**
- World QA barre cuadrícula por cuadrícula usando herramientas de visualización de costuras, agujeros de colisión, límites NavMesh y densidad de LODs.
- Tech Art & Streaming Engineers resuelven picos de carga síncrona detectados en transiciones a alta velocidad (vehículo o lancha).

**Procesos:**
- Recorridos de cruce rápido a máxima velocidad de lancha/vehículo cruzando intersecciones de 4 chunks simultáneos ("4-Corner Stress Crossing").
- Auditoría visual y de colisión de todos los interiores, muelles, faros, túneles de Gibraltar y zonas submarinas ligeras.

**Estándares Obligatorios:**
- 0 agujeros de mundo ("Out of World Falls") y 0 bloqueos de NavMesh que atrapen a PNJs clave o colosos.
- Picos de frame-time durante carga asíncrona de chunk ≤ +4 ms sobre media del bioma.

**Métricas:**
- 100% de los 64 chunks base (8×8 de 400m) + sectores de expansión auditados y sellados antes de Beta/Expansión.

**Riesgos:** Objetos colocados con coordenadas límite en borde de chunk que desaparecen o duplican estado al alejarse y volver.

**Estrategia de Mitigación:** Validadores espaciales automatizados en editor + vuelos automatizados nocturnos midiendo hitching de Addressables.

**Criterios de Aprobación:**
- Mapa de calor de streaming sin picos rojos ni fallos de colisión críticos en el mundo aprobado.

**Ejemplos Prácticos:**
- Conducir vehículo todo terreno desde Vigía Sur hasta Puerto Bahía a máxima velocidad comprobando que todos los puentes y muelles cargan colisión física antes del impacto.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Streaming 400×400m, NavMesh) · Art Bible 1.0 (Regiones) · Game Design Bible 1.0.

**Referencias Cruzadas:** QA-15, QA-18, QA-23, QA-25

### QA-23 · Compatibilidad PC
**Responsable:** PC Compatibility & Hardware Lab Lead

**Objetivos:**
- Garantizar ejecución impecable en el espectro heterogéneo de hardware Windows/Steam (GPUs NVIDIA/AMD/Intel, ultrawide 21:9, 16:9, 16:10, teclados ISO/ANSI, ratones de alto polling rate y mandos Xbox/DualSense).
- Asegurar transición limpia entre ventana, sin bordes y pantalla completa exclusiva, así como Alt-Tab y multi-monitor.

**Responsabilidades:**
- PC Lab QA prueba configuraciones Mínima, Media, Alta y Ultra en drivers oficiales actuales y versiones base estables.
- Input & UI QA verifican remapeo completo de teclado/ratón y cambio en caliente ("Hot-Swap") entre teclado y mando sin perder foco de HUD.

**Procesos:**
- Matriz semanal de compatibilidad sobre 12 combinaciones GPU/CPU/VRAM/Resolución representativas del parque de Steam.
- Validación de Steam Cloud, logros, superposición (Steam Overlay) y detección segura de periféricos sin falsos positivos de anti-cheat.

**Estándares Obligatorios:**
- Rebinding completo funcional en todas las acciones y soporte nativo 16:9, 16:10 (Steam Deck/portátiles) y 21:9 sin estirar UI ni cortar bordes.
- 0 crashes al desconectar auriculares o mando durante partida activa.

**Métricas:**
- ≥ 60 FPS en perfil recomendado; ≥ 30 FPS estables en perfil mínimo verificado.
- 100% compatibilidad Steam Overlay y Steam Cloud Saves.

**Riesgos:** Bloqueos por compilación tardía de shaders ("Shader Compilation Stutter") o UI rota en resoluciones ultrawide o DPI escalado en Windows.

**Estrategia de Mitigación:** Precalentamiento explícito de PSOs en primer arranque + batería automatizada de capturas UI en 5 relaciones de aspecto.

**Criterios de Aprobación:**
- Firma completa de matriz PC Mínimo/Recomendado/Ultrawide antes de RC.

**Ejemplos Prácticos:**
- Desconectar mando DualSense mientras se navega en lancha en 21:9; el HUD conmuta en < 100 ms a iconos de teclado/ratón manteniendo el timón operativo sin congelación.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (InputManager, PC Specs) · Art Bible 1.0 (UI Escala).

**Referencias Cruzadas:** QA-15, QA-24, QA-25, QA-26, QA-28

### QA-24 · Compatibilidad Tablets
**Responsable:** Mobile & Tablet Compatibility Lead

**Objetivos:**
- Asegurar que las Tablets (iPadOS y Android Tablets) ofrezcan una experiencia de primera clase aprovechando la pantalla amplia sin sentirse ni como un teléfono estirado ni como un PC inaccesible táctilmente.
- Validar relaciones 4:3, 16:10, orientación horizontal bloqueada/rotación segura, Split-View suspendido limpiamente y soporte opcional de mando Bluetooth.

**Responsabilidades:**
- Tablet QA evalúa ergonomía con pulgares en los bordes, zonas seguras de cámara/gestos OS y legibilidad de mapas e inventarios en densidades altas.
- UI & Performance QA auditan que los anclajes proporcionales eviten huecos vacíos o botones miniaturizados.

**Procesos:**
- Pruebas manuales ergonómicas en laboratorio sobre iPads M1/Base y Android Tablets (aspectos 4:3, 3:2 y 16:10).
- Pruebas de interrupción: notificaciones emergentes, bloqueo de pantalla, pérdida y recuperación de audio Bluetooth.

**Estándares Obligatorios:**
- Todos los botones táctiles primarios y de inventario cumplen tamaño táctil cómodo sin requerir desplazamiento forzado de agarre.
- Cambio automático fluido entre controles táctiles en pantalla y mando Bluetooth emparejado.

**Métricas:**
- 0 solapamientos HUD en 4:3 y 16:10; consumo RAM ≤ 2.4 GB.

**Riesgos:** Asumir que los builds de teléfono funcionan "igual" en iPad, provocando interfaces borrosas o controles virtuales fuera del alcance natural de las manos.

**Estrategia de Mitigación:** Granja dedicada de Tablets en el Lab Horizontal y layout específico validado visualmente en cada sprint con cambios de UI.

**Criterios de Aprobación:**
- Sign-off explícito en al menos 4 modelos físicos de Tablet (iPadOS y Android) por hito.

**Ejemplos Prácticos:**
- Abrir la mesa de crafteo en iPad 4:3 verifica que los 3 paneles (recetas, ingredientes, vista previa) quepan sin scroll oculto ni superposición sobre la barra inferior de sistema.

**Integración con Biblias Aprobadas:** Art Bible 1.0 (UI/Iconografía) · Production Bible 1.0 (Paridad Tablet).

**Referencias Cruzadas:** QA-15, QA-23, QA-25, QA-26, QA-28

### QA-25 · Compatibilidad Teléfonos móviles
**Responsable:** Mobile Compatibility & Thermal Lab Lead

**Objetivos:**
- Garantizar paridad jugable real, estabilidad térmica, consumo contenido de batería y fluidez en smartphones iOS y Android de gama media, baja soportada y alta.
- Validar uso en condiciones reales móviles: red inestable, llamadas entrantes, cambio a segundo plano, notches/islas dinámicas y almacenamiento limitado.

**Responsabilidades:**
- Mobile QA ejecuta pruebas físicas en más de 15 dispositivos representativos cubriendo Apple A14–A18, Snapdragon y MediaTek/Exynos.
- Thermal & Power QA miden curvas de batería, descenso térmico de reloj y tiempo máximo antes de throttling.

**Procesos:**
- Pruebas de ciclo de vida OS: enviar app a segundo plano 30s / 5min / recepción de llamada telefónica en combate o navegación, verificando reanudación limpia sin pérdida de red o audio.
- Pruebas de descarga incremental por Addressables sobre Wi-Fi lento y datos móviles con reanudación tras corte.

**Estándares Obligatorios:**
- 30 FPS estables durante sesiones de 45 minutos en dispositivo gama media sin cierre por Jetsam/LMK (≤ 1.45 GB RAM).
- Respeto absoluto de Safe Areas (Dynamic Island, cámaras perforadas, barras gestuales) en todos los menús y HUD.

**Métricas:**
- Crash-Free Rate móvil ≥ 99.5% y tasa de OOM/Jetsam < 0.15%.
- Consumo de batería dentro de techo de referencia (< 18% por 45 min en perfil estándar).

**Riesgos:** Picos silenciosos de memoria durante tormentas o apertura de tienda cosmética que provocan cierres inmediatos por el sistema operativo móvil sin crash log tradicional.

**Estrategia de Mitigación:** Telemetría específica de Memory Warnings iOS/Android OnTrimMemory y cierre automático de cachés no críticas.

**Criterios de Aprobación:**
- Paso íntegro de la batería móvil en laboratorio físico incluyendo perfil térmico 45 min.

**Ejemplos Prácticos:**
- Recibir una llamada entrante en Android mientras se pilota una lancha en Puerto Bahía: el cliente pausa estado seguro o cede control en co-op y al colgar reanuda audio y conexión sin reiniciar app.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (TB-30 Móvil) · Audio Bible 1.0 (8 Canales móviles) · Production Bible 1.0.

**Referencias Cruzadas:** QA-15, QA-18, QA-23, QA-24, QA-28

### QA-26 · Accesibilidad y usabilidad
**Responsable:** Player Experience & Accessibility QA Lead

**Objetivos:**
- Validar empíricamente el cumplimiento de todas las opciones de accesibilidad definidas en GDB, AB y AU: daltonismo, subtítulos de audio/radio, escala tipográfica, remapeo, asistencia visual/auditiva y legibilidad táctil.
- Detectar fricciones de usabilidad ("Playtest Usability Lab") en primeros 30 minutos de incorporación y pantallas densas como inventario o tienda.

**Responsabilidades:**
- Accessibility QA audita cada pantalla UI, cinemática, emisión 144.8 MHz y señal táctica frente a estándares de contraste y filtros de visión.
- UX Research observa sesiones ciegas de jugadores nuevos midiendo comprensión de mecánicas sin intervención del estudio.

**Procesos:**
- Auditoría sistemática mediante simuladores de protanopía, deuteranopía y tritanopía verificando que ningún estado (salud, facción, severidad, rareza cosmética) dependa solo del color.
- Verificación de subtítulos descriptivos en eventos sonoros relevantes (tormenta, pasos cercanos, emisoras, alertas de embarcación) conforme a AU/NB.

**Estándares Obligatorios:**
- Contraste WCAG AA ≥ 4.5:1 en textos funcionales y ≥ 3:1 en iconos/indicadores HUD sobre cualquier fondo climático del Estrecho.
- 100% de diálogos y transmisiones relevantes de radio 144.8 MHz con subtítulos sincronizados, tamaño configurable y atribución de hablante.

**Métricas:**
- Cumplimiento del checklist de accesibilidad = 100% en controles núcleo.
- Tasa de finalización sin bloqueo del tutorial en Vigía Sur ≥ 95% en pruebas ciegas.

**Riesgos:** Añadir funciones nuevas en Live Ops (nuevos eventos o pantallas de Pase del Estrecho) olvidando actualizar localización, contraste o subtítulos.

**Estrategia de Mitigación:** Incluir chequeo de accesibilidad como casilla obligatoria en el Definition of Done de toda tarea UI/Audio.

**Criterios de Aprobación:**
- Auditoría completa de accesibilidad aprobada antes de Certificación y en cada expansión mayor.

**Ejemplos Prácticos:**
- Probar el nuevo indicador de peligro eléctrico de Año 2 bajo filtro de deuteranopía; al depender solo de rojo/verde se añade icono triangular claro + patrón de pulso distinto.

**Integración con Biblias Aprobadas:** Game Design Bible 1.0 (GDB Accesibilidad) · Art Bible 1.0 (Legibilidad) · Audio Bible 1.0 (Subtítulos/Visor visual).

**Referencias Cruzadas:** QA-12, QA-20, QA-24, QA-28, QA-43

### QA-27 · Seguridad y pruebas de vulnerabilidades
**Responsable:** Security Engineering & Anti-Cheat Lead

**Objetivos:**
- Proteger la economía dual (CR/FL), inventarios, cuentas de usuario, datos personales y juego limpio multijugador frente a manipulación de memoria, paquetes, inyección y exploits económicos.
- Verificar cifrado en tránsito y reposo, validación autoritativa en servidor y robustez frente a abuso de APIs.

**Responsabilidades:**
- Security QA ejecuta pruebas de penetración ("Pen-Testing") e intento de manipulación de clientes antes de cada lanzamiento o cambio económico.
- Backend Security audita tokens JWT/OAuth, límites de frecuencia ("Rate Limiting"), firmas de recibos iOS/Android/Steam y registros de auditoría.

**Procesos:**
- Red-Teaming interno de economía: intentar comprar gratis, duplicar ítems en comercio P2P, falsificar recibos de Faros (FL) o manipular reloj del dispositivo en móvil para eventos/fidelización.
- Análisis estático (SAST) y escaneo de dependencias en cada build de servidor y cliente.

**Estándares Obligatorios:**
- El cliente nunca es fuente de verdad para monedas (CR/FL), daño, posición PvP autoritativa, loot ni desbloqueo de Pase del Estrecho.
- Cero secretos, claves privadas o endpoints administrativos compilados en el binario cliente.

**Métricas:**
- 0 vulnerabilidades Críticas/Altas abiertas en auditoría previa a Release.
- Tiempo de invalidación automática de sesión sospechosa o bloqueo de transacción anómala < 1 segundo.

**Riesgos:** Un exploit silencioso de duplicación de Créditos del Estrecho o manipulación de Mercado Global destruye la economía en horas tras lanzamiento.

**Estrategia de Mitigación:** Auditoría contable automatizada en vivo ("Ledger Conservation Check": suma de monedas emitidas vs destruidas) + Kill Switch económico inmediato.

**Criterios de Aprobación:**
- Informe limpio de Pen-Test interno/externo firmado antes de GATE-05 PTR y GATE-07 Gold Master.

**Ejemplos Prácticos:**
- Intentar enviar desde cliente modificado un precio negativo (-500 CR) en Mercado Global; el validador de esquema del servidor rechaza, registra alerta de seguridad y aísla la cuenta.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Seguridad/Anti-cheat) · Live Operations v1.2.5 (Economía justa).

**Referencias Cruzadas:** QA-16, QA-19, QA-21, QA-35, QA-40

### QA-28 · Certificación para plataformas
**Responsable:** Release Manager & Compliance QA Lead

**Objetivos:**
- Lograr aprobación al primer envío ("First-Pass Certification") en Steam, Apple App Store (iOS/iPadOS) y Google Play Store evitando retrasos comerciales o bloqueos de parches urgentes.
- Verificar cumplimiento estricto de políticas técnicas, privacidad, compras in-app, clasificación por edades y textos legales.

**Responsabilidades:**
- Compliance QA mantiene actualizadas las listas de requisitos oficiales de Apple, Google y Valve revisando cambios trimestrales de políticas.
- Release Manager compila metadatos, notas de revisión para revisores externos, cuentas sandbox de prueba y documentación de cumplimiento.

**Procesos:**
- Pre-certificación interna obligatoria ("Mock Cert") 10 días antes de envío oficial usando exactos criterios de rechazo de cada tienda.
- Verificación estricta de cumplimiento monetario: transparencia total de precios de Faros (FL) y ediciones, prohibición de cajas de botín aleatorias, flujo funcional de "Restaurar Compras" en iOS.

**Estándares Obligatorios:**
- Checklist de Apple/Google/Steam aprobado al 100% sin excepciones antes de subir artefacto a revisión.
- Cero referencias cruzadas prohibidas entre plataformas dentro de tiendas específicas (iconos de botones o menciones de tienda competidora).

**Métricas:**
- Tasa de aprobación First-Pass en Apple, Google y Steam ≥ 95%.

**Riesgos:** Rechazo en App Store o Google Play de un parche crítico por cambios en permisos de micrófono/red, SDK desactualizado o discordancia en pantalla de compras.

**Estrategia de Mitigación:** Pruebas automatizadas de manifiestos (Info.plist / AndroidManifest), cuentas sandbox dedicadas y envío anticipado con colchón de 7 días antes de eventos.

**Criterios de Aprobación:**
- Acta de Pre-Certificación verde firmada por Compliance QA Lead y Release Manager.

**Ejemplos Prácticos:**
- Verificar que el botón "Restaurar Compras" en iPadOS recupera instantáneamente la Edición Deluxe y el Pase del Estrecho tras reinstalar la app en un dispositivo nuevo.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-26, PR-27) · Live Operations v1.2.5 (Transparencia monetaria).

**Referencias Cruzadas:** QA-23, QA-24, QA-25, QA-32, QA-50

## Parte III — Automatización, CI de Calidad, Builds, Releases y Rollback (Capítulos 29–34)

### QA-29 · Automatización de pruebas
**Responsable:** Quality Engineering Director

**Objetivos:**
- Construir y mantener un ecosistema fiable de pruebas automatizadas sin flakiness que valide lógica, datos, guardado, economía, UI básica y rendimiento de forma continua.
- Multiplicar la capacidad de detección de QA liberando al equipo humano de verificaciones repetitivas.

**Responsabilidades:**
- Quality Engineering diseña frameworks en NUnit/Unity Test Framework, bots headless de simulación y runners en granja de dispositivos reales.
- Programación es corresponsable de mantener sus suites unitarias en verde; pruebas inestables ("Flaky Tests") se reparan en < 24h o se cuarentenan con ticket Sev-1.

**Procesos:**
- Arquitectura en 3 velocidades: Pruebas Rápidas de Commit (<15 min), Regresión Nocturna Completa en Hardware Real (4 h) y Soak Semanal (48 h).
- Validadores de esquemas de DataManager garantizando que los 27+ catálogos no contienen IDs duplicados, referencias rotas ni stats ilegales P2W en tienda.

**Estándares Obligatorios:**
- Tasa de falsos fallos ("Flakiness") por suite < 1%; ninguna prueba flaky permanece bloqueando merges más de 24 horas sin corrección.
- Todo test automatizado debe generar logs, capturas y artefactos de diagnóstico ante fallo.

**Métricas:**
- Cobertura de código crítico (Save, Economía, Combate, Red, LiveOps) ≥ 80%.
- Ahorro medido en horas hombre por ciclo de regresión.

**Riesgos:** Escribir scripts UI frágiles ligados a coordenadas fijas que se rompen cada semana y acaban siendo ignorados por el equipo.

**Estrategia de Mitigación:** Uso estricto de IDs de automatización estables en UI, separación clara entre lógica de negocio headless y pruebas de vista.

**Criterios de Aprobación:**
- Suite Smoke y DataManager Integrity corriendo estable con < 1% flakiness durante todo el ciclo.

**Ejemplos Prácticos:**
- Validador automático nocturno recorre todas las entradas de STORE_ITEMS_CATALOG y PREMIUM_PACKS_CATALOG verificando matemáticamente que ningún objeto pagado modifica daño, velocidad o armadura.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Unit/Integration) · Production Bible 1.0 (PR-41, PR-42 Automatización/CI).

**Referencias Cruzadas:** QA-07, QA-13, QA-14, QA-30

### QA-30 · Integración continua de calidad
**Responsable:** Quality Engineering Director & DevOps Director

**Objetivos:**
- Incrustar puertas automáticas de calidad (Quality Gates) en el pipeline CI/CD de forma que código defectuoso o fuera de presupuesto nunca llegue a la rama principal ni a las builds de QA manual.
- Garantizar feedback veloz, reproducible y accionable para cada desarrollador.

**Responsabilidades:**
- DevOps mantiene ejecutores escalables Windows, macOS (Xcode/iOS) y Linux (servidores/headless).
- QE administra las reglas bloqueantes de merge y los umbrales de cobertura, análisis estático y presupuesto móvil.

**Procesos:**
- Gate de Pull Request: Compilación limpia multiplataforma (PC/Android/iOS scripts) → Linters & Análisis Estático → Unit Tests & DataManager Contracts → Smoke Bot headless.
- Gate Nocturno: Empaquetado completo Addressables → Despliegue a Granja Física → Benchmarks PC/Tablet/Móvil + Regresión de Guardado.

**Estándares Obligatorios:**
- Regla "Red Main Bloqueante": si main rompe compilación o Quality Gate, ningún nuevo feature entra hasta su reparación o revert inmediato.
- Todo cambio en archivos de configuración de tienda o eventos pasa validador automático de reglas anti-P2W antes de ser aceptado.

**Métricas:**
- Tiempo medio de señal en PR ≤ 15 minutos; disponibilidad de runners CI ≥ 99.5%.
- Build Verde Diaria garantizada para QA a las 09:00 hora del estudio.

**Riesgos:** Colas largas de CI (> 1 hora) que tientan a los equipos a saltarse validaciones o fusionar lotes gigantes llenos de conflictos.

**Estrategia de Mitigación:** Paralelización en clúster, caché distribuida de librería Unity y ejecución selectiva inteligente por módulo afectado en PR.

**Criterios de Aprobación:**
- 100% de los merges a ramas protegidas auditados por CI sin bypass manual injustificado.

**Ejemplos Prácticos:**
- Un commit de Audio excede en 12 MB el límite de paquete Addressable de arranque móvil; el Quality Gate de CI bloquea el merge automáticamente indicando el clip excedido.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-42 CI/CD, Red Main) · Technical Bible 1.0 (TB-42).

**Referencias Cruzadas:** QA-29, QA-31, QA-32

```text
[PR Abierto] ──▶ [Build + Lint + SAST] ──▶ [Unit + DataManager Anti-P2W] ──▶ [Merge a Main]
                                                                                     │
                                                                                     ▼
[Build QA 09:00] ◀── [Soak + Farm PC/Tablet/Móvil + Perf Gate] ◀── [Empaquetado Nocturno]
```

### QA-31 · Gestión de builds
**Responsable:** Release Manager & DevOps Director

**Objetivos:**
- Asegurar trazabilidad absoluta, determinismo e inmutabilidad desde el código fuente hasta cada binario distribuido internamente o publicado en tiendas.
- Eliminar errores humanos como empaquetar assets de desarrollo, llaves de debug o símbolos perdidos.

**Responsabilidades:**
- DevOps asegura entornos herméticos reproducibles con versiones fijadas de Unity 6 LTS, SDKs de plataformas y herramientas de firma.
- Release Manager cataloga, promueve o revoca artefactos bajo nomenclatura oficial `REL_<VER>_<PLAT>_<BUILD>`.

**Procesos:**
- Promoción de artefacto único ("Build Once, Promote Many"): el mismo paquete compilado y firmado en CI pasa por QA Interno → Staging/PTR → Producción sin recompilar tras certificación.
- Archivado automático de símbolos de depuración (PDB/dSYM/mapping.txt) por cada build generada para decodificar cualquier crash real en campo.

**Estándares Obligatorios:**
- Prohibido distribuir a QA o tiendas builds compiladas en máquinas locales de desarrolladores ("Zero Local Builds").
- Toda build Release desactiva cheats de debug, elimina etiquetas `[TEMP_VO]` y firma con certificados gestionados en HSM/Vault.

**Métricas:**
- 100% de crashes en campo simbolizados automáticamente.
- Tiempo completo de generación + firma de build multiplataforma ≤ 55 minutos.

**Riesgos:** Recompilar manualmente una RC tras pequeña corrección introduciendo discrepancias respecto a lo probado, o perder archivos de símbolos imposibilitando investigar crashes de producción.

**Estrategia de Mitigación:** Firmado estricto únicamente en servidores aislados de Release y bloqueo de subida a tiendas si faltan símbolos en repositorio de crashes.

**Criterios de Aprobación:**
- Manifiesto de artefacto verificando hash SHA-256, símbolos archivados y ausencia de flags de desarrollo.

**Ejemplos Prácticos:**
- Al recibirse un crash iOS desde Ring 1 (Canary 5%), el sistema cruza el UUID binario con los `.dSYM` archivados automáticamente por `REL_1.0.2_IOS_B4910` revelando la línea exacta en 10 segundos.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-27, PR-42, PR-50 REL_) · Technical Bible 1.0.

**Referencias Cruzadas:** QA-30, QA-32, QA-33, QA-34

### QA-32 · Release Management
**Responsable:** Release Manager

**Objetivos:**
- Orquestar cada lanzamiento mayor, expansión, temporada o hotfix mediante un proceso predecible, auditable y libre de improvisación.
- Sincronizar dependencias entre backend, CDNs de Addressables, tiendas PC/Móvil, notas de parche y soporte.

**Responsabilidades:**
- Release Manager preside la reunión de Go/No-Go antes de cada envío o apertura de anillo.
- Production, QA, Backend y Community firman explícitamente sus casillas en el Release Readiness Checklist.

**Procesos:**
- Calendario estándar de releases: Parches Menores/Balanceo planificados quincenalmente; Temporadas cada 12 semanas; Expansiones anuales tras ≥ 14 días en PTR; Hotfixes bajo demanda ante Sev-0/Sev-1.
- Regla de "No Friday Deploys": prohibido lanzar parches no críticos ni cambios de base de datos en viernes o víspera de festivos del estudio.

**Estándares Obligatorios:**
- Ningún release sale sin: (1) Sign-off QA, (2) Plan de Rollback probado en Staging, (3) Notas de versión localizadas listas, (4) Runbook de monitorización abierto.
- Ventanas incompatibles entre cliente y servidor requieren aviso previo en UI y periodo de gracia ordenado cuando aplique.

**Métricas:**
- Tasa de éxito de releases sin hotfix de emergencia en las 72h posteriores ≥ 94%.

**Riesgos:** Desincronización entre tienda móvil aún propagándose en CDN y servidores ya actualizados rechazando conexiones legítimas de jugadores.

**Estrategia de Mitigación:** Soporte de doble versión ("N / N-1 Protocol Compatibility Window") durante las primeras 24h de propagación de tiendas móviles.

**Criterios de Aprobación:**
- Acta oficial Go/No-Go firmada sin votos de veto pendientes.

**Ejemplos Prácticos:**
- Durante el despliegue de la Temporada 2, servidor soporta temporalmente clientes 1.0.x en transición y clientes 1.1.0 mientras Apple y Google completan propagación global sin expulsar a jugadores en sesión.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-26 a PR-32) · MASTER INDEX 1.0 (Control de versiones MAJOR.MINOR).

**Referencias Cruzadas:** QA-28, QA-31, QA-33, QA-34, QA-42

### QA-33 · Despliegues progresivos
**Responsable:** Release Manager & DevOps Director

**Objetivos:**
- Limitar el radio de explosión ("Blast Radius") de cualquier defecto imprevisto mediante liberación gradual por anillos (Ring 0 → Ring 1 → Ring 2 → Ring 3).
- Combinar Feature Flags de servidor, Canary Releases y Phased Rollouts en Apple App Store / Google Play.

**Responsabilidades:**
- DevOps implementa conmutadores dinámicos ("Feature Flags") y enrutamiento Canary en microservicios y CDN.
- Release Manager supervisa las ventanas de observación ("Bake Windows") entre anillos decidiendo promoción, pausa o aborto.

**Procesos:**
- Secuencia obligatoria de anillos según `LIVEOPS_DEPLOYMENT_RINGS`: Ring 0 Interno (24h) → Ring 1 PTR / Canary 5% (48h / 14d exp.) → Ring 2 Regional 25% (24h) → Ring 3 Global 100%.
- Separación entre "Despliegue de Código" (Dark Launch silencioso) y "Activación de Funcionalidad" (encendido progresivo por Feature Flag).

**Estándares Obligatorios:**
- Ningún cambio de arquitectura de red, guardado o economía puede saltar directamente de interno a 100% global sin paso por Canary.
- Cada anillo define métricas numéricas automáticas de aborto antes de iniciarse.

**Métricas:**
- % de incidentes críticos contenidos en Ring 0 o Ring 1 antes de afectar > 5% de jugadores ≥ 90%.

**Riesgos:** Activar una funcionalidad simultáneamente para millones de jugadores y descubrir un crash en un modelo concreto de teléfono o un bucle de base de datos.

**Estrategia de Mitigación:** Pausa instantánea de Phased Release en App Store/Google Play + apagado inmediato de Feature Flag en servidor.

**Criterios de Aprobación:**
- Telemetría en verde sostenida durante todo el Bake Window del anillo anterior antes de ampliar al siguiente.

**Ejemplos Prácticos:**
- Al activar la nueva rotación de eventos en Ring 1 (5%), se detecta un pico de latencia en consultas de inventario en dispositivos iOS antiguos; se pausa inmediatamente antes de tocar el 95% restante.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-30 Dark Launch) · Technical Bible 1.0 (Telemetry & Feature Flags).

**Referencias Cruzadas:** QA-31, QA-32, QA-34, QA-35

```text
[Ring 0: Estudio <0.1%] ──(24h OK)──▶ [Ring 1: PTR / Canary 5%] ──(48h OK)──▶ [Ring 2: Regional 25%] ──(24h OK)──▶ [Ring 3: Global 100%]
          │                                     │                                     │
          └────────────── Auto-Abort / Feature Flag Off / Kill Switch ────────────────┘
```

### QA-34 · Rollback y recuperación
**Responsable:** DevOps Director & Release Manager

**Objetivos:**
- Asegurar que cada despliegue en servidor, configuración remota, catálogo económico o actualización de cliente pueda revertirse limpia y rápidamente sin corromper datos escritos durante el intervalo defectuoso.
- Practicar el rollback rutinariamente antes de necesitarlo en crisis reales.

**Responsabilidades:**
- DevOps garantiza despliegues Blue/Green o versiones inmutables de contenedores con conmutación en < 3 minutos.
- Backend Lead exige migraciones de base de datos estrictamente retrocompatibles ("Expand-and-Contract Pattern") para poder bajar versión de aplicación sin perder esquema.

**Procesos:**
- Clasificación de reversión en 3 niveles: (1) Kill Switch de Feature Flag/Economía (< 15 seg), (2) Rollback de Servidor/CDN Blue-Green (< 5 min), (3) Cliente Móvil/PC ("Forward Rollback / Emergency Patch + Bloqueo de tienda phased").
- Prueba obligatoria de ejecución de rollback completo en Staging como parte del cierre de cada expansión anual.

**Estándares Obligatorios:**
- Prohibido desplegar cambios destructivos de esquema de base de datos ("DROP COLUMN" directo) en el mismo despliegue que introduce código nuevo.
- Todo Kill Switch probado en Staging antes de subir a producción.

**Métricas:**
- Tiempo objetivo de reversión de configuración/feature: ≤ 30 segundos.
- Tiempo objetivo de reversión de microservicio Blue/Green: ≤ 5 minutos.

**Riesgos:** Intentar revertir un servidor tras haber escrito registros con formato incompatible nuevo, bloqueando el arranque de la versión anterior y forzando caída extendida.

**Estrategia de Mitigación:** Patrón obligatorio Expand-and-Contract en dos despliegues separados + snapshots previos verificados.

**Criterios de Aprobación:**
- Simulacro de rollback exitoso adjunto a cada Release Ticket mayor.

**Ejemplos Prácticos:**
- Un bug en la tasa de recompensas de Navidad rompe límites tras Ring 1; en 20 segundos Live Ops acciona el Kill Switch del evento manteniendo el juego estable mientras se prepara corrección.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-29 Kill Switch) · Technical Bible 1.0 (Persistencia y versión de esquema).

**Referencias Cruzadas:** QA-21, QA-32, QA-33, QA-40, QA-45, QA-50

## Parte IV — Observabilidad, KPIs, Eventos, Temporadas, Crisis y Soporte (Capítulos 35–43)

### QA-35 · Monitorización en tiempo real
**Responsable:** DevOps Director & Online Services Director

**Objetivos:**
- Disponer de visibilidad instantánea en tiempo real de salud de infraestructura, latencias de red, tasas de error cliente/servidor, economía viva y audio SFU.
- Detectar anomalías antes de que el jugador tenga que abrir un ticket de soporte.

**Responsabilidades:**
- DevOps opera la pila unificada de métricas, logs estructurados, trazas distribuidas e ingestión de crashes simbolizados.
- Guardias 24/7 responden a alertas automáticas clasificadas en Avisos (Warning) y Páginas Críticas (Page Sev-0/Sev-1).

**Procesos:**
- Cuadros de mando en vivo por capa: Infraestructura Cloud → Microservicios/DB → Voz SFU → Salud de Cliente (PC/Tablet/Móvil) → Economía CR/FL y Mercado Global.
- Sondas sintéticas externas ("Heartbeat Probes") simulando login, guardado y consulta de tienda cada 60 segundos desde múltiples regiones.

**Estándares Obligatorios:**
- Alertas diseñadas exclusivamente sobre síntomas accionables con Runbook enlazado ("Zero Alert Fatigue").
- Retención de trazas calientes y logs forenses económicos conforme a políticas de seguridad y auditoría.

**Métricas:**
- Latencia de ingestión de métricas y alertas ≤ 30 segundos.
- MTTD < 5 minutos en incidentes Sev-0/Sev-1.

**Riesgos:** Ceguera ante fallos silenciosos en plataformas móviles concretas o saturación por alertas ruidosas que el equipo termina ignorando.

**Estrategia de Mitigación:** Revisión quincenal de ruido de alertas eliminando falsos positivos y segmentación estricta por plataforma/versión.

**Criterios de Aprobación:**
- Todos los 20 sistemas conectados en producción y servicios online cubiertos por paneles de salud antes de PTR.

**Ejemplos Prácticos:**
- Un panel detecta en 90 segundos que los usuarios Android 14 de España sufren aumento de latencia de guardado tras despliegue CDN, permitiendo desviar tráfico antes de impacto masivo.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Observabilidad/EventBus) · Production Bible 1.0 (PR-28).

**Referencias Cruzadas:** QA-33, QA-36, QA-37, QA-40, QA-41

### QA-36 · Telemetría y analítica
**Responsable:** Head of Player Experience & Data Engineering Lead

**Objetivos:**
- Recolectar telemetría anónima y ética de estabilidad, balanceo de juego, progresión de misiones, economía y uso de plataformas para guiar decisiones objetivas.
- Cumplir rigurosamente GDPR/privacidad sin recoger datos innecesarios ni sobrecargar red/batería móvil.

**Responsabilidades:**
- Data Engineering define esquemas versionados de eventos de telemetría con validación en origen y deduplicación.
- QA & Live Ops validan que cada nueva temporada o evento emite sus eventos analíticos correctos antes de salir de Staging.

**Procesos:**
- Envío por lotes comprimidos en segundo plano con respaldo local mínimo y descarte elegante si el usuario opta por privacidad estricta en analítica no esencial.
- Auditoría de privacidad ("Privacy by Design") asegurando ausencia total de PII crudo en tablas analíticas.

**Estándares Obligatorios:**
- La telemetría jamás puede bloquear el hilo principal ni consumir > 1% del presupuesto de CPU o ancho de banda en móvil.
- Esquema obligatorio en cada evento: `eventId`, `schemaVer`, `sessionId`, `platform`, `buildId`, `region`, `timestampUTC`.

**Métricas:**
- Pérdida de eventos válidos en transporte < 0.5%; cumplimiento privacidad = 100%.

**Riesgos:** Capturar eventos rotos tras un parche que distorsionan datos de abandono en misiones o economía durante semanas.

**Estrategia de Mitigación:** Contrato tipado de telemetría verificado en CI + validación manual de dashboard en Ring 0.

**Criterios de Aprobación:**
- Esquema analítico validado por Privacidad/Legal y verificado en Ring 0 antes de Ring 1.

**Ejemplos Prácticos:**
- Al observar que el 18% de jugadores en Tablet abandona en M-12 por dificultad de navegación nocturna sin linterna clara, Diseño y QA ajustan balizas y lo validan en el siguiente parche.

**Integración con Biblias Aprobadas:** Game Design Bible 1.0 (Equilibrio/KPIs) · Technical Bible 1.0 (Presupuesto Red/CPU).

**Referencias Cruzadas:** QA-15, QA-28, QA-35, QA-37, QA-39

### QA-37 · KPIs y métricas de calidad
**Responsable:** Executive QA Director & Live Operations Director

**Objetivos:**
- Establecer el cuadro de mando oficial de indicadores reales de calidad técnica y salud de servicio en vivo evitando métricas vanidosas.
- Alinear ingeniería, producción, soporte y Live Ops bajo las mismas definiciones matemáticas de éxito.

**Responsabilidades:**
- Executive QA Director consolida el informe semanal de Calidad Técnica y Experiencia.
- Live Operations Director consolida la salud económica, participación en eventos y estabilidad post-parche.

**Procesos:**
- Medición continua de: Crash-Free Sessions/Users (PC ≥ 99.7%, Tablet/Móvil ≥ 99.5%), ANR Rate Android (< 0.25%), Frame Drops p95, Save Error Rate (0%), Latencia p95, MTTD, MTTR, Tasa de Reapertura de Bugs (< 5%), Escaped Defect Rate (< 2%) y CSAT de Soporte.
- Revisión quincenal entre Dirección de Estudio, QA, Ingeniería y Live Ops activando acciones correctivas si cualquier KPI cae en zona ámbar 2 semanas seguidas.

**Estándares Obligatorios:**
- Cada KPI publicado muestra su fuente real de datos, ventana temporal y desglose por plataforma.
- Prohibido maquillar medias agregando datos de escritorio sobre móviles para ocultar degradaciones.

**Métricas:**
- Disponibilidad ≥ 99.90% · Crash-Free PC ≥ 99.7% · Crash-Free Móvil ≥ 99.5% · ANR < 0.25% · Inflación neta de CR dentro de banda objetivo.

**Riesgos:** Optimizar a ciegas un número aislado perjudicando la experiencia real (ej. cerrar tickets rápido bajando calidad o limitar sesiones para subir Crash-Free).

**Estrategia de Mitigación:** KPIs pareados ("Counter-Metrics"): velocidad siempre medida junto a CSAT, reaperturas y retención saludable D7/D30.

**Criterios de Aprobación:**
- Cuadro de mando vivo conectado a telemetría real antes de GATE-05 PTR.

**Ejemplos Prácticos:**
- Si el KPI de FPS móvil baja de 30 a 26 en Puerto Bahía tras Temporada 3, QA activa bandera roja congelando nuevos cosméticos pesados hasta optimizar.

**Integración con Biblias Aprobadas:** Game Design Bible 1.0 (GDB-43 KPIs) · Technical Bible 1.0 (TB-30) · Production Bible 1.0.

**Referencias Cruzadas:** QA-03, QA-35, QA-36, QA-47

### QA-38 · Gestión de eventos en vivo
**Responsable:** Live Operations Director & Events QA Lead

**Objetivos:**
- Ejecutar impecablemente los 8 Eventos Mundiales anuales (Temporal de Levante, Festival del Puerto, Operación Gibraltar, Carnaval de Nueva Ceuta, Halloween, Navidad, Año Nuevo y Aniversario) con transiciones limpias de entrada, pico y cierre.
- Asegurar que ningún evento rompa servidores, economía CR/FL ni la atmósfera canónica del Estrecho.

**Responsabilidades:**
- Live Ops Producer configura calendarios UTC, recompensas gratuitas/cosméticas y reglas de activación en Staging.
- Events QA prueba el ciclo completo acelerado (Pre-evento → Activo → Fin → Liquidación de recompensas) con reloj simulado antes de cada lanzamiento.

**Procesos:**
- Ensayo "Time-Travel Test" en Staging simulando T-10 min, T+0 activación, T+mitad con cambio de clima y T+fin comprobando entrega idempotente de recompensas y limpieza de props temporales.
- Regla Dark Launch: todos los assets de evento viajan inactivos en la actualización previa para evitar descargas masivas el minuto de apertura.

**Estándares Obligatorios:**
- Todo evento mundial posee un Kill Switch individual y degradación segura sin afectar misiones principales ni guardado.
- Prohibido requerir pagos para acceder a recompensas funcionales de cualquier evento mundial.

**Métricas:**
- Activación puntual 100% · Cero exploits de repetición de recompensa · Crash-Free durante evento ≥ 99.5%.

**Riesgos:** Fallo de transición UTC dejando recompensas sin entregar o manteniendo obstáculos temporales bloqueando puertos tras finalizar el evento.

**Estrategia de Mitigación:** Checklist obligatorio pre-evento 72h antes + guardia reforzada en ventana de apertura T-30m a T+4h.

**Criterios de Aprobación:**
- Sign-off de ensayo Time-Travel completo en Staging para PC, Tablet y Móvil.

**Ejemplos Prácticos:**
- Antes de Operación Gibraltar, QA simula en Staging el encendido de convoyes, cambios en 144.8 MHz y cierre limpio devolviendo las rutas normales sin misiones colgadas en el diario.

**Integración con Biblias Aprobadas:** Live Operations v1.2.5 (8 Eventos) · Narrative Bible 1.0 · Sonic Identity Manual 1.0 (Eventos).

**Referencias Cruzadas:** QA-05, QA-33, QA-39, QA-40, QA-42

### QA-39 · Gestión de temporadas
**Responsable:** Live Operations Director & Economy QA Lead

**Objetivos:**
- Operar sin fricciones la cadencia de temporadas de 12 semanas y el Pase del Estrecho de 100 niveles (rama gratuita con CR/FL + rama cosmética premium + misiones semanales).
- Garantizar transiciones limpias entre Temporada N y Temporada N+1 protegiendo experiencia, niveles obtenidos y recompensas pendientes de reclamar.

**Responsabilidades:**
- Economy QA verifica curvas de XP semanal, topes diarios anti-fatiga, reclamación automática al cierre de temporada y paridad estática absoluta de todo cosmético.
- Store & Pass Operations auditan la rotación de las 10 categorías oficiales de tienda evitando precios rotos o duplicados.

**Procesos:**
- Congelación y auditoría de tabla de 100 niveles 3 semanas antes del cierre de temporada anterior.
- Ventana de liquidación automática ("Grace Claim") al expirar temporada enviando por correo interno las recompensas ya ganadas pero no pulsadas.

**Estándares Obligatorios:**
- Prohibido que cualquier nivel del Pase del Estrecho otorgue armas con mejor daño, armaduras superiores o vehículos más rápidos.
- Las misiones semanales jamás deben depender de contenido inaccesible o roto en una plataforma concreta.

**Métricas:**
- Tasa de errores en entrega de recompensas del Pase = 0% · Validación anti-P2W = 100%.

**Riesgos:** Reinicio de temporada que borra XP pendiente por latencia de cierre o introduce misiones semanales imposibles de completar.

**Estrategia de Mitigación:** Pruebas automatizadas de los 100 niveles + verificación de completabilidad de todas las misiones semanales en PTR.

**Criterios de Aprobación:**
- Auditoría completa de 100 niveles, tienda de temporada y transición limpia aprobada por Economy QA y Live Ops Director.

**Ejemplos Prácticos:**
- Si un jugador alcanza el nivel 78 el último minuto antes del cambio de temporada, el job de cierre liquida su recompensa pendiente de manera idempotente al iniciar la nueva sesión.

**Integración con Biblias Aprobadas:** Live Operations v1.2.5 (Pase 100 niveles, Tienda 10 categorías) · Game Design Bible 1.0.

**Referencias Cruzadas:** QA-27, QA-29, QA-38, QA-42, QA-43

### QA-40 · Gestión de incidencias críticas
**Responsable:** On-Call Incident Commander & DevOps Director

**Objetivos:**
- Estandarizar la respuesta disciplinada bajo presión ante crisis Sev-0/Sev-1 priorizando primero restaurar la estabilidad y proteger datos/economía antes de depurar la causa raíz.
- Convertir cada incidente grave en aprendizaje permanente sin caza de culpables.

**Responsabilidades:**
- Comandante de Incidentes (IC) coordina sala de crisis ("War Room"), asigna tareas y toma decisiones de rollback o Kill Switch.
- Comunicaciones/Comunidad Lead emite partes regulares acordados cada 15–30 min sin prometer plazos no verificados.
- Scribe registra cronología exacta con marcas de tiempo UTC para el post-mortem.

**Procesos:**
- Protocolo en 5 fases: Detección & Declaración → Contención Inmediata (Kill Switch/Rollback) → Diagnóstico y Mitigación → Verificación de Salud → Post-Mortem Blameless en ≤ 48 horas.
- Ejecución directa de los playbooks `INCIDENT_RESPONSE_PLAYBOOKS` (PB-SEV0-ECON, PB-SEV0-AUTH, PB-SEV1-CRASH, PB-SEV1-VOICE, PB-SEV2-EVENT).

**Estándares Obligatorios:**
- Todo incidente Sev-0 exige documento post-mortem formal publicado internamente en ≤ 48h con al menos 2 acciones preventivas asignadas con fecha.
- Prohibido realizar cambios improvisados directamente sobre producción sin registro y verificación.

**Métricas:**
- MTTD ≤ 5 min · MTTR ≤ 45 min · 100% cumplimiento de post-mortems en ≤ 48h.

**Riesgos:** Pánico descoordinado con varios ingenieros aplicando parches simultáneos sobre producción agravando la caída o perdiendo evidencias forenses.

**Estrategia de Mitigación:** Canal único de War Room, rol único de Comandante de Incidentes y acceso break-glass auditado.

**Criterios de Aprobación:**
- Simulacros trimestrales de respuesta a incidentes ejecutados y cronometrados con éxito.

**Ejemplos Prácticos:**
- Se detecta un exploit de trueque en Nueva Ceuta: en 4 min el IC acciona el Kill Switch P2P, preserva logs de BD, Comunidad publica aviso honesto y tras parche se devuelve el comercio sin pérdida de cuentas legítimas.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-18, PR-29) · QA Playbooks (PB-SEV0/1/2).

**Referencias Cruzadas:** QA-06, QA-34, QA-35, QA-42, QA-44, QA-45

```text
[Alerta / Reporte] ──(≤5m)──▶ [Declarar Sev + IC] ──▶ [Kill Switch / Rollback] ──▶ [Comms Públicas]
                                                                │                          │
                                                                ▼                          ▼
                                                     [Salud Restaurada] ──(≤48h)──▶ [Post-Mortem + Test Permanente]
```

### QA-41 · Gestión de servidores y mantenimiento
**Responsable:** Online Services Director & DevOps Director

**Objetivos:**
- Operar parches de sistema operativo, base de datos, certificados, rotaciones de flota y mantenimientos programados preferentemente sin tiempo de inactividad ("Zero-Downtime Maintenance").
- Cuando sea inevitable detener servicio, minimizar duración, horario de impacto y riesgos de pérdida de progreso.

**Responsabilidades:**
- DevOps programa actualizaciones continuas ("Rolling Upgrades") y drenado ordenado de partidas.
- Online Services anuncia mantenimientos con ≥ 48h de antelación en redes y ≥ 2h dentro del HUD y radio 144.8 MHz.

**Procesos:**
- Drenado amable ("Graceful Drain"): 30 min antes se bloquea entrada a nuevas instancias/incursiones largas, se fuerza guardado atómico de seguridad cada 60 s y se avisa en T-15m, T-5m y T-1m.
- Verificación de integridad ("Smoke Check Post-Mantenimiento") por QA antes de abrir compuertas al público general.

**Estándares Obligatorios:**
- Ventanas de mantenimiento fuera de horas pico de Europa/América salvo emergencia Sev-0.
- Prohibido apagar nodos con sesiones activas sin completar antes el protocolo de vaciado y guardado atómico.

**Métricas:**
- ≥ 90% de mantenimientos mensuales completados con cero downtime visible.
- Desviación de tiempo en ventanas programadas ≤ 10%.

**Riesgos:** Cortar abruptamente nodos dejando inventarios sin confirmar o prolongar horas un mantenimiento por migraciones lentas no ensayadas.

**Estrategia de Mitigación:** Ensayo cronometrado obligatorio de scripts de mantenimiento en Staging con volumen similar a producción.

**Criterios de Aprobación:**
- Runbook SOP-02 verificado antes de cada ventana planificada.

**Ejemplos Prácticos:**
- Mantenimiento trimestral de índices de Mercado Global ejecutado en rolling replica blue/green durante hora valle con aviso preventivo sin interrumpir exploración ni combate.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Red/Persistencia) · SOP-02.

**Referencias Cruzadas:** QA-21, QA-32, QA-34, QA-35, QA-45, QA-50

### QA-42 · Comunicación con la comunidad
**Responsable:** Community Management Lead & Head of Player Experience

**Objetivos:**
- Mantener una comunicación veraz, serena, transparente y útil con la comunidad durante lanzamientos, PTR, notas de parche y crisis operativas.
- Capturar tempranamente el pulso comunitario ("Known Issues & Player Sentiment") como señal de alerta temprana para QA.

**Responsabilidades:**
- Community Management redacta notas de parche claras basadas en changelog verificado, gestiona el portal público de Estado del Servicio y modera canales oficiales.
- QA & Release validan cada nota técnica de parche evitando prometer correcciones que no entraron en el build final.

**Procesos:**
- Mantenimiento del Tablero Público de "Problemas Conocidos" actualizado tras cada Triage relevante.
- Bucle bidireccional: moderadores recopilan reportes comunitarios con formato estructurado y los envían directamente a Triage QA.

**Estándares Obligatorios:**
- Prohibido ocultar fallos reales de servicio o usar excusas vagas; siempre informar hecho confirmado, impacto y siguiente hora de actualización.
- Notas de versión publicadas simultáneamente en los idiomas oficiales principales al abrirse Ring 3.

**Métricas:**
- Tiempo de primer comunicado oficial ante incidencia Sev-0/Sev-1 ≤ 15 minutos.
- Precisión verificada de notas de parche = 100%.

**Riesgos:** Silencio informativo durante una caída ("Information Vacuum") que multiplica frustración, rumores y tickets duplicados.

**Estrategia de Mitigación:** Plantillas pre-aprobadas multilingües de comunicación rápida y presencia directa del Community Lead en el War Room.

**Criterios de Aprobación:**
- Flujo coordinado entre War Room y canales públicos probado antes de Lanzamiento.

**Ejemplos Prácticos:**
- Publicación transparente explicando por qué se desactivó temporalmente el Mercado Global 40 minutos tras detectar anomalía, detallando la devolución íntegra de tasas pendientes.

**Integración con Biblias Aprobadas:** Live Operations v1.2.5 · Narrative Bible 1.0 (Tono del estudio).

**Referencias Cruzadas:** QA-32, QA-38, QA-40, QA-43

### QA-43 · Atención al jugador
**Responsable:** Head of Player Experience & Customer Support Lead

**Objetivos:**
- Resolver tickets de jugadores con empatía, rigor técnico, trazabilidad y herramientas seguras de verificación de registros.
- Proteger la equidad: restaurar ítems o divisas perdidas por fallo técnico comprobado sin abrir puertas a ingeniería social ni abusos.

**Responsabilidades:**
- Customer Support atiende incidencias de cuenta, compras de Faros/Ediciones, reportes de acoso/trampas y recuperación de progreso.
- Backend Tools proporciona consola auditada ("Read-Only First + Audited Grant") donde cada compensación exige motivo y ticket enlazado.

**Procesos:**
- Clasificación automática de tickets por urgencia: Pérdida de acceso / Pago fallido → Prioridad Alta; Bug de misión / Reporte abuso → Prioridad Media; Consultas → Estándar.
- Escalamiento directo a QA cuando 5 o más tickets independientes describen el mismo bug nuevo no catalogado ("Spike Escalation").

**Estándares Obligatorios:**
- SLA primera respuesta < 4 horas en incidencias de compra/cuenta y < 24 horas en soporte general.
- Toda acción de soporte sobre inventario o monedas queda firmada en registro inmutable auditado mensualmente.

**Métricas:**
- CSAT de Atención al Jugador ≥ 88% · First Contact Resolution ≥ 72%.

**Riesgos:** Agentes sin visibilidad de logs de inventario rechazando casos legítimos o concediendo compensaciones sin control que dañan la economía.

**Estrategia de Mitigación:** Consola forense con línea temporal de transacciones CR/FL e inventario + topes de concesión con doble firma para importes altos.

**Criterios de Aprobación:**
- Herramientas de soporte probadas de extremo a extremo contra cuentas reales de Staging antes de GATE-08.

**Ejemplos Prácticos:**
- Un jugador en Móvil sufre corte eléctrico al cobrar una venta válida en Mercado Global: Soporte consulta el log transaccional inmutable, confirma débito/crédito pendiente y ejecuta restauración idempotente.

**Integración con Biblias Aprobadas:** Live Operations v1.2.5 (Compensación justa) · SOP-06.

**Referencias Cruzadas:** QA-21, QA-27, QA-39, QA-42, QA-50

## Parte V — Contingencia, Recuperación ante Desastres, 5 Años y Auditorías (Capítulos 44–47)

### QA-44 · Planes de contingencia
**Responsable:** DevOps Director & Live Operations Director

**Objetivos:**
- Preparar respuestas degradadas limpias cuando fallen componentes no nucleares o dependencias externas (pasarelas de pago de tienda, CDN secundario, voz SFU o telemetría).
- Evitar que un fallo periférico tumbe la experiencia completa de supervivencia del jugador.

**Responsabilidades:**
- Engineering & DevOps implementan interruptores de circuito ("Circuit Breakers") y modos de degradación elegante ("Graceful Degradation").
- QA prueba explícitamente el juego en modo degradado desactivando uno a uno los servicios secundarios.

**Procesos:**
- Matriz de Contingencia: Si cae Telemetría → buffer/descarte silencioso sin impactar juego; Si cae Voz SFU → mantiene texto rápido + radio 144.8 MHz local; Si cae Mercado Global → modo aventura/campaña local/co-op sigue 100% operativo; Si cae CDN primario → failover automático a espejo CDN.
- Revisión trimestral de puntos únicos de fallo ("SPOF Review").

**Estándares Obligatorios:**
- El modo un jugador y la persistencia local atómica jamás deben bloquearse por indisponibilidad de la tienda cosmética o servicio analítico.
- Todo proveedor tercero crítico tiene mecanismo de fallback o circuito abierto configurado.

**Métricas:**
- 100% de los modos degradados verificados en pruebas de aislamiento antes de Lanzamiento.

**Riesgos:** Un timeout infinito hacia un endpoint menor de noticias o tienda bloquea la pantalla de carga inicial para todo el mundo.

**Estrategia de Mitigación:** Timeouts estrictos cortos (≤ 3 s) con caché local válida y pruebas de "Blackhole Network Dependency" en QA.

**Criterios de Aprobación:**
- Superación de la batería de pruebas de corte aislado de dependencias en Staging.

**Ejemplos Prácticos:**
- Si el servicio externo de validación de tienda presenta latencia anómala el día de Navidad, el botón de tienda muestra aviso claro de mantenimiento mientras 100% de servidores de mundo abierto y evento siguen estables.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Resiliencia/Desacoplamiento) · QA Playbooks.

**Referencias Cruzadas:** QA-16, QA-34, QA-40, QA-45

### QA-45 · Recuperación ante desastres
**Responsable:** DevOps Director & Online Services Director

**Objetivos:**
- Definir objetivos estrictos de RTO (Recovery Time Objective) y RPO (Recovery Point Objective) frente a desastres mayores: caída de región cloud completa, corrupción catastrófica de base de datos o incidente grave de seguridad.
- Garantizar copias de seguridad inmutables, cifradas y georreplicadas verificadas mediante restauraciones reales.

**Responsabilidades:**
- DevOps administra backups automáticos multi-región con bloqueo inmutable anti-ransomware y scripts declarativos (IaC) para reconstruir clústeres.
- Backend & Persistence QA ejecutan restauraciones reales trimestrales validando integridad de cuentas e inventarios.

**Procesos:**
- Objetivos DRP oficiales: RPO ≤ 5 minutos en bases de datos transaccionales (WAL/PITR continuo) y RTO ≤ 2 horas ante pérdida total de región primaria.
- Simulacros semestrales de pérdida de región ("Region Evacuation Drill") ejecutando recuperación de entorno completo desde cero.

**Estándares Obligatorios:**
- Una copia de seguridad no probada mediante restauración real se considera inexistente.
- Almacenamiento de respaldos aislado bajo credenciales separadas de producción.

**Métricas:**
- RPO medido en simulacro ≤ 5 minutos · RTO medido ≤ 120 minutos · Éxito de verificación de checksum post-restore = 100%.

**Riesgos:** Descubrir durante una crisis real que las copias están corruptas, incompletas o que reconstruir infraestructura manualmente lleva 3 días.

**Estrategia de Mitigación:** Infraestructura como Código (Terraform/Kubernetes declarativo) + pruebas automáticas semanales de restore en sandbox.

**Criterios de Aprobación:**
- Certificado semestral de Simulacro DRP firmado por DevOps Director y Executive QA Director.

**Ejemplos Prácticos:**
- Simulacro anual desconectando región europea primaria: el pipeline IaC levanta réplica limpia con logs de los últimos 3 minutos, verificando 100% de integridad en cuentas de prueba.

**Integración con Biblias Aprobadas:** Technical Bible 1.0 (Persistencia y seguridad) · QA-21 · QA-44.

**Referencias Cruzadas:** QA-21, QA-34, QA-40, QA-44, QA-47

### QA-46 · Evolución de QA durante cinco años de Live Operations
**Responsable:** Executive QA Director & Live Operations Director

**Objetivos:**
- Escalar la arquitectura de pruebas, matrices de dispositivos y operación viva desde Año 0 hasta Año 5 abarcando las 4 expansiones mayores (Gibraltar, Aeropuerto, Islas, Tánger) sin explosión exponencial de costes ni tiempos de regresión.
- Adaptar el laboratorio móvil y PC año tras año conforme envejece el hardware base y evolucionan los sistemas operativos.

**Responsabilidades:**
- Executive QA Director ejecuta plan anual de renovación de granja de dispositivos y jubilación limpia de hardware obsoleto con aviso de 6 meses.
- Quality Engineering refina suites modulares por expansión evitando que la regresión total pase de 48h a 2 semanas en Año 4.

**Procesos:**
- Estrategia de Regresión Modular: núcleo invariable + módulos por expansión + pruebas de interfaz cruzada entre expansiones.
- Año 4: Ciclo dedicado de auditoría profunda de deuda de pruebas, limpieza de casos obsoletos y saneamiento de herramientas coincidiendo con la ventana técnica de PE-PR-1.0.

**Estándares Obligatorios:**
- Toda expansión anual pasa obligatoriamente 14 días previos en PTR con estrés y compatibilidad antes de abrirse en producción.
- La suite completa nocturna en CI nunca puede superar la ventana nocturna operativa de 6 horas.

**Métricas:**
- Tiempo de certificación de parche ordinario mantenido ≤ 3 días durante los 5 años.
- Cobertura automatizada progresiva: 65% Año 0 → 75% Año 2 → 85% Año 4–5.

**Riesgos:** En Año 3–4, el volumen acumulado de misiones, cosméticos y regiones hace inmanejable la verificación manual provocando regresiones constantes en expansiones nuevas.

**Estrategia de Mitigación:** Inversión sostenida en bots exploradores, validación automática de Addressables por sector y limpieza anual de matrices.

**Criterios de Aprobación:**
- Plan Anual de Capacidad y Granja QA aprobado cada Q4 junto a Producción (PR-48).

**Ejemplos Prácticos:**
- Al llegar Año 3 (Las Islas del Estrecho), QA retira smartphones obsoletos sin soporte OS oficial siguiendo aviso público de 6 meses e incorpora suites automatizadas de física naval combinada con clima Beaufort.

**Integración con Biblias Aprobadas:** Production Bible 1.0 (PR-48 Evolución 5 años) · Live Operations v1.2.5.

**Referencias Cruzadas:** QA-01, QA-04, QA-14, QA-29, QA-47

```text
AÑO 0 (BASE 1.0) ──▶ AÑO 1 (GIBRALTAR) ──▶ AÑO 2 (AEROPUERTO) ──▶ AÑO 3 (LAS ISLAS) ──▶ AÑO 4 (SANEAMIENTO) ──▶ AÑO 5 (TÁNGER)
 Auto: 65%            PTR 14d + Subterr.    Telemetría Radar       Física Naval Bot     Limpieza Suite+Lab      Transición 6–10
```

### QA-47 · Auditorías internas de calidad
**Responsable:** Executive QA Director & Comité de Revisión de Biblias

**Objetivos:**
- Verificar objetivamente cada trimestre que los procesos de QA, Live Ops, Seguridad, Accesibilidad, Anti-P2W y Cumplimiento Documental se cumplen en la práctica real y no solo en el papel.
- Detectar derivas silenciosas frente a PE-MI-1.0 y las Biblias 1–6.

**Responsabilidades:**
- Equipo Auditor Interno (QA Director, Technical Producer, Security Lead, Accessibility Lead) inspecciona por muestreo commits, tickets cerrados, configuraciones de tienda, logs de soporte y simulacros.
- Comité de Revisión de Biblias recibe informe semestral con hallazgos y acciones correctivas obligatorias.

**Procesos:**
- Auditoría Trimestral en 5 frentes: (1) Muestreo aleatorio de 30 bugs cerrados verificando reproducción/evidencia, (2) Auditoría 100% de tienda/Pase anti-P2W, (3) Revisión de accesibilidad/subtítulos, (4) Inspección de permisos y secretos CI/CD, (5) Verificación de adherencia a SOPs y Rollbacks.
- Emisión de Índice de Conformidad con acciones correctivas vinculantes para el siguiente trimestre.

**Estándares Obligatorios:**
- Cualquier violación detectada de la promesa anti-P2W o seguridad de datos se trata como hallazgo Sev-0 inmediato.
- Prohibido maquillar resultados de auditoría; los hallazgos son anónimos por equipo cuando evalúan procesos.

**Métricas:**
- Cumplimiento anti-P2W = 100% · Cierre de no conformidades mayores ≤ 15 días.

**Riesgos:** Degradación gradual de rigor en verificación ("Normalization of Deviance") tras meses de operación tranquila.

**Estrategia de Mitigación:** Auditoría cruzada rotativa incluyendo pares externos al squad inspeccionado.

**Criterios de Aprobación:**
- Acta trimestral de auditoría archivada y trazada en Comité de Revisión.

**Ejemplos Prácticos:**
- Una auditoría detecta que dos skins de armas introducidas en evento menor alteraban ligeramente el tiempo de apuntado por error de prefab; se revierte al instante en servidor y se añade regla automática de comprobación en CI.

**Integración con Biblias Aprobadas:** MASTER INDEX 1.0 (Comité de Revisión de Biblias) · Todas las Biblias 1–6.

**Referencias Cruzadas:** QA-02, QA-10, QA-27, QA-45, QA-48

## Parte VI — ADRs, Trazabilidad, Glosario Oficial y Apéndices SOP (Capítulos 48–50)

### QA-48 · Registro de decisiones (ADR), matriz de trazabilidad y relación con todas las Biblias
**Responsable:** Executive QA Director & Comité de Revisión de Biblias

**Objetivos:**
- Formalizar las 8 decisiones vinculantes de QA y Live Operations (`ADR-QA-001` a `ADR-QA-008`) y asegurar trazabilidad total frente a MASTER INDEX 1.0 (Precedencia #7).
- Garantizar que ninguna regla de verificación o operación en vivo contradiga las Biblias 1–6 ni duplique sus competencias.

**Responsabilidades:**
- Executive QA Director y Live Operations Director mantienen actualizado el registro ADR-QA ante cada cambio mayor de plataforma o infraestructura.
- Comité de Revisión de Biblias ratifica cualquier excepción de Gate o cambio de umbral de calidad.

**Procesos:**
- Mapeo bidireccional continuo: cada capítulo de GDB/TB/AB/NB/AU/SIM/PR que introduce un requisito verificable queda enlazado a suites `TC_` / `AUTO_` y criterios de `PE-QA-1.0`.
- Evaluación obligatoria de impacto en QA antes de aprobar cualquier nueva entrada en las Biblias superiores.

**Estándares Obligatorios:**
- Respeto estricto al Orden de Precedencia 1→8: QA ejerce veto técnico de certificación si no se cumplen umbrales de calidad aprobados en las Biblias 1–6, sin reescribir su contenido creativo ni técnico.
- Ningún ADR-QA puede relajarse unilateralmente durante la recta final de un hito.

**Métricas:**
- 100% de requisitos críticos de las 7 Biblias hermanas trazados a pruebas verificables.
- 0 contradicciones normativas abiertas en auditoría del Comité.

**Riesgos:** Desajuste entre nuevos sistemas de diseño/técnica y falta de cobertura de certificación o observabilidad en Live Ops.

**Estrategia de Mitigación:** Presencia obligatoria de Executive QA Director y Live Ops Director en todo dictamen del Comité de Revisión de Biblias.

**Criterios de Aprobación:**
- Registro ADR-QA completo y matriz cruzada con todas las Biblias firmada en Comité.

**Ejemplos Prácticos:**
- Cuando Sonic Identity Manual 1.0 define la prueba de escucha ciega de 5 minutos y Audio Bible fija 8 canales máximos en móvil, PE-QA-1.0 traduce ambos en criterios objetivos de QA-20 y QA-25 sin redefinir timbres ni mezcla.

**Integración con Biblias Aprobadas:** MASTER INDEX 1.0 (PE-MI-1.0, Precedencia #7) · GDB · TB · AB · NB · AU · SIM · PR · Live Ops v1.2.5.

**Referencias Cruzadas:** QA-01, QA-47, QA-49, QA-50

```text
MASTER INDEX 1.0 (PE-MI-1.0)
                                │
    ┌──────────┬──────────┬─────┴────┬──────────┬──────────┐
    ▼          ▼          ▼          ▼          ▼          ▼
  [1]GDB    [2]TB      [3]AB      [4]NB     [5]AU/SIM   [6]PR
    └──────────┴──────────┴─────┬────┴──────────┴──────────┘
                                ▼
           [7] QA & LIVE OPERATIONS BIBLE 1.0 (PE-QA-1.0)
     (Verifica · Bloquea Sev-0 · Certifica · Opera 24/7 · Recupera)
```

### QA-49 · Glosario oficial de QA y Live Operations
**Responsable:** QA Operations Lead & Documentation Lead

**Objetivos:**
- Unificar el vocabulario técnico de aseguramiento de calidad, automatización, releases, telemetría y gestión de crisis entre los 11 departamentos gobernados.
- Evitar ambigüedades operativas entre estudios internos, soporte al jugador, DevOps y certificadores externos.

**Responsabilidades:**
- QA Operations Lead actualiza el glosario ante la adopción de nuevas prácticas de ingeniería de fiabilidad o cambios de políticas de plataformas.
- Todos los Leads exigen el uso exacto de estos términos en incidentes `INC_`, casos `TC_`, planes `ROLL_` y actas Go/No-Go.

**Procesos:**
- Integración obligatoria del glosario en el programa de onboarding de nuevos analistas QA, QE, DevOps y agentes de Player Experience.

**Estándares Obligatorios:**
- Prohibido usar términos ambiguos en crisis ("parece arreglado", "parche rápido"); usar estados y métricas exactas del glosario (MTTD, MTTR, Ring 1, Kill Switch, Rollback Blue/Green).

**Métricas:**
- 14 términos maestros cubriendo las 4 áreas críticas con trazabilidad directa a capítulos QA.

**Riesgos:** Malentendidos fatales durante incidentes críticos entre DevOps, Producción y Soporte al confundir términos como RPO vs RTO o Rollback vs Feature Flag Off.

**Estrategia de Mitigación:** Simulacros trimestrales evaluando el uso preciso del glosario y SOPs oficiales.

**Criterios de Aprobación:**
- Glosario completo integrado en visor oficial y repositorio Markdown del proyecto.

**Ejemplos Prácticos:**
- Durante un simulacro de caída regional, el Comandante distingue al instante entre RPO (pérdida máx. ≤ 5 min de transacciones) y RTO (tiempo máx. ≤ 120 min para levantar clúster).

**Integración con Biblias Aprobadas:** MASTER INDEX 1.0 · Technical Bible 1.0 · Production Bible 1.0 (PR-50).

**Referencias Cruzadas:** QA-08, QA-40, QA-48, QA-50

### QA-50 · Apéndices, procedimientos operativos estándar (SOP), listas de verificación y referencias cruzadas
**Responsable:** Release Manager, Live Operations Director & Executive QA Director

**Objetivos:**
- Proveer playbooks paso a paso (`SOP-01` a `SOP-06`), convenciones de nomenclatura (`BUG_`, `TC_`, `AUTO_`, `INC_`, `SOP_`, `MNT_`, `ROLL_`, `CERT_`, `ADR-QA-`) y listas ejecutables para operar con precisión quirúrgica desde el primer día.
- Cerrar el círculo de trazabilidad entre desarrollo, certificación y operación viva multi-anual de PROJECT ESTRECHO.

**Responsabilidades:**
- Release Manager y DevOps verifican los checklists de Go/No-Go, mantenimiento y rollback.
- Live Ops y Customer Support ejecutan SOP-03 (Kill Switch económico) y SOP-06 (Restauración de cuenta auditada) bajo supervisión periódica.

**Procesos:**
- Actualización inmediata de todo SOP tras cualquier incidente `INC_` donde un paso resulte lento o poco claro durante su ejecución real.
- Validación semestral en frío de todos los SOPs en entorno Staging.

**Estándares Obligatorios:**
- Todo procedimiento operativo de producción se ejecuta siguiendo el SOP numerado correspondiente con lista de verificación marcada punto por punto.
- Toda excepción sobre un SOP en emergencia exige registro posterior en el acta del incidente.

**Métricas:**
- 6 SOPs troncales verificados en Staging + 9 prefijos normalizados vigentes en tracker y CI.

**Riesgos:** Documentación extensa que nadie consulta durante una emergencia real por carecer de pasos concretos y accionables.

**Estrategia de Mitigación:** SOPs concisos, ordenados cronológicamente y enlazados directamente desde cada alerta automática de monitorización.

**Criterios de Aprobación:**
- Cobertura validada de todos los escenarios críticos de lanzamiento, tiendas, crisis económica, mantenimiento y soporte.

**Ejemplos Prácticos:**
- Al saltar la alarma `PB-SEV0-ECON` a las 03:00 UTC, el ingeniero de guardia abre directamente el enlace a `SOP-03` adjunto en la propia alerta y ejecuta los 4 pasos en menos de 12 minutos.

**Integración con Biblias Aprobadas:** Cierre oficial de PE-QA-1.0 compatible al 100% con PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0, PE-PR-1.0 y Live Ops v1.2.5.

**Referencias Cruzadas:** QA-28, QA-34, QA-40, QA-41, QA-43, QA-48, QA-49

## Registro de Decisiones (ADR-QA-001 a ADR-QA-008)
### ADR-QA-001 — Derecho de Veto Vinculante de QA y Release ante Defectos Sev-0, Pérdida de Save o P2W (OBLIGATORIA)
- **Contexto:** Presiones comerciales o calendarios de eventos pueden incentivar la salida de versiones con fallos críticos conocidos.
- **Decisión:** Otorgar en PE-MI-1.0 (Precedencia #7) autoridad vinculante a Executive QA Director y Release Manager para bloquear cualquier Gate o parche ante un Sev-0 activo, fallo de SaveManager o brecha anti-P2W. Solo el Comité de Revisión completo por escrito puede emitir una dispensa temporal extraordinaria.
- **Impacto QA & Live:** Protege la confianza a 5 años del jugador y evita catástrofes de lanzamiento o eliminación de inventario.
- **Alineación Inter-Biblias:** PE-MI-1.0 · PE-GDB-1.0 · PE-PR-1.0
- **Capítulos Relacionados:** QA-01, QA-02, QA-06, QA-11, QA-28, QA-32

### ADR-QA-002 — Política "Build Once, Promote Many" con Símbolos Inmutables Archivados (OBLIGATORIA)
- **Contexto:** Recompilar tras terminar pruebas de QA introduce diferencias binarias no verificadas y pérdida frecuente de símbolos para crashes reales.
- **Decisión:** Todo artefacto candidato (`REL_`) se compila una única vez en infraestructura aislada CI/CD con símbolos (PDB/dSYM/mapping) archivados automáticamente; el mismo binario verificado es el que asciende de QA → PTR/Canary → Tiendas.
- **Impacto QA & Live:** Elimina regresiones de empaquetado de última hora y garantiza decodificación instantánea de crashes en campo.
- **Alineación Inter-Biblias:** PE-TB-1.0 · PE-PR-1.0 (PR-42 CI/CD)
- **Capítulos Relacionados:** QA-30, QA-31, QA-32

### ADR-QA-003 — Despliegues por Anillos Progresivos (Ring 0 → 1 → 2 → 3) + Kill Switches Remotos (OBLIGATORIA)
- **Contexto:** Desplegar simultáneamente al 100% de usuarios PC, Tablet y Móvil multiplica el daño de fallos específicos de hardware o picos económicos.
- **Decisión:** Cada actualización significativa atraviesa 4 anillos con ventanas Bake y umbrales automáticos de aborto, combinando Feature Flags y Kill Switches de contención < 30s para tienda, P2P, eventos y voz.
- **Impacto QA & Live:** Contiene >90% de incidentes críticos dentro del 5% inicial y evita caídas prolongadas de servicio.
- **Alineación Inter-Biblias:** PE-PR-1.0 (ADR-PRD-006) · Live Ops v1.2.5
- **Capítulos Relacionados:** QA-33, QA-34, QA-38, QA-40

### ADR-QA-004 — Validación Automática Anti-P2W y Conservación Contable en CI y Producción (OBLIGATORIA)
- **Contexto:** La promesa ética de PROJECT ESTRECHO (0 pay-to-win, economía dual limpia CR/FL) exige verificación matemática continua más allá de revisiones humanas.
- **Decisión:** Implementar validadores automáticos en CI sobre todos los catálogos de DataManager bloqueando cualquier ítem de pago que modifique estadísticas jugables, sumado a Ledger Conservation Check en producción que alerta y bloquea duplicaciones CR/FL en ≤ 5 min.
- **Impacto QA & Live:** Blinda la integridad económica ante errores de configuración humanos o exploits de red.
- **Alineación Inter-Biblias:** PE-GDB-1.0 · Live Ops v1.2.5 · PE-TB-1.0
- **Capítulos Relacionados:** QA-11, QA-27, QA-29, QA-30, QA-39, QA-47

### ADR-QA-005 — Banco Histórico Inmutable de Partidas (1.0 → Año 5) y Fault Injection de SaveManager (OBLIGATORIA)
- **Contexto:** Un servicio vivo multiplataforma con Cross-Save entre PC, Tablet y Móvil acumula decenas de versiones de SaveData durante cinco años.
- **Decisión:** Mantener un corpus congelado de partidas reales de todas las versiones históricas y exigir que todo merge que toque persistencia supere migración automática al 100% más pruebas de interrupción atómica SHA-256.
- **Impacto QA & Live:** Reduce a cero la pérdida irreversible de progreso al actualizar expansiones anuales.
- **Alineación Inter-Biblias:** PE-TB-1.0 · PE-PR-1.0 (PR-48)
- **Capítulos Relacionados:** QA-14, QA-21, QA-46

### ADR-QA-006 — Auditoría Cruzada Multiplataforma y Límites Térmicos/Memoria en Dispositivos Reales (OBLIGATORIA)
- **Contexto:** Los emuladores de escritorio no reproducen thermal throttling, Jetsam/LMK de iOS/Android ni recorte de audio de 8 canales móviles.
- **Decisión:** Ningún hito ni parche mayor recibe aprobación sin superar Soak tests de ≥ 12h y benchmarks de perfil térmico de 45 min ejecutados sobre hardware físico real en la granja del laboratorio QA.
- **Impacto QA & Live:** Evita lanzamientos estables en PC que colapsan en teléfonos gama media tras media hora de tormenta.
- **Alineación Inter-Biblias:** PE-TB-1.0 (TB-30) · PE-AU-1.0 · PE-PR-1.0 (ADR-PRD-004)
- **Capítulos Relacionados:** QA-15, QA-18, QA-23, QA-24, QA-25

### ADR-QA-007 — Política "Expand-and-Contract" y "Zero-Downtime Maintenance" en Servidor (APROBADA)
- **Contexto:** Las migraciones destructivas de esquema bloquean la capacidad de ejecutar rollback Blue/Green y prolongan ventanas de caída.
- **Decisión:** Todas las alteraciones de esquema de base de datos se dividen en despliegue compatible hacia atrás ("Expand") seguido de limpieza en ciclo posterior ("Contract"), apoyadas por ventanas de compatibilidad N / N-1 para clientes móviles.
- **Impacto QA & Live:** Garantiza rollbacks limpios en < 5 min y reduce en >90% las paradas totales de servidores.
- **Alineación Inter-Biblias:** PE-TB-1.0 · PE-PR-1.0
- **Capítulos Relacionados:** QA-32, QA-34, QA-41, QA-45

### ADR-QA-008 — Post-Mortems Blameless en ≤ 48h con Conversión Obligatoria a Test Automatizado (OBLIGATORIA)
- **Contexto:** Apagar crisis sin cerrar la brecha sistémica que las causó condena al equipo de Live Ops a repetir los mismos fallos.
- **Decisión:** Cada incidente Sev-0 y Sev-1 relevante genera un Post-Mortem sin búsqueda de culpables en ≤ 48h con al menos un test automatizado de regresión y una barrera CI o alerta añadida al backlog prioritario.
- **Impacto QA & Live:** Mejora exponencial de la resiliencia operativa a lo largo de los 5 años de servicio.
- **Alineación Inter-Biblias:** PE-MI-1.0 · PE-PR-1.0 (PR-18)
- **Capítulos Relacionados:** QA-02, QA-09, QA-14, QA-40, QA-46, QA-47

## Procedimientos Operativos Estándar (SOP-01 a SOP-06)
### SOP-01 — Rollback de Emergencia y Aborto de Anillo Canary
- **Disparador:** Superación de umbral automático en Ring 0–2 o declaración de incidente Sev-0 post-despliegue. · **Responsables:** Release Manager · DevOps Director · Incident Commander
  1. Pausar inmediatamente la promoción de Phased Rollout en Apple App Store y Google Play y detener enrutamiento Canary.
  2. Apagar los Feature Flags recién activados desde consola segura y validar recuperación en 60 segundos.
  3. Si el fallo reside en binario de servidor, ejecutar conmutación Blue/Green al artefacto N-1 verificado (< 5 min).
  4. Ejecutar batería Smoke de verificación en producción y comunicar estado verificado a Comunidad.
- **Verificación:** Crash-Free vuelve ≥ umbral de referencia en todas las plataformas. | Ledger económico y tasa de error de SaveManager confirman 0 anomalías durante 30 minutos.

### SOP-02 — Mantenimiento de Servidores Sin Interrupción o Con Drenado Seguro
- **Disparador:** Ventana programada `MNT_` aprobada en Live Readiness Review. · **Responsables:** Online Services Director · DevOps · Community Lead
  1. Publicar aviso con ≥ 48h de antelación en canales y banner en juego; activar avisos HUD y radio 144.8 MHz desde T-120 min.
  2. En T-30m, bloquear entrada a nuevas sesiones largas/incursiones y forzar guardado atómico periódico cada 60 segundos.
  3. Aplicar despliegue rolling / migración Expand-and-Contract en réplicas y validar Smoke Tests en Staging/Canary privado.
  4. Reabrir acceso progresivo por colas escalonadas evitando pico simultáneo de reconexión.
- **Verificación:** 0 sesiones cerradas sin checkpoint atómico previo. | Probes externos confirman login, guardado y chat SFU operativos 100% antes de aviso público de apertura.

### SOP-03 — Activación de Kill Switch Ante Exploit Económico o Ruptura Anti-P2W
- **Disparador:** Alerta `PB-SEV0-ECON` o confirmación por QA/Seguridad de duplicación de CR/FL o ventaja estadística pagada. · **Responsables:** Live Operations Director · Backend Security Lead · Head of Player Experience
  1. Accionar Kill Switch específico del módulo afectado (Mercado Global, P2P, ítem concreto o evento) en ≤ 15 minutos.
  2. Congelar de forma preventiva las cuentas con patrón anómalo confirmado preservando pruebas forenses en almacenamiento inmutable.
  3. Ejecutar auditoría de Ledger sobre las últimas horas afectadas y preparar script idempotente de saneamiento.
  4. Validar parche definitivo en Staging + PTR rápido y reabrir servicio bajo monitorización reforzada.
- **Verificación:** 0 transacciones explotables adicionales tras el segundo de activación. | Integridad de saldos de jugadores legítimos verificada al 100%.

### SOP-04 — Envío y Certificación Multiplataforma (Steam, Apple, Google Play)
- **Disparador:** Cierre de Release Candidate (`GATE-06`) y firma de Go/No-Go por Release Manager. · **Responsables:** Release Manager · Compliance QA Lead
  1. Verificar que el artefacto `REL_` procede de CI hermético con símbolos archivados y 0 etiquetas `[TEMP_VO]` o cheats.
  2. Completar pre-certificación interna de los 3 ecosistemas (compras sandbox, Restore Purchases, permisos OS, textos legales y clasificación).
  3. Subir paquetes firmados con notas claras para revisores externos y cuentas sandbox verificadas activas.
  4. Configurar liberación escalonada ("Phased Release") manteniendo ventana de protocolo N/N-1 en servidor.
- **Verificación:** Aprobación recibida en Steam, App Store y Google Play con sincronía de ventana global confirmada.

### SOP-05 — Validación Soak, Térmica y de Streaming Pre-Hito
- **Disparador:** Cierre de Alpha, Beta, RC y cada expansión anual. · **Responsables:** Performance & Soak QA Lead · Mobile Lab Lead
  1. Desplegar build nocturna en los dispositivos físicos de referencia PC, Tablet y Móvil gama media.
  2. Ejecutar bots de recorrido continuo entre los 64 chunks de 400×400m + tormenta Beaufort durante 48h (PC/Server) y 12h (Móvil/Tablet).
  3. Ejecutar prueba térmica dedicada de 45 minutos en smartphone verificando estabilidad de 30 FPS y techo de RAM ≤ 1.45 GB.
  4. Emitir informe gráfico de memoria, frame-time p99, handles y temperatura para firma del Gate.
- **Verificación:** Pendiente de crecimiento de memoria ≈ 0 MB/h tras estabilización inicial. | 0 cierres OOM/Jetsam/LMK y 0 agujeros de colisión o caída de mundo.

### SOP-06 — Restauración Auditada de Cuenta y Compensación Ética al Jugador
- **Disparador:** Confirmación técnica de pérdida de progresión, recompensa de Pase/Evento o compra fallida por error del servicio. · **Responsables:** Customer Support Lead · Head of Player Experience · Backend Lead
  1. Verificar cronología exacta del jugador en el registro transaccional inmutable (nunca conceder por simple captura editable).
  2. Determinar elegibilidad individual o masiva si afectó a una cohorte durante un incidente `INC_`.
  3. Ejecutar restauración idempotente vinculada obligatoriamente al ID de ticket o incidente en herramientas con auditoría dual.
  4. Enviar notificación clara dentro del juego explicando la restitución sin recompensar ventaja competitiva indebida.
- **Verificación:** 100% de restituciones trazadas a ID de ticket/incidente con doble firma cuando superen umbral establecido.

## Convenciones Oficiales de Nomenclatura
| Prefijo | Dominio | Patrón | Ejemplo | Propietario |
|---|---|---|---|---|
| `BUG_` | Incidencias Trazables en Tracker | `BUG_<AREA>_<PLAT>_<NNNN>` | `BUG_SAVE_IOS_0142 / BUG_NET_ALL_0319` | QA Operations Lead |
| `TC_` | Casos de Prueba Manuales y Certificación | `TC_<MODULO>_<TIPO>_<NNN>` | `TC_QUEST_SB_014 / TC_ECON_P2P_008` | QA Feature & Compliance Leads |
| `AUTO_` | Suites y Tests Automatizados en CI | `AUTO_<NIVEL>_<SISTEMA>_<NNN>` | `AUTO_INT_SAVEMANAGER_003 / AUTO_CI_ANTIP2W_001` | Quality Engineering Director |
| `INC_` | Incidentes en Producción y Post-Mortems | `INC_<YYYYMMDD>_<SEV>_<NNN>` | `INC_20261215_SEV0_002` | Incident Commander & DevOps |
| `SOP_` | Procedimientos Operativos Estándar | `SOP_<NN>_<ACCION>` | `SOP_01_ROLLBACK / SOP_03_KILLSWITCH` | Live Operations & Release Manager |
| `MNT_` | Ventanas de Mantenimiento de Servidores | `MNT_<YYYYMMDD>_<REGION>` | `MNT_20270112_EU_GLOBAL` | Online Services Director |
| `ROLL_` | Planes de Despliegue Progresivo por Anillo | `ROLL_<VER>_<RING>` | `ROLL_1.2.0_RING1_CANARY5` | Release Manager |
| `CERT_` | Expedientes de Envío a Tiendas | `CERT_<TIENDA>_<VER>` | `CERT_APPLE_1.0.0 / CERT_STEAM_1.1.0` | Compliance QA Lead |
| `ADR-QA-` | Decisiones Vinculantes de Calidad y Live Ops | `ADR-QA-<NNN>` | `ADR-QA-001 a ADR-QA-008` | Executive QA Director & Live Ops Director |

## Glosario Oficial de QA y Live Operations
- **Shift-Left Testing** *(QA y Testing)*: Práctica de involucrar a QA y QE desde el diseño y especificación temprana para prevenir defectos antes de escribir código masivo o modelar arte final. [QA-01, QA-02, QA-07]
- **Soak Test (Estabilidad Prolongada)** *(QA y Testing)*: Ejecución automatizada continua de 12 a 72 horas para descubrir fugas lentas de RAM/VRAM, handles de archivo/audio abiertos y degradación térmica. [QA-18, QA-25, QA-50]
- **Sequence Breaking** *(QA y Testing)*: Prueba intencional de completar objetivos de misión fuera de orden o combinando sistemas emergentes para detectar bloqueos duros (softlocks) en las 50 misiones. [QA-12, QA-22]
- **Flaky Test** *(QA y Testing)*: Prueba automatizada que alterna éxitos y fallos sin cambios en el código; se prohíbe ignorarlas y deben repararse o aislarse en < 24 horas. [QA-29, QA-30]
- **Build Once, Promote Many** *(Builds y Releases)*: Principio que prohíbe recompilar tras el Sign-Off de QA; el mismo binario firmado con símbolos archivados avanza hasta tiendas públicas. [QA-31, QA-32]
- **Despliegue por Anillos (Canary Rings)** *(Builds y Releases)*: Liberación escalonada Ring 0 (Estudio) → Ring 1 (PTR / 5%) → Ring 2 (25%) → Ring 3 (100%) con pausas automáticas si se degradan los KPIs. [QA-33, QA-34]
- **Patrón Expand-and-Contract** *(Builds y Releases)*: Técnica de migración de bases de datos en dos fases compatibles hacia atrás que permite ejecutar rollback de servidores sin romper datos nuevos. [QA-34, QA-41]
- **First-Pass Certification** *(Builds y Releases)*: Aprobación al primer intento en Apple App Store, Google Play y Steam sin rechazos técnicos, monetarios o de privacidad. [QA-28, QA-32, QA-50]
- **MTTD & MTTR** *(Live Ops y Telemetría)*: Tiempo Medio hasta Detectar un fallo en producción (objetivo ≤ 5 min) y Tiempo Medio hasta Recuperar servicio operativo (objetivo ≤ 45 min). [QA-03, QA-35, QA-37, QA-40]
- **Ledger Conservation Check** *(Live Ops y Telemetría)*: Auditoría automática en tiempo real que verifica el balance contable entre CR/FL generados, gastados y tasas del 5% para detectar duplicaciones. [QA-27, QA-35, QA-50]
- **Bake Window** *(Live Ops y Telemetría)*: Periodo mínimo de observación estable (24h–14 días) que un anillo Canary debe superar sin anomalías antes de ampliar tráfico al siguiente anillo. [QA-33, QA-38]
- **Crash-Free Sessions Rate** *(Live Ops y Telemetría)*: Porcentaje de sesiones reales iniciadas que terminan limpiamente sin cierre abrupto ni OOM/Jetsam (≥ 99.7% PC, ≥ 99.5% Móvil/Tablet). [QA-01, QA-25, QA-37]
- **Kill Switch Operativo** *(Incidentes y Resiliencia)*: Interruptor remoto controlado por Live Ops y Backend que desactiva en segundos tienda, comercio P2P, un evento o canal sin bajar el mundo abierto. [QA-33, QA-34, QA-40, QA-50]
- **RPO & RTO (DRP)** *(Incidentes y Resiliencia)*: Máxima ventana de datos asumible ante desastre catastrófico (RPO ≤ 5 min) y tiempo máximo para levantar infraestructura operativa completa (RTO ≤ 120 min). [QA-44, QA-45]
