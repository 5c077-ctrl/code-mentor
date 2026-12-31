'use client';

import Link from 'next/link';
import { Home, BookOpen } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';
import styles from './not-found.module.css';

export default function NotFound() {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);

  return (
    <main className={styles.container}>
      <div className={`glass-panel ${styles.card}`}>
        <div className={styles.errorCode}>404</div>
        <h1 className={styles.title}>{t('notFoundTitle')}</h1>
        <p className={styles.desc}>
          {t('notFoundDesc')}
        </p>

        <div className={styles.btnGroup}>
          <Link href="/dashboard" className={styles.homeBtn}>
            <Home size={18} /> {t('goToDashboard')}
          </Link>
          <Link href="/courses" className={styles.secondaryBtn}>
            <BookOpen size={18} /> {t('exploreCourses')}
          </Link>
        </div>
      </div>
    </main>
  );
}
