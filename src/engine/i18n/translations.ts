import { LanguageCode } from '../types';

export interface TranslationDictionary {
  menu: {
    subtitle: string;
    edition: string;
    continueGame: string;
    noSaveAvailable: string;
    newGame: string;
    loadGame: string;
    settings: string;
    credits: string;
    architectureDocs: string;
    exit: string;
    lastSlotLabel: string;
  };
  newGame: {
    title: string;
    description: string;
    slotNameLabel: string;
    slotNamePlaceholder: string;
    worldSeedLabel: string;
    randomizeSeed: string;
    authorityLabel: string;
    authorityLocal: string;
    authorityHost: string;
    authorityClient: string;
    authorityHint: string;
    confirmStart: string;
    cancel: string;
  };
  saveLoad: {
    loadTitle: string;
    saveTitle: string;
    emptyTitle: string;
    emptyDescription: string;
    createFirstAction: string;
    loadAction: string;
    overwriteAction: string;
    deleteAction: string;
    exportAction: string;
    saveNewSlotAction: string;
    slotLabel: string;
    seedLabel: string;
    dayLabel: string;
    updatedLabel: string;
    schemaLabel: string;
    close: string;
  };
  settings: {
    title: string;
    tabs: {
      graphics: string;
      audio: string;
      controls: string;
      language: string;
      accessibility: string;
    };
    graphics: {
      resolutionScale: string;
      shadowQuality: string;
      viewDistance: string;
      antiAliasing: string;
      frameRateLimit: string;
      displayMode: string;
      unlimited: string;
      presets: { low: string; medium: string; high: string; ultra: string };
      displayModes: { windowed: string; borderless: string; fullscreen: string };
    };
    audio: {
      masterVolume: string;
      musicVolume: string;
      sfxVolume: string;
      voiceVolume: string;
      ambientVolume: string;
      spatialAudio: string;
      muted: string;
    };
    controls: {
      mouseSensitivity: string;
      invertY: string;
      bindingsTitle: string;
      pressAnyKey: string;
      rebindHint: string;
    };
    language: {
      interfaceLanguage: string;
      spanish: string;
      english: string;
      note: string;
    };
    accessibility: {
      hudScale: string;
      scales: { small: string; normal: string; large: string };
      highContrast: string;
      reducedMotion: string;
      subtitlesEnabled: string;
      colorblindMode: string;
      colorblindModes: {
        none: string;
        protanopia: string;
        deuteranopia: string;
        tritanopia: string;
      };
    };
    resetDefaults: string;
    saveAndClose: string;
  };
  credits: {
    title: string;
    leadText: string;
    backToMenu: string;
    sections: Array<{ role: string; scope: string }>;
  };
  exit: {
    title: string;
    description: string;
    rebootAction: string;
  };
  shell: {
    foundationNotice: string;
    dayPrefix: string;
    pause: string;
    saveNow: string;
    architecture: string;
    mainMenu: string;
    resume: string;
    pausedTitle: string;
    modulesTitle: string;
    noActivePanelTitle: string;
    noActivePanelDesc: string;
    triggerTestNotification: string;
    advanceTime: string;
    cycleWeather: string;
    panels: {
      inventory: string;
      quests: string;
      map: string;
      player_status: string;
      notifications: string;
      dialogue: string;
      trade: string;
      building: string;
      liveops: string;
    };
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  es: {
    menu: {
      subtitle: 'Shooter de supervivencia RPG de mundo abierto · Estrecho Norte',
      edition: 'Versión 1.2.5 · Mundo Abierto y Plan Maestro Live Ops',
      continueGame: 'Continuar',
      noSaveAvailable: 'Sin partida previa',
      newGame: 'Nueva partida',
      loadGame: 'Cargar partida',
      settings: 'Ajustes',
      credits: 'Créditos',
      architectureDocs: 'Documentación técnica',
      exit: 'Salir',
      lastSlotLabel: 'Última sesión',
    },
    newGame: {
      title: 'Inicializar nueva expedición',
      description:
        'Configura la instancia de mundo abierto (3200×3200m), semilla de recursos y modelo de autoridad.',
      slotNameLabel: 'Nombre de la partida',
      slotNamePlaceholder: 'Expedición Sector Norte',
      worldSeedLabel: 'Semilla del mundo',
      randomizeSeed: 'Aleatoria',
      authorityLabel: 'Modelo de autoridad de red',
      authorityLocal: 'Local (Un jugador)',
      authorityHost: 'Anfitrión (Preparación Multijugador)',
      authorityClient: 'Cliente replicado (Stub)',
      authorityHint: 'Determina qué sistema posee autoridad de escritura sobre Mundo, Clima, Ciclo Solar e IA.',
      confirmStart: 'Desplegar en el Estrecho',
      cancel: 'Cancelar',
    },
    saveLoad: {
      loadTitle: 'Cargar partida',
      saveTitle: 'Guardar partida',
      emptyTitle: 'No hay partidas guardadas',
      emptyDescription: 'Crea una nueva partida para inicializar el primer registro persistente multi-ranura.',
      createFirstAction: 'Nueva partida',
      loadAction: 'Cargar',
      overwriteAction: 'Sobrescribir',
      deleteAction: 'Eliminar',
      exportAction: 'Exportar JSON',
      saveNewSlotAction: 'Guardar en nueva ranura',
      slotLabel: 'Ranura',
      seedLabel: 'Semilla',
      dayLabel: 'Día',
      updatedLabel: 'Guardado',
      schemaLabel: 'Esquema',
      close: 'Cerrar',
    },
    settings: {
      title: 'Ajustes del sistema',
      tabs: {
        graphics: 'Gráficos',
        audio: 'Sonido',
        controls: 'Controles',
        language: 'Idioma',
        accessibility: 'Accesibilidad',
      },
      graphics: {
        resolutionScale: 'Escala de resolución',
        shadowQuality: 'Calidad de sombras',
        viewDistance: 'Distancia de visión',
        antiAliasing: 'Suavizado de bordes',
        frameRateLimit: 'Límite de fotogramas',
        displayMode: 'Modo de pantalla',
        unlimited: 'Sin límite',
        presets: { low: 'Baja', medium: 'Media', high: 'Alta', ultra: 'Ultra' },
        displayModes: {
          windowed: 'Ventana',
          borderless: 'Sin bordes',
          fullscreen: 'Pantalla completa',
        },
      },
      audio: {
        masterVolume: 'Volumen maestro',
        musicVolume: 'Música',
        sfxVolume: 'Efectos (SFX)',
        voiceVolume: 'Diálogos',
        ambientVolume: 'Sonido ambiente',
        spatialAudio: 'Audio espacial 3D (HRTF)',
        muted: 'Silenciar todo el audio',
      },
      controls: {
        mouseSensitivity: 'Sensibilidad de puntero',
        invertY: 'Invertir eje vertical (Y)',
        bindingsTitle: 'Asignación de acciones (InputManager)',
        pressAnyKey: 'Pulsa una tecla...',
        rebindHint: 'Haz clic en una acción para reasignar su tecla física.',
      },
      language: {
        interfaceLanguage: 'Idioma de la interfaz y documentación',
        spanish: 'Español (ES)',
        english: 'English (EN)',
        note: 'Los cambios se aplican inmediatamente a través del EventBus sin reiniciar la simulación.',
      },
      accessibility: {
        hudScale: 'Escala del HUD',
        scales: { small: 'Compacta', normal: 'Estándar', large: 'Ampliada' },
        highContrast: 'Modo alto contraste',
        reducedMotion: 'Reducir animaciones y transiciones',
        subtitlesEnabled: 'Subtítulos y transcripciones',
        colorblindMode: 'Filtro para daltonismo',
        colorblindModes: {
          none: 'Desactivado',
          protanopia: 'Protanopía',
          deuteranopia: 'Deuteranopía',
          tritanopia: 'Tritanopía',
        },
      },
      resetDefaults: 'Restablecer valores',
      saveAndClose: 'Aplicar y cerrar',
    },
    credits: {
      title: 'Créditos — Fundación Técnica',
      leadText:
        'PROJECT ESTRECHO v0.1 establece el núcleo arquitectónico de largo plazo antes de la producción de contenido jugable.',
      backToMenu: 'Volver al menú',
      sections: [
        { role: 'Arquitectura Principal y Ciclo de Vida', scope: 'GameManager, ServiceRegistry, EventManager' },
        { role: 'Simulación Ambiental y Mundo', scope: 'WorldManager, DayNightManager, WeatherManager' },
        { role: 'Sistemas de Jugador y Dominio (Contratos)', scope: 'PlayerManager, InventoryManager, QuestManager, AIManager' },
        { role: 'Persistencia, Datos y Plataforma', scope: 'SaveManager, DataManager, SettingsManager, InputManager, AudioManager, UIManager' },
      ],
    },
    exit: {
      title: 'Sesión finalizada',
      description: 'Todos los gestores han ejecutado su ciclo de apagado limpio (shutdown) y liberado suscripciones.',
      rebootAction: 'Reiniciar menú principal',
    },
    shell: {
      foundationNotice: 'Entorno estructural v0.1 activo — Sin contenido de gameplay implementado',
      dayPrefix: 'Día',
      pause: 'Pausa',
      saveNow: 'Guardar',
      architecture: 'Arquitectura',
      mainMenu: 'Menú principal',
      resume: 'Reanudar',
      pausedTitle: 'Simulación en pausa',
      modulesTitle: 'Módulos de interfaz preparados',
      noActivePanelTitle: 'Visor estructural del motor',
      noActivePanelDesc:
        'Selecciona cualquiera de los 8 módulos de interfaz inferiores (o usa sus atajos configurados) para inspeccionar su contrato desacoplado, suscripciones al EventBus y zonas de diseño vacías.',
      triggerTestNotification: 'Emitir notificación de prueba',
      advanceTime: 'Avanzar +2h',
      cycleWeather: 'Alternar clima',
      panels: {
        inventory: 'Inventario',
        quests: 'Misiones',
        map: 'Mapa',
        player_status: 'Estado del jugador',
        notifications: 'Notificaciones',
        dialogue: 'Diálogos',
        trade: 'Comercio',
        building: 'Construcción',
        liveops: 'Operaciones en Vivo',
      },
    },
  },
  en: {
    menu: {
      subtitle: 'Open-world survival RPG shooter · Northern Strait',
      edition: 'Version 1.2.5 · Open World & Live Ops Master Plan',
      continueGame: 'Continue',
      noSaveAvailable: 'No prior save',
      newGame: 'New Game',
      loadGame: 'Load Game',
      settings: 'Settings',
      credits: 'Credits',
      architectureDocs: 'Technical Docs',
      exit: 'Exit',
      lastSlotLabel: 'Last session',
    },
    newGame: {
      title: 'Initialize New Expedition',
      description:
        'Configure the 3200×3200m open-world instance, resource seed, and network authority model.',
      slotNameLabel: 'Save slot name',
      slotNamePlaceholder: 'Northern Strait Expedition',
      worldSeedLabel: 'World seed',
      randomizeSeed: 'Randomize',
      authorityLabel: 'Network authority model',
      authorityLocal: 'Local (Single-player)',
      authorityHost: 'Host (Multiplayer Ready)',
      authorityClient: 'Replicated Client (Stub)',
      authorityHint: 'Defines which authority owns write access over World, Weather, Solar Cycle, and AI.',
      confirmStart: 'Deploy to the Strait',
      cancel: 'Cancel',
    },
    saveLoad: {
      loadTitle: 'Load Game',
      saveTitle: 'Save Game',
      emptyTitle: 'No saved games found',
      emptyDescription: 'Start a new game to initialize the first multi-slot persistent record.',
      createFirstAction: 'New Game',
      loadAction: 'Load',
      overwriteAction: 'Overwrite',
      deleteAction: 'Delete',
      exportAction: 'Export JSON',
      saveNewSlotAction: 'Save to New Slot',
      slotLabel: 'Slot',
      seedLabel: 'Seed',
      dayLabel: 'Day',
      updatedLabel: 'Saved',
      schemaLabel: 'Schema',
      close: 'Close',
    },
    settings: {
      title: 'System Settings',
      tabs: {
        graphics: 'Graphics',
        audio: 'Audio',
        controls: 'Controls',
        language: 'Language',
        accessibility: 'Accessibility',
      },
      graphics: {
        resolutionScale: 'Resolution scale',
        shadowQuality: 'Shadow quality',
        viewDistance: 'View distance',
        antiAliasing: 'Anti-aliasing',
        frameRateLimit: 'Frame rate cap',
        displayMode: 'Display mode',
        unlimited: 'Unlimited',
        presets: { low: 'Low', medium: 'Medium', high: 'High', ultra: 'Ultra' },
        displayModes: {
          windowed: 'Windowed',
          borderless: 'Borderless',
          fullscreen: 'Fullscreen',
        },
      },
      audio: {
        masterVolume: 'Master volume',
        musicVolume: 'Music',
        sfxVolume: 'Effects (SFX)',
        voiceVolume: 'Dialogue',
        ambientVolume: 'Ambient audio',
        spatialAudio: '3D Spatial Audio (HRTF)',
        muted: 'Mute all audio',
      },
      controls: {
        mouseSensitivity: 'Pointer sensitivity',
        invertY: 'Invert vertical axis (Y)',
        bindingsTitle: 'Action bindings (InputManager)',
        pressAnyKey: 'Press any key...',
        rebindHint: 'Click an action row to rebind its physical input key.',
      },
      language: {
        interfaceLanguage: 'Interface & documentation language',
        spanish: 'Español (ES)',
        english: 'English (EN)',
        note: 'Changes propagate immediately via EventBus without restarting the simulation.',
      },
      accessibility: {
        hudScale: 'HUD Scale',
        scales: { small: 'Compact', normal: 'Standard', large: 'Large' },
        highContrast: 'High contrast mode',
        reducedMotion: 'Reduce animations & transitions',
        subtitlesEnabled: 'Subtitles & transcripts',
        colorblindMode: 'Colorblind filter',
        colorblindModes: {
          none: 'Disabled',
          protanopia: 'Protanopia',
          deuteranopia: 'Deuteranopia',
          tritanopia: 'Tritanopia',
        },
      },
      resetDefaults: 'Reset Defaults',
      saveAndClose: 'Apply & Close',
    },
    credits: {
      title: 'Credits — Technical Foundation',
      leadText:
        'PROJECT ESTRECHO v0.1 establishes a long-term architectural core prior to gameplay content production.',
      backToMenu: 'Back to Menu',
      sections: [
        { role: 'Core Architecture & Lifecycle', scope: 'GameManager, ServiceRegistry, EventManager' },
        { role: 'Environmental & World Simulation', scope: 'WorldManager, DayNightManager, WeatherManager' },
        { role: 'Player & Domain Contracts', scope: 'PlayerManager, InventoryManager, QuestManager, AIManager' },
        { role: 'Persistence, Data & Platform', scope: 'SaveManager, DataManager, SettingsManager, InputManager, AudioManager, UIManager' },
      ],
    },
    exit: {
      title: 'Session Terminated',
      description: 'All managers executed clean shutdown hooks and released active subscriptions.',
      rebootAction: 'Return to Main Menu',
    },
    shell: {
      foundationNotice: 'Structural v0.1 shell active — No gameplay content implemented',
      dayPrefix: 'Day',
      pause: 'Pause',
      saveNow: 'Save',
      architecture: 'Architecture',
      mainMenu: 'Main Menu',
      resume: 'Resume',
      pausedTitle: 'Simulation Paused',
      modulesTitle: 'Prepared UI Modules',
      noActivePanelTitle: 'Engine Structural Viewport',
      noActivePanelDesc:
        'Select any of the 8 modular UI panels below (or press their configured keybinds) to inspect their decoupled contract, EventBus subscriptions, and empty layout zones.',
      triggerTestNotification: 'Emit test notification',
      advanceTime: 'Advance +2h',
      cycleWeather: 'Cycle weather',
      panels: {
        inventory: 'Inventory',
        quests: 'Quests',
        map: 'Map',
        player_status: 'Player Status',
        notifications: 'Notifications',
        dialogue: 'Dialogue',
        trade: 'Trade',
        building: 'Building',
        liveops: 'Live Ops & Pass',
      },
    },
  },
};
