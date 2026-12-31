import fs from 'fs';
import path from 'path';
import coursesData from '@/data/courses.json';

export interface GuideSection {
  courseSlug: string;
  courseTitle: string;
  heading: string;
  content: string;
  score: number;
}

export interface NavMatch {
  path: string;
  label: string;
  score: number;
}

const VALID_LANGS = new Set(['en', 'fr', 'es', 'de', 'pt']);

const NAV_ROUTES: Array<{
  path: string;
  labels: Record<string, string>;
  keywords: string[];
}> = [
  {
    path: '/courses',
    labels: { en: 'Course Catalog', fr: 'Catalogue des cours', es: 'Catálogo de cursos', de: 'Kurskatalog', pt: 'Catálogo de cursos' },
    keywords: ['course', 'courses', 'learn', 'catalog', 'lesson', 'cours', 'curso', 'cursos', 'kurs', 'kurse', 'leçon', 'lección'],
  },
  {
    path: '/compilers',
    labels: { en: 'Compilers Playground', fr: 'Compilateurs', es: 'Compiladores', de: 'Compiler', pt: 'Compiladores' },
    keywords: ['compiler', 'compilers', 'run code', 'playground', 'ide', 'editor', 'execute', 'compilateur', 'compilador'],
  },
  {
    path: '/resources',
    labels: { en: 'Projects & Resources', fr: 'Projets et ressources', es: 'Proyectos y recursos', de: 'Projekte & Ressourcen', pt: 'Projetos e recursos' },
    keywords: ['project', 'projects', 'resource', 'resources', 'docs', 'documentation', 'projet', 'projets', 'proyecto', 'projekt', 'projeto', 'ressource', 'recurso'],
  },
  {
    path: '/career',
    labels: { en: 'Big Tech Career Hub', fr: 'Espace Carrière', es: 'Centro de Carreras', de: 'Karriere-Hub', pt: 'Hub de Carreiras' },
    keywords: ['career', 'interview', 'dsa', 'system design', 'faang', 'job', 'carrière', 'carrera', 'karriere', 'carreira', 'entretien'],
  },
  {
    path: '/dashboard',
    labels: { en: 'Dashboard', fr: 'Tableau de bord', es: 'Panel', de: 'Dashboard', pt: 'Painel' },
    keywords: ['dashboard', 'progress', 'streak', 'xp', 'tableau de bord', 'progrès', 'panel', 'progreso', 'painel'],
  },
  {
    path: '/leaderboard',
    labels: { en: 'Leaderboard', fr: 'Classement', es: 'Clasificación', de: 'Rangliste', pt: 'Classificação' },
    keywords: ['leaderboard', 'rank', 'score', 'classement', 'clasificación', 'rangliste', 'classificação'],
  },
  {
    path: '/settings',
    labels: { en: 'Settings', fr: 'Paramètres', es: 'Configuración', de: 'Einstellungen', pt: 'Configurações' },
    keywords: ['setting', 'settings', 'language', 'theme', 'langue', 'idioma', 'sprache', 'paramètre', 'configuración'],
  },
  {
    path: '/profile',
    labels: { en: 'Profile & Certificates', fr: 'Profil et certificats', es: 'Perfil y certificados', de: 'Profil & Zertifikate', pt: 'Perfil e certificados' },
    keywords: ['profile', 'certificate', 'certificates', 'account', 'profil', 'certificat', 'perfil', 'certificado', 'zertifikat'],
  },
  {
    path: '/faq',
    labels: { en: 'FAQ', fr: 'FAQ', es: 'Preguntas frecuentes', de: 'FAQ', pt: 'FAQ' },
    keywords: ['faq', 'help', 'question', 'aide', 'ayuda', 'hilfe', 'ajuda'],
  },
];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'how', 'what', 'why', 'where', 'when', 'can', 'you', 'this', 'that', 'from', 'about', 'into',
  'que', 'les', 'des', 'est', 'une', 'pour', 'dans', 'comment', 'quoi', 'donde', 'como', 'para', 'con', 'una', 'los', 'las',
  'der', 'die', 'das', 'und', 'wie', 'was', 'für', 'mit', 'uma', 'com', 'como', 'por', 'para',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_+-]+/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

