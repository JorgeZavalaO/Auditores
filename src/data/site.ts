import aquara from '../assets/clientes/Logo-AQUARA.png';
import cmfc from '../assets/clientes/Logo-CMFC.png';
import delpa from '../assets/clientes/Logo-DELPA.png';
import ecel from '../assets/clientes/Logo-ECEL.png';
import hfp from '../assets/clientes/Logo-HFP.png';
import mrthree from '../assets/clientes/Logo-MRTHREE.png';
import santos from '../assets/clientes/Logo-SANTOS.png';
import traire from '../assets/clientes/Logo-TRAIRE.png';
import venmatic from '../assets/clientes/Logo-VENMATIC.png';
import vipe from '../assets/clientes/Logo-VIPE.png';
import finance from '../assets/photos/finance.jpg';
import audit from '../assets/photos/audit.jpg';
import advisory from '../assets/photos/advisory.jpg';

// Confirmed business identity and public contact channels.
export const company = {
  name: 'J&J CONSULTORES Y AUDITORES',
  descriptor: 'Consultoría empresarial',
  legalName: 'J&J CONSULTORES Y AUDITORES S.A.C.',
  email: 'jzavala@jjconsultores.pe',
  phone: '+51 956 481 871',
  contactIsExample: false,
  title: 'Auditoría y consultoría para empresas en Perú | J&J',
  description: 'Auditoría financiera y tributaria, outsourcing contable y control interno para empresas en Perú. Información confiable para decisiones gerenciales.',
};

export const navigation = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Blog', href: '/blog/' },
];

export const clients = [
  { name: 'AQUARA', image: aquara },
  { name: 'CMFC', image: cmfc },
  { name: 'DELPA', image: delpa },
  { name: 'ECEL', image: ecel },
  { name: 'HFP', image: hfp },
  { name: 'MRTHREE', image: mrthree },
  { name: 'SANTOS', image: santos },
  { name: 'TRAIRE', image: traire },
  { name: 'VENMATIC', image: venmatic },
  { name: 'VIPE', image: vipe },
];

export const featuredServices = [
  {
    serviceId: 'auditoria',
    number: '01',
    title: 'Auditoría financiera y tributaria',
    description: 'Una evaluación independiente de la información financiera, los riesgos tributarios y los controles de tu organización.',
    detail: 'Información confiable y riesgos visibles',
    image: audit,
    alt: 'Documentos contables y herramientas de cálculo sobre una mesa',
  },
  {
    serviceId: 'outsourcing',
    number: '02',
    title: 'Outsourcing contable y financiero',
    description: 'Apoyo especializado o externalización de funciones contables, con información financiera útil para la gerencia.',
    detail: 'Respaldo para tu gestión financiera',
    image: finance,
    alt: 'Computadora con gráficos financieros sobre un escritorio',
  },
  {
    serviceId: 'planillas',
    number: '03',
    title: 'Gestión laboral y planillas',
    description: 'Remuneraciones, beneficios sociales, T-Registro y PLAME, con información sustentada y conciliada con tu contabilidad.',
    detail: 'Control y cumplimiento laboral',
    image: advisory,
    alt: 'Revisión profesional de documentos en una reunión de trabajo',
  },
];

export const supportingServices = [
  { serviceId: 'procesos', icon: 'layers', title: 'Procesos y control interno', description: 'Revisamos procedimientos y controles para mejorar la trazabilidad, reducir reprocesos y fortalecer la gestión de riesgos.' },
  { serviceId: 'regularizacion', icon: 'document', title: 'Regularización contable', description: 'Revisamos inconsistencias y pendientes contables y tributarios, con prioridades según su impacto en la información financiera.' },
  { serviceId: 'erp', icon: 'screen', title: 'Consultoría en sistemas ERP', description: 'Optimizamos procesos contables y reportes gerenciales mediante herramientas tecnológicas de gestión.' },
];

export const process = [
  { title: 'Definimos el alcance', description: 'Coordinamos con los responsables de tu empresa los objetivos, la información necesaria y el alcance de la evaluación inicial.' },
  { title: 'Evaluamos los riesgos', description: 'Revisamos la información contable, tributaria y documental acordada para identificar puntos de atención.' },
  { title: 'Presentamos prioridades', description: 'Compartimos hallazgos y recomendaciones para que la gerencia evalúe las acciones según su impacto y prioridad.' },
  { title: 'Acordamos el servicio', description: 'Si decides continuar, definimos responsabilidades, entregables y plazos en una propuesta específica.' },
];

export const faqs = [
  { question: '¿Qué incluye el diagnóstico gratuito?', answer: 'Una evaluación inicial de información contable, tributaria y documental seleccionada, con un alcance acordado previamente. Identificamos puntos de atención y prioridades. No constituye una auditoría ni una revisión exhaustiva, y no incluye un dictamen de auditoría.' },
  { question: '¿A qué empresas están dirigidos sus servicios?', answer: 'Nuestra propuesta se orienta principalmente a empresas medianas y grandes en Perú. Coordinamos con los responsables de la organización los objetivos, procesos e información a revisar. El alcance, los entregables y los plazos se definen para cada encargo.' },
  { question: '¿Pueden apoyar a nuestro equipo contable y financiero?', answer: 'Sí. El outsourcing puede plantearse como apoyo especializado o externalización de funciones, según las necesidades de la organización. Coordinamos las responsabilidades con el equipo interno y definimos los entregables en la propuesta de servicio.' },
  { question: '¿Cómo se protege la información de mi empresa?', answer: 'La confidencialidad forma parte de nuestros valores de trabajo. Coordinamos el tratamiento de la información y las condiciones del servicio antes de recibir documentación empresarial.' },
  { question: '¿El diagnóstico implica contratar un servicio?', answer: 'No. Puedes evaluar las prioridades identificadas sin asumir una contratación posterior. Cualquier servicio adicional requiere una propuesta con alcance, entregables, plazos y condiciones que tu empresa puede revisar antes de decidir.' },
];
