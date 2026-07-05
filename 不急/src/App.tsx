import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMPLE_ARTICLES, SAMPLE_PROJECTS } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import WritingView from './components/WritingView';
import ArticleDetailView from './components/ArticleDetailView';
import WorksView from './components/WorksView';
import WorkDetailView from './components/WorkDetailView';
import AboutView from './components/AboutView';
import VisualDoc from './components/VisualDoc';

type ViewType = 'home' | 'writing' | 'writing-detail' | 'works' | 'works-detail' | 'about' | 'design-system';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [activeSlug, setActiveSlug] = useState<string | undefined>(undefined);

  // Simple routing helper
  const navigate = (view: string, slug?: string) => {
    setCurrentView(view as ViewType);
    setActiveSlug(slug);
    // Smoothly scroll to top on page switches
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render current active screen
  const renderViewContent = () => {
    switch (currentView) {
      case 'home':
        return <HomeView articles={SAMPLE_ARTICLES} onNavigate={navigate} />;
      case 'writing':
        return <WritingView articles={SAMPLE_ARTICLES} onNavigate={navigate} />;
      case 'writing-detail': {
        const article = SAMPLE_ARTICLES.find(a => a.slug === activeSlug);
        if (!article) {
          return (
            <div className="text-center py-20 font-serif">
              <p className="text-buji-muted italic mb-4">“文章在风中飘散，未能寻获。”</p>
              <button onClick={() => navigate('writing')} className="text-buji-accent underline cursor-pointer">返回随笔</button>
            </div>
          );
        }
        return <ArticleDetailView article={article} articles={SAMPLE_ARTICLES} onNavigate={navigate} />;
      }
      case 'works':
        return <WorksView projects={SAMPLE_PROJECTS} onNavigate={navigate} />;
      case 'works-detail': {
        const project = SAMPLE_PROJECTS.find(p => p.slug === activeSlug);
        if (!project) {
          return (
            <div className="text-center py-20 font-serif">
              <p className="text-buji-muted italic mb-4">“作坊中未找到该器物。”</p>
              <button onClick={() => navigate('works')} className="text-buji-accent underline cursor-pointer">返回作品</button>
            </div>
          );
        }
        return <WorkDetailView project={project} onNavigate={navigate} />;
      }
      case 'about':
        return <AboutView />;
      case 'design-system':
        return <VisualDoc />;
      default:
        return <HomeView articles={SAMPLE_ARTICLES} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-buji-bg text-buji-text flex flex-col selection:bg-buji-accent/15 selection:text-buji-text">
      {/* Top Header */}
      <Header currentView={currentView} onNavigate={navigate} />

      {/* Main Container */}
      <main className="flex-grow pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentView}-${activeSlug || 'none'}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="w-full"
          >
            {renderViewContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer onNavigate={navigate} />
    </div>
  );
}

