import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import LanguageSync from '@/components/layout/LanguageSync';
import OfflineBanner from '@/components/layout/OfflineBanner';
import ChatbotWidget from '@/components/layout/ChatbotWidget';

export const viewport: Viewport = {
  themeColor: '#8b5cf6',
};

export const metadata: Metadata = {
  title: 'Code-Mentor | Interactive Coding Education',
  description: 'Master programming languages, Git, Databases, Ethical Hacking, and AI through interactive lessons.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <LanguageSync />
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <Navbar />
            <div className="page-content">
              {children}
            </div>
            <Footer />
          </main>
        </div>
        <OfflineBanner />
        <ChatbotWidget />
      </body>
    </html>
  );
}
