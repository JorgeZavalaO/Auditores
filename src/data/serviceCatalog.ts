export interface CatalogService {
  id: string;
  /** Public URL segment under /servicios/; keep it keyword-based and never change it once published. */
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  summary: string;
  contactLabel: string;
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
    summary: '¿Puedes respaldar las cifras que presentas a la gerencia? Revisamos de forma independiente la información financiera, la situación tributaria y los controles de tu empresa.',
    contactLabel: 'Solicitar propuesta de auditoría',
    scope: ['Revisión de información financiera y situación tributaria.', 'Evaluación de controles, riesgos y documentación de sustento.'],
    value: 'La gerencia puede distinguir qué cifras necesitan mayor sustento y qué debilidades de control requieren atención prioritaria.',
  },
  {
    id: 'outsourcing',
    slug: 'outsourcing-contable-y-financiero',
    title: 'Outsourcing contable y financiero',
    shortTitle: 'Outsourcing',
    icon: 'document',
    summary: 'Apoyamos al equipo contable y financiero en los cierres o asumimos las funciones que decidas delegar. Acordamos qué información recibirá la gerencia y quién la preparará.',
    contactLabel: 'Cotizar outsourcing contable',
    scope: ['Gestión de funciones contables y preparación de información financiera según el alcance contratado.', 'Coordinación de responsabilidades y entregables con los responsables de la empresa.'],
    value: 'Tu equipo sabe qué tareas conserva, cuáles delega y qué reportes podrá usar para revisar los resultados del mes.',
  },
  {
    id: 'planillas',
    slug: 'gestion-laboral-y-planillas',
    title: 'Gestión laboral y administración de planillas',
    shortTitle: 'Gestión laboral',
    icon: 'layers',
    summary: 'Gestionamos remuneraciones, beneficios sociales, contratos, T-Registro y PLAME. Contrastamos los datos de la planilla con los registros contables.',
    contactLabel: 'Consultar por mi planilla',
    scope: ['Administración de planillas y documentación laboral.', 'Controles preventivos, sustento y conciliación con la contabilidad.'],
    value: 'Puedes identificar diferencias entre lo calculado, lo registrado y los documentos que sustentan cada pago.',
  },
  {
    id: 'procesos',
    slug: 'procesos-contables-y-control-interno',
    title: 'Implementación y optimización de procesos contables',
    shortTitle: 'Procesos contables',
    icon: 'layers',
    summary: 'Si cada cierre exige corregir los mismos errores, revisamos cómo circulan los documentos, quién registra las operaciones y dónde hacen falta controles.',
    contactLabel: 'Revisar mis procesos contables',
    scope: ['Diseño e implementación de procedimientos de trabajo.', 'Revisión de controles y oportunidades de optimización.'],
    value: 'Cada responsable puede saber qué debe verificar, en qué momento y cómo dejar constancia de la revisión.',
  },
  {
    id: 'regularizacion',
    slug: 'regularizacion-contable-y-tributaria',
    title: 'Regularización contable y tributaria',
    shortTitle: 'Regularización',
    icon: 'document',
    summary: '¿Cambiaste de contador o tienes periodos pendientes? Revisamos qué registros faltan, reconstruimos la información disponible y ordenamos las obligaciones por atender.',
    contactLabel: 'Consultar cómo regularizar mis registros',
    scope: ['Organización y actualización de información contable y tributaria.', 'Procedimientos y controles para prevenir la recurrencia de inconsistencias.'],
    value: 'Puedes distinguir los periodos que requieren correcciones de aquellos en los que todavía falta reunir documentos.',
  },
  {
    id: 'erp',
    slug: 'consultoria-sistemas-erp',
    title: 'Consultoría en sistemas de gestión contable (ERP)',
    shortTitle: 'Sistemas ERP',
    icon: 'screen',
    summary: 'Si tu equipo vuelve a ingresar datos en hojas de cálculo después de usar el ERP, revisamos el proceso contable y los reportes que necesita la gerencia.',
    contactLabel: 'Consultar sobre mi ERP',
    scope: ['Organización de procesos contables mediante tecnología.', 'Optimización de información y reportes financieros para la gerencia.'],
    value: 'Puedes identificar dónde se duplica el trabajo y qué ajustes conviene priorizar para obtener reportes útiles del sistema.',
  },
  {
    id: 'diagnostico',
    slug: 'diagnostico-contable-y-tributario',
    title: 'Diagnóstico contable y tributario',
    shortTitle: 'Diagnóstico gratuito',
    icon: 'check',
    summary: 'Cuéntanos qué te preocupa de la contabilidad de tu empresa. En esta evaluación inicial gratuita acordamos qué documentos revisar y qué riesgos conviene atender primero.',
    contactLabel: 'Solicitar diagnóstico gratuito',
    scope: ['Coordinación de los objetivos y la información a revisar con los responsables de la empresa.', 'Identificación preliminar de riesgos y recomendaciones priorizadas según la información revisada.'],
    value: 'Recibes recomendaciones iniciales según la información revisada. No constituye una auditoría ni una revisión exhaustiva, y no incluye un dictamen de auditoría.',
    freeDiagnosis: true,
  },
];
