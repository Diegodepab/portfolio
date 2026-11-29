import type { ProjectSummary } from '../types/portfolio';

/**
 * Lightweight project metadata imported by the app shell, Home, Experience, Chat, and Catalog.
 * Heavy case-study prose, stats, sections, and full media catalogs live in `projects.ts`
 * and are loaded only by individual ProjectDetailPage routes.
 */
export const projectSummaries: ProjectSummary[] = [
  {
    id: 'kubernetes-platform',
    name: { en: 'Kubernetes Operations & GitOps', es: 'Operaciones Kubernetes & GitOps' },
    description: {
      en: 'A hands-on environment focused on real-world architecture and operations for cloud-native applications. This project illustrates the complete migration and scaling path of an application: starting with local containers and ending in a robust ecosystem on Kubernetes.',
      es: 'Un entorno práctico centrado en la arquitectura y operaciones del mundo real para aplicaciones nativas de la nube. Este proyecto ilustra el camino completo de migración y escalado de una aplicación: comenzando con contenedores locales y finalizando en un ecosistema robusto en Kubernetes.',
    },
    shortDescription: {
      en: 'Kubernetes & GitOps Infrastructure Lab',
      es: 'Laboratorio de Infraestructura Kubernetes y GitOps',
    },
    technologies: ['Kubernetes', 'Docker', 'Helm', 'Argo CD', 'Sealed Secrets', 'Envoy', 'Longhorn', 'Prometheus', 'Grafana'],
    tag: 'professional',
    category: 'infrastructure',
    github: 'https://github.com/Diegodepab/kubernetes-deployment',
    featured: false,
  },
  {
    id: 'tfg-patient-monitoring',
    name: {
      en: 'Patient Monitoring Bracelet',
      es: 'Pulsera de Seguimiento de Pacientes',
    },
    description: {
      en: 'An end-to-end remote monitoring system combining an IoT wristband prototype with a telemedicine web platform.',
      es: 'Sistema de telemonitorización que combina un prototipo de pulsera IoT con una plataforma web de telemedicina.',
    },
    technologies: ['IoT', 'ESP32', 'C++', 'FastAPI', 'SvelteKit', 'PostgreSQL', 'MQTT', 'Docker'],
    tag: 'personal',
    category: 'use-case',
    github: 'https://github.com/Diegodepab/TFG_Pulsera_Seguimiento_Pacientes_Avanzada_Edad',
    featured: true,
  },
  {
    id: 'edaan-data-space',
    name: {
      en: 'Federated Data Space Ecosystem (EDAAN)',
      es: 'Ecosistema de Espacios de Datos Federados (EDAAN)',
    },
    description: {
      en: 'An enterprise-grade data space architecture combining automated DCAT-AP metadata extraction, hybrid AI search with conversational agents, and sovereign data exchange over high-availability Kubernetes infrastructure.',
      es: 'Arquitectura de espacio de datos federado que integra extracción automatizada de metadatos DCAT-AP, motor de búsqueda híbrido con agentes IA conversacionales y gobernanza soberana sobre infraestructura Kubernetes de alta disponibilidad.',
    },
    shortDescription: {
      en: 'Sovereign Data Space & AI Discovery Ecosystem',
      es: 'Ecosistema de Espacio de Datos e IA de Descubrimiento',
    },
    technologies: [
      'Next.js 16',
      'FastAPI',
      'Python',
      'Qdrant (Vectors)',
      'Elasticsearch 8',
      'Pydantic AI',
      'DCAT-AP v2',
      'JSON-LD',
      'Kubernetes',
      'Docker',
      'Apache Tika',
      'MongoDB',
    ],
    tag: 'professional',
    category: 'use-case',
    company: 'Khaos Research',
    link: 'https://edaan.agora-datalab.eu/',
    github: 'https://github.com/KhaosResearch/MetaDataXtract',
    featured: true,
  },
  {
    id: 'agrivision-agrifed',
    name: {
      en: 'AgriVision & AgriFed: Data-Centric AI & Federated Learning',
      es: 'AgriVision & AgriFed: IA Data-Centric y Aprendizaje Federado',
    },
    description: {
      en: 'A two-stage computer vision platform for agriculture: automated data curation, perceptual deduplication, and anti-leakage audit (AgriVision), coupled with privacy-preserving collaborative model training across distributed cooperative nodes via Flower (AgriFed).',
      es: 'Plataforma en dos fases de visión artificial agrícola: curación automatizada, deduplicación perceptual y prevención de data leakage (AgriVision), combinada con entrenamiento colaborativo privado entre cooperativas agrícolas mediante Flower (AgriFed).',
    },
    shortDescription: {
      en: 'Data-Centric AI & Federated Vision Platform',
      es: 'Plataforma de IA Data-Centric y Visión Federada',
    },
    technologies: [
      'PyTorch',
      'Flower (FL)',
      'FiftyOne',
      'FastAPI',
      'Docker',
      'MongoDB',
      'Computer Vision',
      'CKAN / Open Data',
    ],
    tag: 'professional',
    category: 'data-science',
    company: 'Khaos Research',
    github: 'https://github.com/Diegodepab/agrivision-khaos',
    featured: true,
  },
  {
    id: 'titan-workflow',
    name: { en: 'TITAN Workflow Agent', es: 'Agente de Flujos TITAN' },
    description: {
      en: 'Autonomous LLM agent integrated into TITAN, a semantic Big Data software platform. It manages the lifecycle of scientific workflows, seamlessly translating natural language requests into complex orchestrated pipelines.',
      es: 'Agente LLM autónomo integrado en TITAN, una plataforma semántica de Big Data. Gestiona el ciclo de vida de flujos de trabajo científicos, traduciendo peticiones en lenguaje natural a pipelines orquestados complejos.',
    },
    shortDescription: {
      en: 'Semantic Workflow LLM Agent',
      es: 'Agente LLM para Flujos Semánticos',
    },
    technologies: ['LLMs', 'Python', 'Agentic Workflows', 'Apache Spark', 'Kafka'],
    tag: 'professional',
    category: 'use-case',
    company: 'Khaos Research',
    link: 'https://www.sciencedirect.com/science/article/pii/S0950705121007516',
    featured: false,
  },
  {
    id: 'alignx',
    name: { en: 'AlignX Ontology Mapper', es: 'Mapeador de Ontologías AlignX' },
    description: {
      en: 'Multi-strategy ontology alignment engine that orchestrates an extensible catalog of mappers (lexical, semantic, structural, Gromov-Wasserstein, cross-lingual, and more) together with external OAEI-compatible matchers (LogMap, AML, BERTMap). A smart recommender profiles the input ontologies and selects the optimal execution plan automatically.',
      es: 'Motor de alineación de ontologías multi-estrategia que orquesta un catálogo extensible de mapeadores (léxicos, semánticos, estructurales, Gromov-Wasserstein, cross-lingual, y más) junto con motores externos compatibles con OAEI (LogMap, AML, BERTMap). Un recomendador inteligente perfila las ontologías de entrada y selecciona el plan de ejecución óptimo automáticamente.',
    },
    shortDescription: {
      en: 'Multi-Strategy Ontology Alignment',
      es: 'Alineación de Ontologías Multi-Estrategia',
    },
    technologies: ['Python', 'FastAPI', 'Next.js', 'RDFLib', 'Docker', 'S-BERT'],
    tag: 'professional',
    category: 'use-case',
    company: 'Khaos Research',
    link: 'https://github.com/KhaosResearch/AlignX',
    featured: false,
  },
  {
    id: 'landcoverpy',
    name: {
      en: 'LandCoverPy: Distributed Satellite Pipeline',
      es: 'LandCoverPy: Pipeline Satelital Distribuido',
    },
    description: {
      en: 'Scalable distributed workflow for high-resolution land cover and land use classification across large geographic areas (Mediterranean Basin). Orchestrates Sentinel-2 satellite granule ingestion with Dask, atomic MongoDB coordination locks, and MinIO/S3 lifecycle management, reducing data processing overhead by 80%.',
      es: 'Flujo de trabajo distribuido y escalable para la clasificación de cobertura terrestre de alta resolución en grandes áreas geográficas (Cuenca del Mediterráneo). Orquesta la ingesta de imágenes Sentinel-2 con Dask, sincronización atómica en MongoDB y ciclo de vida en MinIO/S3, reduciendo un 80% los tiempos de procesamiento.',
    },
    shortDescription: {
      en: 'Distributed Satellite Imagery & ML Pipeline',
      es: 'Pipeline Distribuido Satelital e Inferencia ML',
    },
    technologies: ['Python', 'Dask', 'Sentinel-2', 'MongoDB', 'Docker', 'MinIO', 'GeoTIFF', 'Rasterio'],
    tag: 'professional',
    category: 'data-science',
    company: 'Khaos Research',
    github: 'https://github.com/KhaosResearch/landcoverpy',
    link: 'https://doi.org/10.1186/s40537-023-00770-z',
    previewImage: {
      src: '/images/landcoverpy/forests_example.jpg',
      alt: {
        en: 'LandCoverPy Iberian Peninsula Forest Classification Map',
        es: 'Mapa de Clasificación Forestal de la Península Ibérica generado con LandCoverPy',
      },
    },
    featured: false,
  },
  {
    id: 'msurgery-platform',
    name: { en: 'mSurgery Platform', es: 'Plataforma mSurgery' },
    description: {
      en: 'Advanced telepresence platform for real-time surgical collaboration. Streams operations in HD and 3D, integrating mixed and virtual reality so remote professionals can visualize and participate in surgeries as if inside the operating room.',
      es: 'Plataforma avanzada de telepresencia para colaboración quirúrgica en tiempo real. Transmite operaciones en alta definición y 3D, integrando realidad mixta y virtual para que profesionales remotos visualicen y participen en intervenciones como si estuvieran en el quirófano.',
    },
    shortDescription: {
      en: 'Surgical Telepresence Platform',
      es: 'Plataforma de Telepresencia Quirúrgica',
    },
    technologies: ['Svelte', 'TypeScript', 'WebRTC', '3D Streaming'],
    tag: 'professional',
    category: 'full-stack',
    company: 'Msurgery',
    link: 'https://msurgery.net/',
    featured: false,
  },
  {
    id: 'smotts',
    name: { en: 'SMOTTS Sleep Diagnostics', es: 'SMOTTS Diagnóstico del Sueño' },
    description: {
      en: 'Medical device project for the portable, intelligent diagnosis and treatment of REM Sleep Behavior Disorder (RBD). Captures biometric signals and processes them to detect anomalous patterns during REM phases.',
      es: 'Proyecto de dispositivo médico para el diagnóstico y tratamiento portátil e inteligente del Trastorno de Conducta de Sueño REM (TCSREM). Captura señales biométricas y las procesa para detectar patrones anómalos durante fases REM.',
    },
    shortDescription: {
      en: 'REM Sleep Disorder Diagnostics',
      es: 'Diagnóstico del Trastorno de Sueño REM',
    },
    technologies: ['Svelte', 'TypeScript', 'D3.js', 'Data Processing'],
    tag: 'professional',
    category: 'use-case',
    company: 'Msurgery',
    featured: false,
  },
  {
    id: 'digital-twins',
    name: { en: '3D Digital Twins', es: 'Gemelos Digitales 3D' },
    description: {
      en: 'Medical platform housing a database of 3D-scanned organs for research and surgical planning. Provides interactive visualization and exploration of anatomical digital twins.',
      es: 'Plataforma médica con una base de datos de órganos escaneados en 3D para investigación y planificación quirúrgica. Proporciona visualización interactiva y exploración de gemelos digitales anatómicos.',
    },
    shortDescription: {
      en: '3D Organ Digital Twins',
      es: 'Gemelos Digitales de Órganos 3D',
    },
    technologies: ['Svelte 5', 'TypeScript', '3D Rendering', 'Migration'],
    tag: 'professional',
    category: 'full-stack',
    company: 'Msurgery',
    featured: false,
  },
  {
    id: 'edgecardio-lora',
    name: {
      en: 'EdgeCardio-LoRA: Efficient Edge AI for ECG Diagnostics',
      es: 'EdgeCardio-LoRA: IA en el Borde para Diagnóstico de ECG',
    },
    description: {
      en: 'An Edge AI framework for real-time arrhythmia diagnosis from ECG signals. Combines 1D-CNN feature extraction with LoRA parameter-efficient adaptation (< 100 KB), weight fusion, and INT8 dynamic quantization for sub-millisecond on-device inference.',
      es: 'Framework de IA en el Borde para diagnóstico de arritmias en tiempo real a partir de electrocardiogramas. Combina 1D-CNN con adaptación ligera LoRA (< 100 KB), fusión de pesos y cuantización dinámica INT8 para inferencia sub-milisegundo en dispositivo.',
    },
    shortDescription: {
      en: 'Edge AI ECG Diagnosis & LoRA Personalization',
      es: 'IA Edge para ECG y Personalización con LoRA',
    },
    technologies: [
      'PyTorch 2.2+',
      'PEFT (LoRA)',
      'ONNX Runtime INT8',
      'FastAPI',
      'DVC',
      'MLflow',
      'Docker',
      'Python',
    ],
    tag: 'personal',
    category: 'data-science',
    github: 'https://github.com/Diegodepab/EdgeCardio-LoRA',
    featured: true,
  },
  {
    id: 'replica-hotel',
    name: {
      en: 'Hotel Replica: Post-Collapse Social Deduction Sim',
      es: 'Hotel Replica: Simulación y Deducción Social Post-Colapso',
    },
    description: {
      en: 'A 2D hotel management and social deduction game built in Godot 4 using 100% C# (.NET). Players manage a post-collapse refuge, screening daily visitors to identify and filter out deadly "Replicas" disguised as humans.',
      es: 'Videojuego 2D de gestión hotelera y deducción social desarrollado en Godot 4 con 100% C# (.NET). Administras un hotel post-colapso, examinando a los visitantes para identificar y detener a "Réplicas" infiltradas.',
    },
    shortDescription: {
      en: 'Post-Collapse Social Deduction & Hotel Sim',
      es: 'Simulador y Deducción Social Post-Colapso',
    },
    technologies: [
      'Godot 4',
      'C# (.NET)',
      'Event-Driven Architecture',
      'Interface Decoupling',
      'State Machines',
      'Data-Driven Design',
      'JSON Persistence',
    ],
    tag: 'personal',
    category: 'game-dev',
    github: 'https://github.com/Diegodepab/replica-hotel',
    featured: true,
  },
];
