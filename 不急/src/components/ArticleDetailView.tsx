import React, { useState, useEffect } from 'react';
import { Article } from '../types';
import GiscusMock from './GiscusMock';

interface ArticleDetailViewProps {
  article: Article;
  articles: Article[];
  onNavigate: (view: string, slug?: string) => void;
}

// Inline formatting helper for bold and inline code
function parseInlineFormatting(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-buji-accent">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="font-mono text-[13px] bg-buji-light px-1.5 py-0.5 rounded text-buji-accent font-medium">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

interface CodeBlockProps {
  code: string;
  lang?: string;
  key?: React.Key;
}

// Low-contrast code block with copying capability
function CodeBlock({ code, lang }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-8 border border-buji-border rounded overflow-hidden bg-buji-light/20">
      <div className="flex items-center justify-between bg-buji-light px-4 py-2 text-xs text-buji-muted font-mono select-none border-b border-buji-border">
        <span>{lang || 'code'}</span>
        <button
          onClick={handleCopy}
          className="hover:text-buji-accent text-buji-muted cursor-pointer transition-colors focus:outline-none text-[11px]"
        >
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="p-5 overflow-x-auto text-[13px] sm:text-xs font-mono text-buji-text leading-relaxed">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}

export default function ArticleDetailView({ article, articles, onNavigate }: ArticleDetailViewProps) {
  // Find current index to provide next/previous chapter links
  const currentIndex = articles.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.slug]);

  // Format date elegantly
  const formatDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[0]} 年 ${parseInt(parts[1])} 月 ${parseInt(parts[2])} 日`;
    }
    return dateStr;
  };

  // Custom high-fidelity Markdown renderer for book aesthetic
  const renderMarkdown = (text: string) => {
    const tokens: { type: 'code' | 'markdown'; content: string; lang?: string }[] = [];
    const regex = /```(.*?)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({
          type: 'markdown',
          content: text.slice(lastIndex, match.index),
        });
      }
      tokens.push({
        type: 'code',
        lang: match[1]?.trim() || 'text',
        content: match[2],
      });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      tokens.push({
        type: 'markdown',
        content: text.slice(lastIndex),
      });
    }

    let isFirstParagraph = true;

    return tokens.map((token, tokenIdx) => {
      if (token.type === 'code') {
        return <CodeBlock key={tokenIdx} code={token.content} lang={token.lang} />;
      } else {
        const blocks = token.content.split('\n\n');
        return blocks.map((block, blockIdx) => {
          const trimmed = block.trim();
          if (!trimmed) return null;

          // H3 headings
          if (trimmed.startsWith('### ')) {
            return (
              <h4 key={`${tokenIdx}-${blockIdx}`} className="font-serif text-[18px] sm:text-[20px] font-semibold text-buji-text mt-12 mb-5 tracking-wide leading-snug">
                {trimmed.replace('### ', '')}
              </h4>
            );
          }

          // H2 headings
          if (trimmed.startsWith('## ')) {
            return (
              <h3 key={`${tokenIdx}-${blockIdx}`} className="font-serif text-[21px] sm:text-[23px] font-semibold text-buji-text mt-14 mb-6 tracking-wide leading-snug text-center">
                {trimmed.replace('## ', '')}
              </h3>
            );
          }

          // Blockquotes
          if (trimmed.startsWith('> ')) {
            const quoteText = trimmed
              .split('\n')
              .map((line) => line.replace(/^>\s?/, '').trim())
              .join('\n');
            return (
              <blockquote
                key={`${tokenIdx}-${blockIdx}`}
                className="border-l-2 border-buji-accent pl-5 py-2 my-8 bg-buji-light/20 text-[15px] sm:text-[16px] text-buji-text italic leading-relaxed"
              >
                {quoteText}
              </blockquote>
            );
          }

          // Lists
          if (trimmed.startsWith('- ')) {
            const items = trimmed.split('\n').map((item) => item.replace(/^-\s?/, '').trim());
            return (
              <ul
                key={`${tokenIdx}-${blockIdx}`}
                className="list-disc pl-6 space-y-3 my-6 font-serif text-[15px] sm:text-[16px] leading-relaxed text-buji-text"
              >
                {items.map((li, liIdx) => (
                  <li key={liIdx}>{parseInlineFormatting(li)}</li>
                ))}
              </ul>
            );
          }

          // Line break separators
          if (trimmed === '---') {
            return <div key={`${tokenIdx}-${blockIdx}`} className="my-10 border-b border-dashed border-buji-border"></div>;
          }

          // First paragraph styles - larger lead text for pacing
          if (isFirstParagraph) {
            isFirstParagraph = false;
            return (
              <p
                key={`${tokenIdx}-${blockIdx}`}
                className="font-serif text-[18px] sm:text-[20px] text-buji-sub font-medium leading-[1.9] mb-8 italic"
              >
                {parseInlineFormatting(trimmed)}
              </p>
            );
          }

          // Standard paragraphs
          return (
            <p
              key={`${tokenIdx}-${blockIdx}`}
              className="font-serif text-[16px] sm:text-[17px] text-buji-text leading-[1.95] mb-8 tracking-wide text-justify"
            >
              {parseInlineFormatting(trimmed)}
            </p>
          );
        });
      }
    });
  };

  return (
    <div className="max-w-[680px] mx-auto px-6 animate-fade-in">
      
      {/* Back button */}
      <button
        id="detail-back-btn"
        onClick={() => onNavigate('writing')}
        className="font-serif text-xs text-buji-muted hover:text-buji-accent transition-colors pb-1 mb-8 focus:outline-none cursor-pointer inline-flex items-center gap-1"
      >
        ← 返回随笔章节
      </button>

      {/* 1 Year Old Warning (Not arrogant, tiny grey text) */}
      {article.oldArticleText && (
        <div className="mb-8 p-4 bg-buji-light/50 border border-buji-border rounded text-center font-serif text-xs text-buji-muted select-none">
          {article.oldArticleText}
        </div>
      )}

      {/* Big Title Block */}
      <header className="text-center my-12 sm:my-16 select-none">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="font-serif text-xs tracking-widest text-buji-accent uppercase font-semibold bg-buji-light/80 px-2 py-0.5 rounded">
            {article.category}
          </span>
          <span className="text-xs text-buji-muted">·</span>
          <time className="font-mono text-xs text-buji-muted">{formatDate(article.date)}</time>
        </div>
        
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-buji-text leading-tight tracking-wide mb-8">
          {article.title}
        </h1>

        <div className="w-16 h-[1.5px] bg-buji-accent/30 mx-auto"></div>
      </header>

      {/* Main Content Body */}
      <article className="prose-paper">
        {renderMarkdown(article.content)}
      </article>

      {/* Meta Footer */}
      <div className="mt-12 pt-6 border-t border-buji-border flex flex-wrap items-center justify-between gap-4 text-xs text-buji-muted font-serif select-none">
        <div>
          <span>读完约需 {article.readTime} 分钟 </span>
          <span>· 字里行间，唯静能入</span>
        </div>
        <div className="flex gap-2">
          <span className="px-2 py-0.5 bg-buji-light rounded border border-buji-border">#{article.category}</span>
          <span className="px-2 py-0.5 bg-buji-light rounded border border-buji-border">#手艺人</span>
        </div>
      </div>

      {/* Book Pagination (上一章 / 下一章) */}
      <nav className="my-16 flex items-center justify-between border-y border-dashed border-buji-border py-6 select-none">
        <div>
          {prevArticle ? (
            <button
              id="prev-chapter-btn"
              onClick={() => onNavigate('writing-detail', prevArticle.slug)}
              className="text-left font-serif text-[14px] text-buji-text hover:text-buji-accent transition-colors cursor-pointer focus:outline-none"
            >
              <span className="block text-[11px] text-buji-muted mb-1">上一章</span>
              《{prevArticle.title}》
            </button>
          ) : (
            <span className="text-xs text-buji-muted font-serif italic">这是第一章</span>
          )}
        </div>
        
        <div className="text-right">
          {nextArticle ? (
            <button
              id="next-chapter-btn"
              onClick={() => onNavigate('writing-detail', nextArticle.slug)}
              className="text-right font-serif text-[14px] text-buji-text hover:text-buji-accent transition-colors cursor-pointer focus:outline-none"
            >
              <span className="block text-[11px] text-buji-muted mb-1">下一章</span>
              《{nextArticle.title}》
            </button>
          ) : (
            <span className="text-xs text-buji-muted font-serif italic">已是最新一章</span>
          )}
        </div>
      </nav>

      {/* Giscus Comments Section */}
      <GiscusMock itemSlug={article.slug} />
    </div>
  );
}
