'use client';

import Card from '@/components/ui/Card';
import { FileText } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

export default function TermsPage() {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '1rem 0 2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <div style={{
          display: 'inline-flex',
          padding: '0.85rem',
          background: 'rgba(99, 102, 241, 0.15)',
          borderRadius: '16px',
          marginBottom: '0.75rem',
          color: 'var(--accent-primary)',
        }}>
          <FileText size={28} />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>{t('termsOfService')}</h1>
        <p style={{ color: 'var(--text-secondary)' }}>{t('legalLastUpdated')}: 2026-12-31</p>
      </header>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('termsAcceptTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('termsAcceptBody')}</p>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('termsUseTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('termsUseBody')}</p>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('termsContentTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('termsContentBody')}</p>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('termsOfflineTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('termsOfflineBody')}</p>
      </Card>
    </div>
  );
}
