# Blog authoring guide

Articles are Markdown files in `src/content/blog/`. The file name is the public URL: `que-esperar-de-un-diagnostico-contable-y-tributario.md` is published at `/blog/que-esperar-de-un-diagnostico-contable-y-tributario/`. Use lowercase ASCII words separated by hyphens and never rename a published file (that would break its indexed URL).

Publishing an article requires no code or test changes: it is added to `/blog/`, the sitemap, `rss.xml` and `llms.txt` automatically, and the contract tests (`npm test`) check it.

## Front matter

```md
---
title: "Qué esperar de un diagnóstico contable y tributario"   # 20-60 characters; the site adds " | J&J"
description: "Resumen de 80-160 caracteres que aparece en Google."
pubDate: 2026-10-26                                           # YYYY-MM-DD
updatedDate: 2027-03-01                                       # optional; set it whenever the content is revised
pillar: diagnostico                                           # a service id from src/data/serviceCatalog.ts
author: "Equipo J&J"                                          # optional; a named author must approve it first
reviewedBy: "Nombre y cargo"                                  # optional; shown as "Revisión técnica"
sources:                                                      # optional; official sources cited in the text
  - label: "SUNAT: título de la página"
    url: "https://www.sunat.gob.pe/..."
draft: true                                                   # optional; drafts show in `npm run dev` only
---
```

Valid `pillar` values: `auditoria`, `outsourcing`, `planillas`, `procesos`, `regularizacion`, `erp`, `diagnostico`. The build fails with a clear message when a field is missing or invalid.

## Editorial rules

- **One search intent per article.** If two articles answer the same question, merge them.
- **Audience: empresas.** Do not write "MYPE", "PYME" or "microempresa" (a test rejects them), and do not repeat explicit company-size targeting.
- **Structure:** problem → risk → steps → when to ask for help. The call to action to request a diagnostic is added by the layout.
- **Normative content is sensitive.** Cite the official source (SUNAT, MTPE, Ministerio de Economía, etc.) under `sources`, state the date the rule was checked, and update `updatedDate` when it changes. Do not publish tax or labor rules that nobody on the team has verified.
- **Claims:** never promise results, savings or audit outcomes. The free diagnostic is an initial assessment of selected information, not an audit or opinion.
- Use `##` headings (they build the table of contents when there are three or more) and link to the matching service page and one or two related articles.

## Authorship

Posts are signed by the firm (`Equipo J&J`) by default. Name a person only with that person's approval, and prefer adding them as `reviewedBy` once they have actually reviewed the text.

## Launch checklist for new articles

1. `npm run dev` and read the article on desktop and mobile.
2. `npm test` and `npm run check`.
3. After deployment, request indexing of the new URL in Google Search Console and Bing Webmaster Tools (account access required) and confirm the URL appears in `/sitemap-0.xml`.
