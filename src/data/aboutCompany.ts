// Based on the supplied Word; positioning, mission and vision were adapted for
// a business audience at the user's request. Values and partner facts are retained.
// The incomplete company introduction does not establish a founding date or firm age.
export const aboutCompany = {
  sourceDocument: 'IINFORMACIÓN PARA PÁGINA WEB J&J AUDITORES.docx',
  name: 'J&J CONSULTORES Y AUDITORES',
  legalName: 'J&J CONSULTORES Y AUDITORES S.A.C.',
  country: 'Perú',
  partnerExperienceYears: 20,
  sectors: ['Comercial', 'Industrial', 'Construcción'],
  story: [
    'Somos una firma peruana de consultoría y auditoría al servicio de las empresas. Combinamos experiencia profesional, criterio financiero y una relación directa con los responsables de cada organización.',
    'Nuestros socios cuentan con 20 años de experiencia en los sectores comercial, industrial y construcción. Esa trayectoria profesional aporta contexto para comprender la información, identificar riesgos y orientar decisiones.',
    'Nuestra forma de trabajar se apoya en la integridad, la prevención y la confidencialidad. Presentamos información contable y tributaria clara para que la gerencia pueda evaluar riesgos, establecer prioridades y decidir con criterio.',
  ],
  mission: 'Brindar servicios de auditoría, contabilidad, asesoría tributaria, outsourcing contable y gestión financiera para empresas en Perú. Trabajamos con criterio profesional, tecnología y acompañamiento cercano para fortalecer la calidad de la información, prevenir contingencias y apoyar el cumplimiento empresarial. Nuestro compromiso es aportar información confiable y recomendaciones útiles para el control de la organización y las decisiones gerenciales.',
  vision: 'Ser una firma de consultoría y auditoría referente para las empresas del Perú, reconocida por su integridad, rigor profesional y atención personalizada. Aspiramos a contribuir al crecimiento sostenible de nuestros clientes mediante soluciones contables, tributarias y financieras que fortalezcan sus procesos, la gestión de riesgos y la toma de decisiones.',
  ceo: {
    name: 'Jorge Luis Zavala Félix',
    designation: 'CEO',
    credentials: ['Contador Público Colegiado', 'Auditor Independiente'],
    imageAlt: 'Jorge Luis Zavala Félix, CEO de J&J Consultores y Auditores',
    biography: [
      'Profesional con más de 20 años de trayectoria en gestión contable, financiera y asesoría tributaria para los sectores comercial, industrial, construcción y servicios.',
      'Auditor independiente con más de 5 años de experiencia en auditoría financiera, tributaria y de control interno.',
      'Especialista en liderazgo de equipos contables, gestión estratégica y optimización de procesos empresariales. Su enfoque integra excelencia técnica, ética profesional y visión de negocio para fortalecer la gestión y el crecimiento de las organizaciones.',
    ],
  },
  values: [
    { title: 'Integridad', description: 'Actuamos con honestidad, transparencia, responsabilidad y ética profesional. Cuidamos la confianza que cada cliente deposita en nosotros.', icon: 'shield' },
    { title: 'Excelencia', description: 'Buscamos hacer bien las cosas y mejorar continuamente nuestros conocimientos, procesos y herramientas, tanto técnicos como tecnológicos.', icon: 'check' },
    { title: 'Compromiso', description: 'Nos involucramos con los objetivos de nuestros clientes y asumimos cada encargo con responsabilidad, oportunidad y sentido de urgencia.', icon: 'document' },
    { title: 'Prevención', description: 'Analizamos la información, identificamos riesgos y proponemos acciones preventivas, sin esperar a que aparezca un problema.', icon: 'shield' },
    { title: 'Confidencialidad', description: 'Protegemos la información contable, financiera, tributaria y empresarial de nuestros clientes con responsabilidad profesional.', icon: 'shield' },
    { title: 'Cercanía', description: 'Construimos una relación directa, clara y humana. Explicamos la contabilidad y los impuestos de manera sencilla para entender y decidir.', icon: 'plus' },
    { title: 'Innovación', description: 'Utilizamos tecnología y herramientas digitales para hacer más eficientes los procesos contables, administrativos y financieros.', icon: 'screen' },
    { title: 'Orientación a resultados', description: 'Nuestro trabajo va más allá de una declaración o un reporte. Buscamos que nuestra asesoría aporte valor real a cada negocio.', icon: 'layers' },
  ],
} as const;
