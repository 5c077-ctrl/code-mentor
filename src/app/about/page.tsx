'use client';

import Card from '@/components/ui/Card';
import AuthorBanner from '@/components/ui/AuthorBanner';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

export default function AboutPage() {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);

  return (
    <div style={{ maxWidth: '950px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '2rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 800 }}>{t('aboutTitle')}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>
          {t('aboutSubtitle')}
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <AuthorBanner />

        <Card>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t('aboutMissionTitle')}</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>
            {t('aboutMissionBody')}
          </p>
        </Card>

        <Card>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t('aboutStackTitle')}</h2>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.7, paddingLeft: '1.5rem', fontSize: '1rem' }}>
            <li>{t('aboutStackFrontend')}</li>
            <li>{t('aboutStackBackend')}</li>
            <li>{t('aboutStackStyling')}</li>
            <li>{t('aboutStackState')}</li>
            <li>{t('aboutStackAi')}</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
