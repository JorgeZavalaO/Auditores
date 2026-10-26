export interface CatalogService {
  id: string;
  /** Public URL segment under /servicios/; keep it keyword-based and never change it once published. */
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  summary: string;
  scope: string[];
  value: string;
  freeDiagnosis?: boolean;
}

export const serviceCatalog: CatalogService[] = [
  {
    id: 'auditoria',
    slug: 'auditoria-financiera-y-tributaria',
    title: 'Auditoría financiera y tributaria',
    shortTitle: 'Auditoría',
    icon: 'shield',
    summary: 'Evaluamos de manera independiente la razonabilidad de la información financiera y la efectividad de los principales controles de la organización.',
    scope: ['Revisión de información financiera y situación tributaria.', 'Evaluación de controles, riesgos y documentación de sustento.'],
    value: 'Una perspectiva que permite identificar debilidades de control, riesgos y oportunidades de mejora, más allá de una opinión sobre los números.',
  },
  {
    id: 'outsourcing',
    slug: 'outsourcing-contable-y-financiero',
    title: 'Outsourcing contable y financiero',
    shortTitle: 'Outsourcing',
    icon: 'document',
    summary: 'Apoyamos al equipo contable y financiero de tu organización o asumimos funciones acordadas mediante un modelo de externalización especializado.',
    scope: ['Gestión de funciones contables y preparación de información financiera según el alcance contratado.', 'Coordinación de responsabilidades y entregables con los responsables de la empresa.'],
    value: 'Respaldo especializado para la gestión financiera, con información útil para la gerencia y funciones definidas según las necesidades de la organización.',
  },
  {
    id: 'planillas',
    slug: 'gestion-laboral-y-planillas',
    title: 'Gestión laboral y administración de planillas',
    shortTitle: 'Gestión laboral',
    icon: 'layers',
    summary: 'Gestionamos remuneraciones, beneficios sociales, contratos laborales, T-Registro, PLAME y obligaciones vinculadas a los trabajadores.',
    scope: ['Administración de planillas y documentación laboral.', 'Controles preventivos, sustento y conciliación con la contabilidad.'],
    value: 'Información laboral ordenada y sustentada para atender obligaciones y reducir contingencias laborales y tributarias.',
  },
  {
    id: 'procesos',
    slug: 'procesos-contables-y-control-interno',
    title: 'Implementación y optimización de procesos contables',
    shortTitle: 'Procesos contables',
    icon: 'layers',
    summary: 'Diseñamos, implementamos, revisamos y mejoramos procedimientos contables, administrativos y de control interno.',
    scope: ['Diseño e implementación de procedimientos de trabajo.', 'Revisión de controles y oportunidades de optimización.'],
    value: 'Procesos orientados a reducir reprocesos, errores y tareas manuales, con mayor trazabilidad de la información y visibilidad para los responsables de la gestión.',
  },
  {
    id: 'regularizacion',
    slug: 'regularizacion-contable-y-tributaria',
    title: 'Regularización contable y tributaria',
    shortTitle: 'Regularización',
    icon: 'document',
    summary: 'Ordenamos, actualizamos y reconstruimos información contable de empresas que presentan atrasos, inconsistencias o declaraciones pendientes.',
    scope: ['Organización y actualización de información contable y tributaria.', 'Procedimientos y controles para prevenir la recurrencia de inconsistencias.'],
    value: 'Una base documental más ordenada y una ruta para atender pendientes, sin perder de vista las causas que los originaron.',
  },
  {
    id: 'erp',
    slug: 'consultoria-sistemas-erp',
    title: 'Consultoría en sistemas de gestión contable (ERP)',
    shortTitle: 'Sistemas ERP',
    icon: 'screen',
    summary: 'Asesoramos en la organización y optimización de procesos contables mediante sistemas ERP y herramientas tecnológicas de gestión.',
    scope: ['Organización de procesos contables mediante tecnología.', 'Optimización de información y reportes financieros para la gerencia.'],
    value: 'Tecnología y experiencia contable para reducir tareas manuales y mejorar la calidad de la información utilizada en la gestión.',
  },
  {
    id: 'diagnostico',
    slug: 'diagnostico-contable-y-tributario',
    title: 'Diagnóstico contable y tributario',
    shortTitle: 'Diagnóstico gratuito',
    icon: 'check',
    summary: 'Realizamos una evaluación inicial gratuita de información contable, tributaria y documental seleccionada, con un alcance acordado previamente.',
    scope: ['Coordinación de los objetivos y la información a revisar con los responsables de la empresa.', 'Identificación preliminar de riesgos y recomendaciones priorizadas según la información revisada.'],
    value: 'Una base para definir prioridades y evaluar un servicio específico. No constituye una auditoría ni una revisión exhaustiva, y no incluye un dictamen de auditoría.',
    freeDiagnosis: true,
  },
];
