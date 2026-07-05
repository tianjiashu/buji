import React from 'react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-buji-border mt-24 py-12 text-center text-xs sm:text-[13px] text-buji-muted font-serif">
      <div className="max-w-[680px] mx-auto px-6 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
        {/* Copyright */}
        <div>
          <span>© {currentYear} 《不急》. </span>
          <span className="italic">以字为凭，静待风来。</span>
        </div>

        {/* Quiet footer navigation links */}
        <div className="flex items-center gap-6">
          <a
            id="footer-github"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-buji-accent transition-colors"
          >
            GitHub
          </a>
          <a
            id="footer-rss"
            href="#rss"
            onClick={(e) => {
              e.preventDefault();
              alert('已为您订阅《不急》的 RSS 频道。在慢节奏的阅读器中再见。');
            }}
            className="hover:text-buji-accent transition-colors"
          >
            RSS 订阅
          </a>
          <button
            id="footer-ds"
            onClick={() => onNavigate('design-system')}
            className="hover:text-buji-accent transition-colors cursor-pointer focus:outline-none"
          >
            视觉设计规范
          </button>
        </div>
      </div>
    </footer>
  );
}
