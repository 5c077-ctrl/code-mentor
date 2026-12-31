'use client';

import Badge from '@/components/ui/Badge';
import ProjectsResourcesSection from '@/components/learn/ProjectsResourcesSection';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

export default function ResourcesPage() {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: '2.5rem', margin: 0 }}>{t('projectsAndResourcesTitle')}</h1>
          <Badge variant="success">14 {t('coursesCount')}</Badge>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>{t('projectsAndResourcesSubtitle')}</p>
      </header>

      <ProjectsResourcesSection />
    </div>
  );
}
