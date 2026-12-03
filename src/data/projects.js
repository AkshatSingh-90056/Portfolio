export const PROJECTS = [
  {
    slug: 'fluid-simulator',
    title: 'Fluid Simulator',
    featured: true,
    fluidIntro: true,
    shortIntro:
      'Real-time 2D particle fluid simulation built from scratch in C++ using Smooth Particle Hydrodynamics.',
    stack: ['C++17', 'SDL3', 'OpenGL', 'ImGui'],
    github: 'https://github.com/AkshatSingh-90056/Fluid-Simulator',
    media: '/media/fluid-wave.png',
    detailMedia: null,
    gallery: [
      {
        src: '/media/fluid-wave.png',
        caption: 'Wave crest formation colored by particle velocity magnitude.',
      },
      {
        src: '/media/fluid-imgui.png',
        caption: 'Live ImGui debug panel tuning Gravity, Smoothing Radius, Target Density, and Pressure Multiplier.',
      },
      {
        src: '/media/sim(2).png',
        caption: 'Particle density and pressure wave propagation across the simulation domain.',
      },
      {
        src: '/media/sim(4).png',
        caption: 'High-velocity particle splash and boundary interaction test.',
      },
    ],
    diagramNote: 'Uniform-grid spatial partitioning · 3×3 cell neighbor scan',
    overview:
      'Built to understand real-time computational physics and GPU-accelerated rendering without relying on a pre-built game engine. The simulation models incompressible fluid behavior across 10,000+ particles at interactive frame rates with live parameter tuning.',
    architecture: [
      'Physics solver implements Smooth Particle Hydrodynamics (SPH) to compute local density, pressure gradients, and viscosity forces per frame.',
      'Uniform-grid spatial partitioning hashes particles into fixed cells, reducing neighbor lookup overhead from O(n²) brute-force checks to local 3×3 cell scans.',
      'Custom OpenGL rendering pipeline paired with SDL3 for cross-platform windowing and ImGui for live runtime tuning of physics parameters.',
    ],
    challenge: {
      title: 'Keeping thousands of particles smooth in real time',
      description:
        'A naive pairwise distance check across thousands of particles requires millions of comparisons per step, immediately tanking frame rates. Implementing a uniform spatial grid so each particle only queries its immediate surrounding cells cut the computational bottleneck dramatically and unlocked real-time interaction.',
    },
    nextSteps: [
      'Move the SPH solver onto GPU compute shaders to scale past 100,000 particles.',
      'Add interactive solid-body obstacles and boundary friction controls.',
    ],
  },
  {
    slug: 'astra-ai',
    title: 'AstraAI',
    featured: false,
    mediaContain: true,
    mediaBg: '#ffffff',
    shortIntro:
      'Privacy-centric offline local desktop AI assistant powered by Python, Ollama, and Llama 3.1.',
    stack: ['Python', 'Ollama', 'Llama 3.1', 'CustomTkinter', 'SQLite'],
    github: 'https://github.com/AkshatSingh-90056/AstraAI',
    media: '/media/Astra.png',
    detailMedia: '/media/astra_demo.gif',
    gallery: [
      {
        src: '/media/Astra_timedate.gif',
        caption: 'Live local tool execution demo: querying system time and date.',
      },
      {
        src: '/media/astra-ui.png',
        caption: 'AstraAI Core System running locally with live voice-mode toggle and audio calibration.',
      },
    ],
    diagramNote: 'Local async inference pipeline · Zero cloud dependency',
    overview:
      'Designed as a fully offline desktop assistant that keeps conversations, voice commands, and system automation completely local—eliminating API costs and cloud privacy trade-offs.',
    architecture: [
      'Runs local LLM inference through Ollama and Llama 3.1 with zero external cloud calls.',
      'Asynchronous multi-threaded worker architecture decouples model inference and voice I/O from the CustomTkinter UI thread.',
      'Whitelist-based tool routing safely maps natural-language intents to local desktop actions, backed by SQLite for persistent local history.',
    ],
    challenge: {
      title: 'Preventing UI freezes during local LLM inference',
      description:
        'Running local language models and speech synthesis synchronously blocks desktop GUI event loops. Structuring the app around background worker threads and non-blocking message queues kept the interface responsive while streaming responses.',
    },
    nextSteps: [
      'Add local vector embeddings for document Q&A over local PDFs and notes.',
      'Package as a standalone installer with automated Ollama model checks.',
    ],
  },
{
    slug: 'traditional-sdl-ray-caster',
    title: 'Traditional SDL Ray Caster',
    featured: false,
    mediaContain: true,
    mediaBg: '#1c1d20',
    shortIntro:
      'Custom 3D perspective rendering engine built from scratch in C++ and SDL using classic raycasting.',
    stack: ['C++', 'SDL', '2D-to-3D Math', 'Graphics'],
    github: 'https://github.com/AkshatSingh-90056/Traditional-SDL-Ray-Caster',
    media: '/media/ray_logo.png',
    detailMedia: '/media/raycaster-demo.png', // Swap to your .gif later when ready
    gallery: [
      {
        src: '/media/raycaster-demo.png',
        caption: 'Split-screen view: 2D grid ray-cone traversal (left) projected into 3D vertical wall slices (right).',
      },
      {
        src: '/media/raycaster-corridor.png',
        caption: 'Corridor perspective test verifying perpendicular distance correction.',
      },
    ],
    diagramNote: '2D grid ray traversal → 3D vertical slice projection',
    overview:
      'A low-level graphics project built from scratch to master the math behind classic 3D engines—projecting a 2D map grid into a real-time first-person 3D perspective without using OpenGL or a 3D engine.',
    architecture: [
      'Casts rays across the player’s field of view against a 2D map grid to calculate exact wall intersections.',
      'Applies perpendicular distance projection to eliminate fisheye distortion and compute accurate vertical wall slice heights.',
      'Renders directly through SDL with responsive keyboard movement and collision handling.',
    ],
    challenge: {
      title: 'Eliminating fisheye distortion & tuning ray-step precision',
      description:
        'Using raw Euclidean ray distances warps flat walls into curved edges near the sides of the viewport. Projecting ray lengths onto the camera plane fixed the distortion and kept wall geometry crisp during rotation.',
    },
    nextSteps: [
      'Add texture mapping for walls, floors, and ceilings.',
      'Implement depth-buffered 2D sprites and basic lighting attenuation.',
    ],
  },
  {
    slug: 'advanced-bookmarks',
    title: 'Advanced Bookmarks',
    featured: false,
    contain: true,
    mediaContain: true,
    mediaBg: '#1c1d20',
    shortIntro:
      'Manifest V3 Chrome extension with Levenshtein fuzzy search, pinning, activity counts, and JSON backup/restore.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Chrome MV3'],
    github: 'https://github.com/AkshatSingh-90056/Advanced-bookmarks-extension',
    media: '/media/bookmark_logo.png',
    detailMedia: '/media/bookmarks-dark.png',
    gallery: [
      {
        src: '/media/bookmarks-light.png',
        caption: 'Light mode popup showing real-time search, Sort Bar, Clean Up, and Backup/Restore controls.',
      },
      {
        src: '/media/bookmarks-dark.png',
        caption: 'Dark mode popup with pinned bookmarks, visit counters, and one-click theme switching.',
      },
    ],
    diagramNote: 'Manifest V3 · Fuzzy search & Chrome Storage Sync',
    overview:
      'Built to replace Chrome’s rigid default bookmark manager with a fast, typo-tolerant search workflow, visit-frequency counters, pinning, and one-click JSON backup/restore directly inside the browser popup.',
    architecture: [
      'Built on Chrome’s Manifest V3 architecture using vanilla JavaScript, HTML, and CSS for instant popup load times.',
      'Custom Levenshtein distance fuzzy search ranks bookmarks accurately even with partial or misspelled queries.',
      'Includes bookmark pinning, visit-count badges, Sort Bar & Clean Up utilities, JSON Backup/Restore, and built-in Light/Dark theme toggling.',
    ],
    challenge: {
      title: 'Fast fuzzy matching without heavy external libraries',
      description:
        'Keeping popup open times instant meant avoiding bloated search dependencies. Implementing a lean Levenshtein distance scorer directly in vanilla JS delivered instant, typo-tolerant filtering across large bookmark trees.',
    },
    nextSteps: [
      'Add keyboard-first navigation (arrow/enter shortcuts) for opening top search matches.',
      'Support custom tag grouping and one-click broken-link detection.',
    ],
  },
]