import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import { findAppNavigation, findRelevantSections, GuideSection, NavMatch } from '@/lib/guideSearch';

const LANG_NAMES: Record<string, string> = {
  en: 'English',
  fr: 'French',
  es: 'Spanish',
  de: 'German',
  pt: 'Portuguese',
};

const FALLBACK_COPY: Record<string, { header: string; navHeader: string; empty: string; note: string }> = {
  en: {
    header: '### Relevant course notes (offline search)',
    navHeader: '### App navigation',
    empty: 'No matching local note section was found. Try naming a course (e.g., Python, React, Go, AI) or a page (Courses, Compilers, Projects & Resources, Settings).',
    note: '*Local model (Ollama) is not running. Install Ollama and pull `qwen2.5:1.5b` for full AI answers.*',
  },
  fr: {
    header: '### Sections pertinentes du cours (recherche hors ligne)',
    navHeader: '### Navigation dans l’application',
    empty: 'Aucune section locale correspondante trouvée. Mentionnez un cours (ex. Python, React, Go, IA) ou une page (Cours, Compilateurs, Projets et ressources, Paramètres).',
    note: '*Le modèle local (Ollama) n’est pas actif. Installez Ollama avec `qwen2.5:1.5b` pour des réponses IA complètes.*',
  },
  es: {
    header: '### Secciones relevantes del curso (búsqueda offline)',
    navHeader: '### Navegación en la app',
    empty: 'No se encontró ninguna sección local. Prueba nombrando un curso (ej. Python, React, Go, IA) o una página (Cursos, Compiladores, Proyectos y recursos, Configuración).',
    note: '*El modelo local (Ollama) no está activo. Instala Ollama con `qwen2.5:1.5b` para respuestas IA completas.*',
  },
  de: {
    header: '### Passende Kursabschnitte (Offline-Suche)',
    navHeader: '### App-Navigation',
    empty: 'Kein passender lokaler Abschnitt gefunden. Nenne einen Kurs (z. B. Python, React, Go, KI) oder eine Seite (Kurse, Compiler, Projekte & Ressourcen, Einstellungen).',
    note: '*Lokales Modell (Ollama) läuft nicht. Installiere Ollama mit `qwen2.5:1.5b` für vollständige KI-Antworten.*',
  },
  pt: {
    header: '### Seções relevantes do curso (busca offline)',
    navHeader: '### Navegação no app',
    empty: 'Nenhuma seção local encontrada. Mencione um curso (ex. Python, React, Go, IA) ou uma página (Cursos, Compiladores, Projetos e recursos, Configurações).',
    note: '*Modelo local (Ollama) não está em execução. Instale o Ollama com `qwen2.5:1.5b` para respostas IA completas.*',
  },
};

function formatGuideFallback(lang: string, sections: GuideSection[], navMatches: NavMatch[]): string {
  const copy = FALLBACK_COPY[lang] || FALLBACK_COPY.en;
  const parts: string[] = [];

  if (navMatches.length > 0) {
    parts.push(copy.navHeader);
    for (const n of navMatches) {
      parts.push(`- **${n.label}** → \`${n.path}\``);
    }
  }

  if (sections.length > 0) {
    parts.push(copy.header);
    for (const sec of sections) {
      parts.push(`#### ${sec.courseTitle} — ${sec.heading}\n${sec.content}`);
    }
  }

  if (parts.length === 0) {
    parts.push(copy.empty);
  }

  parts.push(copy.note);
  return parts.join('\n\n');
}

function buildSystemPrompt(
  langName: string,
  lessonContext: string,
  codeContext: string,
  sections: GuideSection[],
  navMatches: NavMatch[]
): string {
  const notesBlock = sections.length
    ? sections.map((s) => `[${s.courseTitle} — ${s.heading}]\n${s.content}`).join('\n\n')
    : 'None matched.';
  const navBlock = navMatches.length
    ? navMatches.map((n) => `- ${n.label}: ${n.path}`).join('\n')
    : '- Course Catalog: /courses\n- Compilers: /compilers\n- Projects & Resources: /resources\n- Career Hub: /career\n- Settings: /settings';

  return `You are the Code-Mentor assistant. Guide users around the app and answer technical questions concisely.
IMPORTANT: Always reply strictly in ${langName}.
Current context: ${lessonContext || 'General App Help'}

App routes:
${navBlock}

Relevant course note sections (use only what applies):
${notesBlock}
${codeContext ? `\nUser code snippet:\n\`\`\`\n${codeContext.slice(0, 600)}\n\`\`\`` : ''}`;
}

const LANG_NAMES2: Record<string, string> = {
  en: 'English',
  fr: 'French',
  es: 'Spanish',
  de: 'German',
  pt: 'Portuguese',
};

const LOCALIZED_INTRO: Record<string, (q: string, ctx: string) => string> = {
  fr: (q, ctx) => `### 🎓 Mentor IA (Mode hors ligne)\n\nVoici une analyse structurée pour **« ${q} »** dans la leçon **« ${ctx} »** :\n\n`,
  es: (q, ctx) => `### 🎓 Mentor IA (Modo sin conexión)\n\nAquí tienes un análisis estructurado para **«${q}»** en la lección **«${ctx}»**:\n\n`,
  de: (q, ctx) => `### 🎓 KI-Mentor (Offline-Modus)\n\nHier ist eine strukturierte Übersicht für **„${q}“** in der Lektion **„${ctx}“**:\n\n`,
  pt: (q, ctx) => `### 🎓 Mentor IA (Modo offline)\n\nAqui está uma análise estruturada para **«${q}»** na lição **«${ctx}»**:\n\n`,
};

