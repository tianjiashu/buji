import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: () => void;
  key?: React.Key;
}

export default function ArticleCard({ article, onClick }: ArticleCardProps) {
  // Format publication date beautifully (e.g., "2025年10月15日")
  const formatDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[0]} 年 ${parseInt(parts[1])} 月 ${parseInt(parts[2])} 日`;
    }
    return dateStr;
  };

  return (
    <article 
      id={`article-card-${article.slug}`}
      onClick={onClick}
      className="group block cursor-pointer py-10 border-b border-dashed border-buji-border last:border-0 select-none"
    >
      {/* Category Tag */}
      <div className="flex items-center gap-3 mb-3">
        <span className="font-serif text-[11px] tracking-widest text-buji-accent uppercase font-medium bg-buji-light/50 px-2 py-0.5 rounded-sm">
          {article.category}
        </span>
        <time className="font-mono text-xs text-buji-muted">
          {formatDate(article.date)}
        </time>
        <span className="text-[10px] text-buji-muted font-serif">· {article.readTime} 分钟阅读</span>
      </div>

      {/* Heading */}
      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-buji-text leading-snug tracking-normal mb-4 group-hover:text-buji-accent transition-colors duration-300">
        {article.title}
      </h3>

      {/* Excerpt - styled like book's frontispiece recommend statement */}
      <p className="font-serif text-[14px] sm:text-[15px] italic text-buji-muted leading-relaxed pl-4 border-l border-buji-accent/30 tracking-wide">
        {article.excerpt}
      </p>
    </article>
  );
}
