// Page-level copy for /servicios/<slug>/. Every statement restates what the firm already publishes in
// serviceCatalog.ts and the home FAQ; do not add legal, tax or capability claims without the owner's approval.
export const servicePath = (slug) => `/servicios/${slug}/`;

const notAnAudit = 'No constituye una auditoría ni una revisión exhaustiva, y no incluye un dictamen de auditoría.';
const proposal = 'El alcance, los entregables y los plazos se definen en una propuesta específica que tu empresa puede revisar antes de decidir.';

/**
 * @typedef {{ metaTitle: string, metaDescription: string, situations: string[], faqs: { question: string, answer: string }[] }} ServiceDetail
 * @type {Record<string, ServiceDetail>}
 */
export const serviceDetails = {
  auditoria: {
    metaTitle: 'Auditoría financiera y tributaria para empresas',
    metaDescription: 'Evaluación independiente de la información financiera, los riesgos tributarios y los controles de tu empresa en Perú. Conoce el alcance del servicio.',
    situations: [
      'La gerencia necesita una perspectiva independiente sobre la información financiera que utiliza para decidir.',
      'Quieres conocer los riesgos tributarios y las debilidades de control antes de que se conviertan en contingencias.',
      'Necesitas respaldar la calidad de tu información ante socios, entidades financieras u otros terceros.',
    ],
    faqs: [
      { question: '¿En qué se diferencia de un diagnóstico?', answer: `El diagnóstico gratuito es una evaluación inicial de información seleccionada, con alcance acordado. ${notAnAudit} La auditoría financiera y tributaria se define en una propuesta con su propio alcance, entregables y plazos.` },
      { question: '¿Qué información se revisa?', answer: 'Depende del alcance acordado con los responsables de tu empresa: información financiera, situación tributaria, controles y documentación de sustento. Antes de recibir documentación se coordinan el tratamiento de la información y las condiciones del servicio.' },
    ],
  },
  outsourcing: {
    metaTitle: 'Outsourcing contable y financiero para empresas',
    metaDescription: 'Apoyo especializado o externalización de funciones contables y financieras para tu empresa, con responsabilidades y entregables definidos en una propuesta.',
    situations: [
      'Tu equipo contable necesita refuerzo especializado en tareas o periodos específicos.',
      'Prefieres externalizar funciones contables acordadas para concentrarte en tu operación.',
      'La gerencia requiere información financiera más oportuna y útil para decidir.',
    ],
    faqs: [
      { question: '¿Debo prescindir de mi equipo contable?', answer: 'No. El servicio puede plantearse como apoyo al equipo interno o como externalización de funciones acordadas. Las responsabilidades se coordinan con el equipo de tu empresa y se definen en la propuesta.' },
      { question: '¿Qué funciones puede cubrir?', answer: `Las que se acuerden según el alcance contratado: gestión de funciones contables y preparación de información financiera. ${proposal}` },
    ],
  },
  planillas: {
    metaTitle: 'Gestión laboral y administración de planillas',
    metaDescription: 'Administración de planillas, beneficios sociales, T-Registro y PLAME con información sustentada y conciliada con la contabilidad de tu empresa.',
    situations: [
      'Quieres ordenar remuneraciones, beneficios sociales y documentación laboral.',
      'Necesitas que la información de planillas esté conciliada con la contabilidad.',
      'Buscas prevenir contingencias laborales y tributarias vinculadas a tus trabajadores.',
    ],
    faqs: [
      { question: '¿Qué obligaciones laborales gestionan?', answer: 'Remuneraciones, beneficios sociales, contratos laborales, T-Registro, PLAME y obligaciones vinculadas a los trabajadores, según el alcance acordado.' },
      { question: '¿Se concilian las planillas con la contabilidad?', answer: 'Sí. La conciliación con la contabilidad forma parte del alcance del servicio, junto con los controles preventivos y la documentación de sustento.' },
    ],
  },
  procesos: {
    metaTitle: 'Optimización de procesos contables y control interno',
    metaDescription: 'Diseñamos, revisamos y mejoramos los procedimientos contables, administrativos y de control interno de tu empresa para reducir reprocesos.',
    situations: [
      'Los cierres o reportes dependen de tareas manuales y reprocesos frecuentes.',
      'Falta trazabilidad sobre quién registra, revisa y aprueba la información.',
      'Quieres formalizar procedimientos y controles antes de crecer o de cambiar de sistema.',
    ],
    faqs: [
      { question: '¿Qué procesos se pueden revisar?', answer: `Procedimientos contables, administrativos y de control interno acordados con los responsables de tu empresa. ${proposal}` },
      { question: '¿Incluye implementar los cambios?', answer: 'El servicio comprende diseño, implementación, revisión y mejora de procedimientos. El nivel de acompañamiento en la implementación se define en la propuesta de servicio.' },
    ],
  },
  regularizacion: {
    metaTitle: 'Regularización contable y tributaria para empresas',
    metaDescription: 'Ordenamos, actualizamos y reconstruimos información contable y tributaria de empresas con atrasos, inconsistencias o declaraciones pendientes.',
    situations: [
      'Tu contabilidad tiene periodos sin registrar o sin actualizar.',
      'Existen inconsistencias entre registros, documentos de sustento y declaraciones.',
      'Tienes declaraciones pendientes y necesitas una ruta priorizada para atenderlas.',
    ],
    faqs: [
      { question: '¿Por dónde se empieza?', answer: 'Primero se evalúa el estado de la información y de la documentación disponible para definir las acciones y sus prioridades. Esa evaluación inicial puede coordinarse como un diagnóstico contable y tributario.' },
      { question: '¿Cómo se evita que el problema se repita?', answer: 'El servicio incluye procedimientos y controles para prevenir la recurrencia de inconsistencias, sin perder de vista las causas que originaron los pendientes.' },
    ],
  },
  erp: {
    metaTitle: 'Consultoría en sistemas ERP contables para empresas',
    metaDescription: 'Asesoramos a tu empresa en la organización de procesos contables y reportes gerenciales mediante sistemas ERP y herramientas tecnológicas.',
    situations: [
      'Evalúas incorporar un sistema contable o ERP y quieres ordenar tus procesos primero.',
      'Tu sistema actual no entrega reportes útiles para la gerencia.',
      'Buscas reducir tareas manuales mediante tecnología.',
    ],
    faqs: [
      { question: '¿Qué abarca la consultoría?', answer: 'La organización de procesos contables mediante tecnología y la optimización de la información y los reportes financieros para la gerencia.' },
      { question: '¿Puedo combinarla con otros servicios?', answer: `Las necesidades de una empresa pueden requerir más de un servicio. ${proposal}` },
    ],
  },
  diagnostico: {
    metaTitle: 'Diagnóstico contable y tributario gratuito',
    metaDescription: 'Evaluación inicial gratuita de la información contable, tributaria y documental de tu empresa, con alcance acordado. No es una auditoría ni incluye dictamen.',
    situations: [
      'No tienes claro en qué situación está tu información contable y tributaria.',
      'Quieres priorizar acciones antes de contratar un servicio específico.',
      'Necesitas una primera mirada externa y ordenada para la gerencia.',
    ],
    faqs: [
      { question: '¿Qué incluye el diagnóstico gratuito?', answer: `Una evaluación inicial de información contable, tributaria y documental seleccionada, con un alcance acordado previamente. Identificamos puntos de atención y prioridades. ${notAnAudit}` },
      { question: '¿El diagnóstico implica contratar un servicio?', answer: `No. Puedes evaluar las prioridades identificadas sin asumir una contratación posterior. Cualquier servicio adicional requiere una propuesta con alcance, entregables, plazos y condiciones que tu empresa puede revisar antes de decidir.` },
    ],
  },
};