const LOCALIZED_OUTRO: Record<string, string> = {
  fr: `\n\n*Réponse générée hors ligne en français. Connectez une clé API pour des réponses dynamiques complètes.*`,
  es: `\n\n*Respuesta generada sin conexión en español. Configura una clave API para respuestas dinámicas completas.*`,
  de: `\n\n*Offline-Antwort auf Deutsch. Verbinde einen API-Schlüssel für vollständige dynamische Antworten.*`,
  pt: `\n\n*Resposta gerada offline em português. Configure uma chave API para respostas dinâmicas completas.*`,
};

export async function POST(req: Request) {
  try {
    const { messages, codeContext, lessonContext, courseSlug, language } = await req.json();
    const lang = typeof language === 'string' && LANG_NAMES2[language] ? language : 'en';
    const langName = LANG_NAMES2[lang];
    const lastUserMessage =
      Array.isArray(messages) && messages.length > 0 ? String(messages[messages.length - 1].content || '') : '';

    // Retrieve ONLY the relevant note sections (never whole courses) + app navigation matches
    const sections = findRelevantSections(lastUserMessage, lang, courseSlug, lessonContext);
    const navMatches = findAppNavigation(lastUserMessage, lang);
    const systemPrompt = buildSystemPrompt(langName, lessonContext || '', codeContext || '', sections, navMatches);

    // 1. Primary: Local Ollama (qwen2.5:1.5b default, configurable via env)
    const ollamaUrl = (process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434').replace(/\/$/, '');
    const ollamaModel = process.env.OLLAMA_MODEL || 'qwen2.5:1.5b';

    try {
      const ollamaRes = await fetch(`${ollamaUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: ollamaModel,
          stream: true,
          messages: [{ role: 'system', content: systemPrompt }, ...(Array.isArray(messages) ? messages : [])],
        }),
        signal: AbortSignal.timeout(4000),
      });

      if (ollamaRes.ok && ollamaRes.body) {
        const reader = ollamaRes.body.getReader();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();

        const stream = new ReadableStream({
          async start(controller) {
            let buffer = '';
            try {
              while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';
                for (const line of lines) {
                  if (!line.trim()) continue;
                  try {
                    const parsed = JSON.parse(line);
                    const chunk = parsed?.message?.content;
                    if (chunk) controller.enqueue(encoder.encode(chunk));
                  } catch {
                    // ignore partial json line
                  }
                }
              }
            } finally {
              controller.close();
            }
          },
        });

        return new Response(stream, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'X-Chat-Mode': 'ollama',
          },
        });
      }
    } catch {
      // Ollama not installed/running — fall through to Anthropic or offline guide search
    }

    // 2. Optional: Anthropic API if a real key is configured
    const apiKey = process.env.ANTHROPIC_API_KEY || '';
    if (apiKey && !apiKey.includes('mock-key')) {
      try {
        const anthropic = new Anthropic({ apiKey });
        const stream = await anthropic.messages.create({
          model: 'claude-haiku-4-20250414',
          max_tokens: 768,
          system: systemPrompt,
          messages: messages,
          stream: true,
        });

        const encoder = new TextEncoder();
        const customReadable = new ReadableStream({
          async start(controller) {
            for await (const chunk of stream) {
              if (chunk.type === 'content_block_delta' && 'text' in chunk.delta) {
                controller.enqueue(encoder.encode(chunk.delta.text));
              }
            }
            controller.close();
          },
        });

        return new Response(customReadable, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'X-Chat-Mode': 'anthropic',
          },
        });
      } catch {
        // Fall through to offline guide search
      }
    }

    // 3. Offline fallback: ONLY relevant course-guide sections + app navigation links
    const fallbackText = formatGuideFallback(lang, sections, navMatches);
    return new Response(fallbackText, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Chat-Mode': 'guide-search',
      },
    });
  } catch (error) {
    console.error('AI chat route error:', error);
    return NextResponse.json({ error: 'AI Tutor service is currently unavailable.' }, { status: 500 });
  }
}
