import React, { useState } from 'react';
import { Article } from '../types';
import ArticleCard from './ArticleCard';

interface WritingViewProps {
  articles: Article[];
  onNavigate: (view: string, slug?: string) => void;
}

type CategoryFilter = '全部' | '深耕' | '随想' | '碎片';

export default function WritingView({ articles, onNavigate }: WritingViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('全部');

  const categories: CategoryFilter[] = ['全部', '深耕', '随想', '碎片'];

  const filteredArticles = selectedCategory === '全部'
    ? articles
    : articles.filter(a => a.category === selectedCategory);

  return (
    <div className="max-w-[680px] mx-auto px-6 animate-fade-in select-none">
      
      {/* Category Filter - Very light text links */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between border-b border-buji-border pb-4 mb-12 gap-4">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-buji-text">
          随笔章节
        </h2>
        
        <div className="flex items-center gap-4 sm:gap-6">
          {categories.map((cat) => (
            <button
              id={`category-filter-${cat}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`font-serif text-[13px] tracking-widest cursor-pointer focus:outline-none transition-all ${
                selectedCategory === cat
                  ? 'text-buji-accent font-medium underline underline-offset-4'
                  : 'text-buji-muted hover:text-buji-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Listing */}
      <div className="space-y-4">
        {filteredArticles.length === 0 ? (
          <p className="font-serif text-sm text-buji-muted italic text-center py-12">
            “此目录下尚无文字，不急，待墨迹干透。”
          </p>
        ) : (
          filteredArticles.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              onClick={() => onNavigate('writing-detail', article.slug)}
            />
          ))
        )}
      </div>

      {/* Decorative book sign-off */}
      {filteredArticles.length > 0 && (
        <div className="mt-20 flex justify-center items-center gap-3">
          <span className="w-12 h-[1px] bg-buji-border"></span>
          <span className="font-serif text-xs text-buji-muted tracking-widest">终章 / 慢即是快</span>
          <span className="w-12 h-[1px] bg-buji-border"></span>
        </div>
      )}
    </div>
  );
}
