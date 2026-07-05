import React, { useEffect } from 'react';
import { Project } from '../types';

interface WorkDetailViewProps {
  project: Project;
  onNavigate: (view: string, slug?: string) => void;
}

export default function WorkDetailView({ project, onNavigate }: WorkDetailViewProps) {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.slug]);

  // Status helper
  const getStatusStyle = (status: Project['status']) => {
    switch (status) {
      case '进行中':
        return 'text-buji-accent bg-buji-accent/5 border-buji-accent/20';
      case '已完成':
        return 'text-buji-sub bg-buji-sub/5 border-buji-sub/20';
      case '归档':
        return 'text-buji-muted bg-buji-light border-buji-border';
      default:
        return 'text-buji-muted bg-buji-light border-buji-border';
    }
  };

  // Helper to parse double newlines into beautiful paragraphs
  const renderNarrative = (text: string) => {
    return text.split('\n\n').map((block, idx) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={idx} className="font-serif text-[17px] sm:text-[18px] font-semibold text-buji-text mt-8 mb-4 tracking-wide">
            {trimmed.replace('### ', '')}
          </h4>
        );
      }

      if (trimmed.startsWith('- ')) {
        const items = trimmed.split('\n').map(item => item.replace(/^- /, '').trim());
        return (
          <ul key={idx} className="list-disc pl-6 space-y-3 my-6 font-serif text-[15px] leading-relaxed text-buji-text">
            {items.map((li, liIdx) => (
              <li key={liIdx}>{li}</li>
            ))}
          </ul>
        );
      }

      return (
        <p key={idx} className="font-serif text-[15px] sm:text-[16px] text-buji-text leading-[1.85] mb-6 text-justify">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="max-w-[760px] mx-auto px-6 animate-fade-in select-none">
      
      {/* Back button */}
      <button
        id="project-back-btn"
        onClick={() => onNavigate('works')}
        className="font-serif text-xs text-buji-muted hover:text-buji-accent transition-colors pb-1 mb-10 focus:outline-none cursor-pointer inline-flex items-center gap-1"
      >
        ← 返回作品列表
      </button>

      {/* Grid Layout (Desktop Left Side Info, Right Side narrative) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Left Column: Fixed Information Panel */}
        <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-dashed border-buji-border pb-8 md:pb-0 md:pr-8 space-y-6">
          
          {/* Project Title */}
          <div>
            <span className="font-mono text-[11px] text-buji-muted tracking-widest uppercase font-medium">作品志</span>
            <h1 className="font-serif text-2xl font-bold text-buji-text mt-1 leading-snug">
              {project.title}
            </h1>
          </div>

          {/* Status Badger */}
          <div className="space-y-1">
            <span className="block text-[11px] text-buji-muted font-serif">当前进度状态:</span>
            <span className={`inline-block font-serif text-[11px] px-2 py-0.5 rounded border ${getStatusStyle(project.status)}`}>
              {project.status}
            </span>
          </div>

          {/* Tags */}
          <div className="space-y-1.5">
            <span className="block text-[11px] text-buji-muted font-serif">工艺/媒介分类:</span>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="font-serif text-[11px] text-buji-text bg-buji-light px-2 py-0.5 rounded border border-buji-border"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Actions / Links */}
          <div className="pt-4 space-y-3">
            {project.docsUrl && (
              <a
                id="docs-link"
                href={project.docsUrl}
                onClick={(e) => {
                  if (project.docsUrl === '#') {
                    e.preventDefault();
                    alert('正在为您翻阅在线文档。在墨色铅字中安歇。');
                  }
                }}
                className="block w-full text-center py-2.5 px-4 font-serif text-[13px] tracking-widest text-white bg-buji-accent border border-buji-accent hover:bg-transparent hover:text-buji-accent transition-all rounded select-none cursor-pointer"
              >
                阅读文档 →
              </a>
            )}
            
            {project.githubUrl && (
              <a
                id="github-link"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-2.5 px-4 font-serif text-[13px] tracking-widest text-buji-text border border-buji-border bg-buji-light/50 hover:bg-white hover:text-buji-accent transition-all rounded select-none"
              >
                GitHub 仓库
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Narrative Storytelling block */}
        <div className="md:col-span-2">
          {/* Excerpt Summary Card */}
          <div className="p-5 bg-buji-light/45 rounded border border-buji-border mb-8">
            <p className="font-serif text-[14px] sm:text-[15px] italic text-buji-sub leading-relaxed">
              “{project.excerpt}”
            </p>
          </div>

          {/* Backstory Markdown-like narrative rendering */}
          <div className="prose-paper-narrative">
            {renderNarrative(project.description)}
          </div>
        </div>
      </div>

      {/* Decorative separator */}
      <div className="mt-20 border-t border-dashed border-buji-border pt-8 text-center select-none">
        <p className="font-serif text-xs text-buji-muted italic">
          “造物即是与自我的静默对话。”
        </p>
      </div>
    </div>
  );
}
