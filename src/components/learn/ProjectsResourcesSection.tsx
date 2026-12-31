'use client';

import { useState } from 'react';
import data from '@/data/projectsAndResources.json';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { ExternalLink, Lightbulb, BookOpen, Code2, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

interface ProjectItem {
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: string;
  concepts: string[];
  steps: string[];
  hints: string[];
}

interface ResourceItem {
  title: string;
  url: string;
  type: 'docs' | 'free';
}

interface Track {
  id: string;
  name: string;
  icon: string;
  projects: ProjectItem[];
  resources: ResourceItem[];
}

const tracks = data as Track[];

export default function ProjectsResourcesSection() {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);

  const [selectedId, setSelectedId] = useState<string>(tracks[0].id);
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const track = tracks.find((tr) => tr.id === selectedId) || tracks[0];
  const filteredProjects =
    levelFilter === 'all'
      ? track.projects
      : track.projects.filter((p) => p.level === levelFilter);

  const getLevelVariant = (lvl: string) => {
    if (lvl === 'beginner') return 'success' as const;
    if (lvl === 'intermediate') return 'warning' as const;
    return 'danger' as const;
  };

  const getLevelLabel = (lvl: string) => {
    if (lvl === 'beginner') return t('beginner');
    if (lvl === 'intermediate') return t('intermediate');
    return t('advanced');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Track selector pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {tracks.map((tr) => (
          <Button
            key={tr.id}
            variant={tr.id === selectedId ? 'primary' : 'secondary'}
            onClick={() => {
              setSelectedId(tr.id);
              setOpenHints({});
            }}
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.875rem', gap: '0.4rem' }}
          >
            <span>{tr.icon}</span>
            <span>{tr.name}</span>
          </Button>
        ))}
      </div>

      {/* Level filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
          <Button
            key={lvl}
            variant={levelFilter === lvl ? 'primary' : 'secondary'}
            onClick={() => setLevelFilter(lvl)}
            style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
          >
            {lvl === 'all' ? t('allCategories') : getLevelLabel(lvl)}
          </Button>
        ))}
      </div>

      {/* 6 Project Ideas */}
      <section>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Code2 size={22} color="var(--accent-primary)" /> {track.icon} {track.name} — {t('projectsTitle')} ({filteredProjects.length})
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {filteredProjects.map((proj) => {
            const key = `${track.id}-${proj.title}`;
            const showHint = Boolean(openHints[key]);
            return (
              <Card key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{proj.title}</h3>
                  <Badge variant={getLevelVariant(proj.level)}>{getLevelLabel(proj.level)}</Badge>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
                  <strong>{t('projectGoal')}:</strong> {proj.goal}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {proj.concepts.map((c) => (
                    <Badge key={c} variant="secondary">{c}</Badge>
                  ))}
                </div>

                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem' }}>{t('projectSteps')}:</div>
                  <ol style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {proj.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Button
                    variant="secondary"
                    onClick={() => setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }))}
                    style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem', gap: '0.35rem' }}
                  >
                    <Lightbulb size={14} color="#f59e0b" />
                    {t('projectHints')}
                    {showHint ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </Button>
                  {showHint && (
                    <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem', color: '#fde68a', fontSize: '0.825rem', lineHeight: 1.5 }}>
                      {proj.hints.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Official Documentation & Free Resources */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <BookOpen size={20} color="var(--accent-info)" />
          <h2 style={{ fontSize: '1.4rem', margin: 0 }}>{t('officialDocsAndFree')}</h2>
          <Badge variant="warning">{t('resourcesOnlineOnly')}</Badge>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {track.resources.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <Card hover style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{res.title}</div>
                  <Badge variant={res.type === 'docs' ? 'primary' : 'success'}>
                    {res.type === 'docs' ? t('resourceDocs') : t('resourceFree')}
                  </Badge>
                </div>
                <ExternalLink size={18} color="var(--text-secondary)" />
              </Card>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
