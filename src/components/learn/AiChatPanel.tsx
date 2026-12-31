'use client';

import { useState, useRef, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Send, Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useTranslation } from '@/lib/translations';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AiChatPanelProps {
  currentCode: string;
  lessonContext: string;
  courseSlug?: string;
}

export default function AiChatPanel({ currentCode, lessonContext, courseSlug }: AiChatPanelProps) {
  const language = useLanguageStore((state) => state.language);
  const t = useTranslation(language);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: t('aiGreeting') }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatMode, setChatMode] = useState<string>('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].role === 'assistant'
        ? [{ role: 'assistant', content: t('aiGreeting') }]
        : prev
    );
  }, [language, t]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendCustomQuery = async (queryText: string) => {
    if (!queryText.trim() || isTyping) return;

    const newMessages = [...messages, { role: 'user' as const, content: queryText }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          codeContext: currentCode,
          lessonContext,
          courseSlug,
          language,
        })
      });

      const modeHeader = res.headers.get('X-Chat-Mode');
      if (modeHeader) setChatMode(modeHeader);

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantMsg = '';

      setMessages([...newMessages, { role: 'assistant', content: '' }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const text = decoder.decode(value);
        assistantMsg += text;
        
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { ...updated[updated.length - 1], content: assistantMsg };
          return updated;
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: t('aiError') }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = async () => {
    await sendCustomQuery(input);
  };

  return (
    <Card style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '1rem', gap: '1rem' }}>
      <div style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Bot color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{t('aiTutor')}</h3>
        </div>
        {chatMode && (
          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '999px', background: 'rgba(139, 92, 246, 0.16)', color: '#ddd6fe' }}>
            {chatMode === 'ollama' ? t('chatModeOllama') : chatMode === 'anthropic' ? t('chatModeApi') : t('chatModeOffline')}
          </span>
        )}
      </div>

      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '0.5rem' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', gap: '0.75rem', alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
            {msg.role === 'assistant' && (
              <div style={{ marginTop: '0.25rem' }}>
                <Bot size={20} color="var(--accent-primary)" />
              </div>
            )}
            <div style={{
              background: msg.role === 'user' ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              borderBottomRightRadius: msg.role === 'user' ? '2px' : '12px',
              borderBottomLeftRadius: msg.role === 'assistant' ? '2px' : '12px',
              color: 'white',
              lineHeight: 1.5,
              fontSize: '0.9375rem',
              border: msg.role === 'assistant' ? '1px solid var(--glass-border)' : 'none'
            }}>
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{ display: 'flex', gap: '0.75rem', alignSelf: 'flex-start' }}>
            <Bot size={20} color="var(--accent-primary)" />
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1rem', borderRadius: '12px', color: 'var(--text-secondary)' }}>
              {t('aiTyping')}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={t('askQuestion')}
          style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'white' }}
        />
        <Button onClick={handleSend} disabled={isTyping || !input.trim()} style={{ padding: '0.75rem' }}>
          <Send size={20} />
        </Button>
      </div>
    </Card>
  );
}
