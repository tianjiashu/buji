import React from 'react';
import { Article } from '../types';
import ArticleCard from './ArticleCard';

interface HomeViewProps {
  articles: Article[];
  onNavigate: (view: string, slug?: string) => void;
}

export default function HomeView({ articles, onNavigate }: HomeViewProps) {
  // Get latest 3 articles for the homepage
  const latestArticles = articles.slice(0, 3);

  return (
    <div className="max-w-[680px] mx-auto px-6 animate-fade-in select-none">
      {/* Quiet Welcome Section */}
      <section className="mb-16 text-center sm:text-left">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-buji-text leading-tight mb-4 tracking-wider">
          做一个减速的人
        </h2>
        <p className="font-serif text-[15px] sm:text-[16px] text-buji-muted leading-relaxed italic max-w-[600px]">
          「在这个快节奏、浮躁的时代，我们试图通过文字与代码，专注长期的积累。我们相信慢就是快，相信人生的质量，往往取决于那些不慌不忙的时刻。」
        </p>
      </section>

      {/* Main Timeline Header */}
      <div className="flex items-center justify-between border-b border-buji-border pb-3 mb-8">
        <h4 className="font-serif text-xs tracking-widest text-buji-accent uppercase font-semibold">
          最新随笔 (Timeline)
        </h4>
        <button
          id="view-all-writing-btn"
          onClick={() => onNavigate('writing')}
          className="font-serif text-xs text-buji-muted hover:text-buji-accent transition-colors focus:outline-none cursor-pointer"
        >
          查看全部章节 →
        </button>
      </div>

      {/* Latest Articles List */}
      <div className="space-y-4">
        {latestArticles.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            onClick={() => onNavigate('writing-detail', article.slug)}
          />
        ))}
      </div>

      {/* Quiet Quote Interstitial - book-like atmosphere */}
      <div className="my-20 p-8 sm:p-12 border-y border-dashed border-buji-border text-center">
        <p className="font-serif text-[16px] italic text-buji-text leading-loose">
          “要像树木一样，不催促自己的生长。树木静立于风暴中，相信夏日终将到来，而无须提前索取它的许诺。”
        </p>
        <span className="block mt-4 font-serif text-[12px] text-buji-muted tracking-widest">— 里尔克 《给青年诗人的信》</span>
      </div>
    </div>
  );
}