export function findAppNavigation(query: string, lang: string): NavMatch[] {
  const q = query.toLowerCase();
  const safeLang = VALID_LANGS.has(lang) ? lang : 'en';
  return NAV_ROUTES.map((route) => {
    let score = 0;
    for (const kw of route.keywords) {
      if (q.includes(kw)) score += kw.includes(' ') ? 3 : 2;
    }
    return { path: route.path, label: route.labels[safeLang] || route.labels.en, score };
  })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

function splitMarkdownSections(markdown: string): Array<{ heading: string; content: string }> {
  const lines = markdown.split(/\r?\n/);
  const sections: Array<{ heading: string; content: string }> = [];
  let heading = 'Overview';
  let buffer: string[] = [];

  for (const line of lines) {
    if (/^#{1,3}\s+/.test(line)) {
      if (buffer.join('\n').trim()) {
        sections.push({ heading, content: buffer.join('\n').trim() });
      }
      heading = line.replace(/^#{1,3}\s+/, '').trim();
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  if (buffer.join('\n').trim()) {
    sections.push({ heading, content: buffer.join('\n').trim() });
  }
  return sections;
}

function detectCourseSlugs(query: string, explicitSlug?: string, lessonContext?: string): string[] {
  const courses = coursesData as Array<{ slug: string; title: string }>;
  if (explicitSlug && courses.some((c) => c.slug === explicitSlug)) {
    return [explicitSlug];
  }

  const hay = `${query} ${lessonContext || ''}`.toLowerCase();
  const scored = courses
    .map((c) => {
      const slugNorm = c.slug.replace(/-/g, ' ');
      const titleNorm = c.title.toLowerCase();
      let score = 0;
      if (hay.includes(titleNorm)) score += 6;
      if (hay.includes(slugNorm)) score += 5;
      for (const part of slugNorm.split(' ')) {
        if (part.length >= 2 && new RegExp(`\\b${part}\\b`, 'i').test(hay)) score += 2;
      }
      return { slug: c.slug, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  return scored.map((x) => x.slug);
}

/**
 * Searches ONLY relevant course guide sections from public/guides/<lang>/<slug>.md.
 * Never returns whole courses; caps output to top 3 concise sections (~1800 chars max).
 */
export function findRelevantSections(
  query: string,
  lang: string,
  explicitCourseSlug?: string,
  lessonContext?: string
): GuideSection[] {
  const safeLang = VALID_LANGS.has(lang) ? lang : 'en';
  const tokens = tokenize(query);
  const candidateSlugs = detectCourseSlugs(query, explicitCourseSlug, lessonContext);
  const courses = coursesData as Array<{ slug: string; title: string }>;
  const titleMap = new Map(courses.map((c) => [c.slug, c.title]));

  if (candidateSlugs.length === 0) return [];

  const matches: GuideSection[] = [];
  for (const slug of candidateSlugs) {
    const filePath = path.join(process.cwd(), 'public', 'guides', safeLang, `${slug}.md`);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    const sections = splitMarkdownSections(raw);

    for (const sec of sections) {
      const headingLower = sec.heading.toLowerCase();
      const bodyLower = sec.content.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if (headingLower.includes(tok)) score += 4;
        if (bodyLower.includes(tok)) score += 1;
      }
      if (score > 0 || (explicitCourseSlug && sections.indexOf(sec) <= 1)) {
        matches.push({
          courseSlug: slug,
          courseTitle: titleMap.get(slug) || slug,
          heading: sec.heading,
          content: sec.content.slice(0, 650),
          score: score || 0.5,
        });
      }
    }
  }

  const top = matches.sort((a, b) => b.score - a.score).slice(0, 3);
  let total = 0;
  return top.filter((sec) => {
    if (total + sec.content.length > 1800 && total > 0) return false;
    total += sec.content.length;
    return true;
  });
}
