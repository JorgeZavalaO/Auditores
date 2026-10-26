import { blogPath } from './blog-utils.mjs';

/** llms.txt always points at the public production site, never at a preview or fixture origin. */
export const productionOrigin = 'https://jjconsultores.pe';

const services = [
  'Auditoría financiera y tributaria.',
  'Outsourcing contable y financiero.',
  'Gestión laboral y planillas.',
  'Procesos y control interno.',
  'Regularización contable.',
  'Consultoría en sistemas ERP.',
];

/**
 * Directory for language-model crawlers. The UTF-8 BOM keeps accents readable when a static host
 * serves the file without a charset.
 * @param {{ posts?: { slug: string, title: string, description: string }[] }} [options]
 */
export function buildLlms({ posts = [] } = {}) {
  const link = (label, path, text) => `- [${label}](${productionOrigin}${path}): ${text}`;
  const lines = [
    '# J&J CONSULTORES Y AUDITORES',
    '',
    '> Firma peruana de consultoría y auditoría al servicio de las empresas. Ofrece auditoría financiera y tributaria, outsourcing contable y financiero, control interno y servicios de gestión empresarial.',
    '',
    `El sitio oficial es ${productionOrigin}/. La información detallada y vigente de la firma se encuentra en las siguientes páginas.`,
    '',
    '## Páginas principales',
    '',
    link('Inicio', '/', 'presentación de la firma, metodología de trabajo, preguntas frecuentes y formulario de contacto.'),
    link('Nosotros', '/nosotros/', 'historia, misión, visión, valores y perfil del CEO Jorge Luis Zavala Félix.'),
    link('Servicios', '/servicios/', 'alcance de los servicios y orientación para empresas.'),
    link('Blog', '/blog/', 'artículos informativos sobre auditoría, contabilidad, planillas y control interno.'),
    '',
    ...(posts.length ? ['## Artículos', '', ...posts.map((post) => link(post.title, blogPath(post.slug), post.description)), ''] : []),
    '## Servicios',
    '',
    ...services.map((service) => `- ${service}`),
    '',
    'El diagnóstico contable y tributario gratuito es una evaluación inicial de información seleccionada y alcance acordado. No constituye una auditoría ni una revisión exhaustiva, y no incluye un dictamen de auditoría.',
    '',
    '## Contacto',
    '',
    '- Correo: jzavala@jjconsultores.pe.',
    '- Teléfono: +51 956 481 871.',
    '',
    '## Recursos',
    '',
    `- [Sitemap XML](${productionOrigin}/sitemap-index.xml): índice de las páginas publicadas.`,
    `- [RSS](${productionOrigin}/rss.xml): artículos del blog.`,
    '',
  ];
  return `\uFEFF${lines.join('\n')}`;
}
