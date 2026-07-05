import React from 'react';
import { Project } from '../types';

interface WorksViewProps {
  projects: Project[];
  onNavigate: (view: string, slug?: string) => void;
}

export default function WorksView({ projects, onNavigate }: WorksViewProps) {
  // Helpers for project status badge colors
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

  return (
    <div className="max-w-[680px] mx-auto px-6 animate-fade-in select-none">
      
      {/* Page Header */}
      <div className="border-b border-buji-border pb-4 mb-12">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-buji-text">
          作坊与积淀 (Works)
        </h2>
        <p className="font-serif text-xs sm:text-sm text-buji-muted mt-2">
          这里记录了我利用业余时间雕琢的一些小玩意。不为流量，不求炫耀，只在乎在造物的过程中是否获得了内心的安宁。
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-10">
        {projects.map((project) => (
          <div
            id={`project-card-${project.slug}`}
            key={project.slug}
            onClick={() => onNavigate('works-detail', project.slug)}
            className="group block cursor-pointer p-6 sm:p-8 rounded-lg bg-white/45 hover:bg-white/95 border border-buji-border shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            {/* Top row: tags and status */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              {/* Secondary Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="font-serif text-[11px] text-buji-muted bg-buji-light px-2 py-0.5 rounded-sm border border-buji-border/40"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Status Tag */}
              <span className={`font-serif text-[11px] px-2 py-0.5 rounded border ${getStatusStyle(project.status)}`}>
                {project.status}
              </span>
            </div>

            {/* Project Title */}
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-buji-text leading-tight mb-3 group-hover:text-buji-accent transition-colors">
              {project.title}
            </h3>

            {/* One-sentence summary (Italics, like book endorsements) */}
            <p className="font-serif text-[14px] italic text-buji-muted leading-relaxed mb-4 pl-4 border-l border-buji-accent/20">
              {project.excerpt}
            </p>

            {/* Tap to enter link indicator */}
            <div className="flex justify-end select-none">
              <span className="font-serif text-[11px] text-buji-accent group-hover:underline underline-offset-4 tracking-widest uppercase font-medium">
                查看研习志 →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer separator */}
      <div className="mt-20 text-center text-xs text-buji-muted font-serif italic">
        “以手作心，千锤百炼。”
      </div>
    </div>
  );
}
