'use client';

import Card from '@/components/ui/Card';
import { Shield } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

export default function PrivacyPage() {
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
          <Shield size={28} />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>{t('privacyPolicy')}</h1>
        <p style={{ color: 'var(--text-secondary)' }}>{t('legalLastUpdated')}: 2026-12-31</p>
      </header>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('privacyDataTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('privacyDataBody')}</p>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('privacyLocalTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('privacyLocalBody')}</p>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('privacyThirdPartyTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('privacyThirdPartyBody')}</p>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('privacyContactTitle')}</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t('privacyContactBody')}</p>
      </Card>
    </div>
  );
}
