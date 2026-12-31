'use client';

import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

export default function CourseGuidePanel({ slug }: { slug: string }) {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);
  const [open, setOpen] = useState(false);
  const [markdown, setMarkdown] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    fetch(`/guides/${language}/${slug}.md`)
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        if (!cancelled) setMarkdown(text);
      })
      .catch(() => {
        if (!cancelled) setMarkdown('');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, language, slug]);

  return (
    <Card style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <BookOpen size={20} color="var(--accent-primary)" />
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{t('completeGuideTitle')}</h2>
          <Badge variant="success">Offline</Badge>
        </div>
        <Button variant="secondary" onClick={() => setOpen((v) => !v)} style={{ gap: '0.35rem' }}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          {open ? t('hideGuide') : t('showGuide')}
        </Button>
      </div>

      {open && (
        <div style={{ lineHeight: 1.7, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          {loading ? (
            <p>{t('guideLoading')}</p>
          ) : markdown ? (
            <ReactMarkdown>{markdown}</ReactMarkdown>
          ) : (
            <p>{t('errorTitle')}</p>
          )}
        </div>
      )}
    </Card>
  );
}
