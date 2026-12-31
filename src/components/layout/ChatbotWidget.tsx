'use client';

import { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import AiChatPanel from '@/components/learn/AiChatPanel';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);

  return (
    <div style={{ position: 'fixed', bottom: '1rem', left: '1rem', zIndex: 9997 }}>
      {open && (
        <div style={{ width: '360px', maxWidth: '92vw', height: '460px', maxHeight: '72vh', marginBottom: '0.75rem' }}>
          <AiChatPanel currentCode="" lessonContext={t('chatGlobalContext')} />
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t('chatCloseLabel') : t('chatOpenLabel')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.7rem 1rem',
          borderRadius: '999px',
          border: '1px solid rgba(139, 92, 246, 0.5)',
          background: '#8b5cf6',
          color: '#ffffff',
          fontWeight: 600,
          fontSize: '0.875rem',
          cursor: 'pointer',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.35)',
        }}
      >
        {open ? <X size={18} /> : <MessageSquare size={18} />}
        <span>{t('aiTutor')}</span>
      </button>
    </div>
  );
}
