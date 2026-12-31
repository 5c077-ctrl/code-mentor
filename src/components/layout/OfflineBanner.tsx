'use client';

import { useEffect, useState } from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useLearnStore } from '@/store/useLearnStore';
import { useTranslation } from '@/lib/translations';

export default function OfflineBanner() {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);
  const flushPendingSync = useLearnStore((state) => state.flushPendingSync);
  const pendingCount = useLearnStore((state) => state.pendingSync.length);

  const [isOffline, setIsOffline] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    setIsOffline(!navigator.onLine);

    const handleOnline = () => {
      setIsOffline(false);
      flushPendingSync();
    };
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if (navigator.onLine) {
      flushPendingSync();
    }

    let refreshing = false;
    const handleControllerChange = () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);

      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          if (registration.waiting) {
            setWaitingWorker(registration.waiting);
          }

          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (!newWorker) return;

            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setWaitingWorker(newWorker);
              }
            });
          });
        })
        .catch(() => {
          // Ignore registration errors in unsupported environments
        });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
      }
    };
  }, [flushPendingSync]);

  const handleApplyUpdate = () => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    }
  };

  if (!isOffline && !waitingWorker) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1rem',
        right: '1rem',
        zIndex: 9998,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        maxWidth: '360px',
      }}
    >
      {isOffline && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.7rem 1rem',
            borderRadius: '12px',
            background: 'rgba(245, 158, 11, 0.16)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            backdropFilter: 'blur(12px)',
            color: '#fde68a',
            fontSize: '0.85rem',
            fontWeight: 600,
          }}
        >
          <WifiOff size={16} />
          <span>
            {t('offlineIndicator')}
            {pendingCount > 0 ? ` (${pendingCount} ${t('pendingSyncLabel')})` : ''}
          </span>
        </div>
      )}

      {waitingWorker && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            padding: '0.7rem 1rem',
            borderRadius: '12px',
            background: 'rgba(139, 92, 246, 0.2)',
            border: '1px solid rgba(139, 92, 246, 0.45)',
            backdropFilter: 'blur(12px)',
            color: '#ede9fe',
            fontSize: '0.85rem',
          }}
        >
          <span>{t('updateAvailable')}</span>
          <button
            type="button"
            onClick={handleApplyUpdate}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.35rem 0.7rem',
              borderRadius: '8px',
              border: 'none',
              background: '#8b5cf6',
              color: '#ffffff',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={13} /> {t('updateNow')}
          </button>
        </div>
      )}
    </div>
  );
}
