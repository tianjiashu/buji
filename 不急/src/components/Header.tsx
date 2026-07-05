import React, { useState } from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string, slug?: string) => void;
}

export default function Header({ currentView, onNavigate }: HeaderProps) {
  const [showSlogan, setShowSlogan] = useState(false);

  const navItems = [
    { id: 'writing', label: '随笔' },
    { id: 'works', label: '作品' },
    { id: 'about', label: '关于' },
    { id: 'design-system', label: '设计规范' },
  ];

  return (
    <header className="w-full border-b border-buji-border py-8 mb-12 sm:mb-16">
      <div className="max-w-[680px] mx-auto px-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4">
        {/* Logo and Slogan */}
        <div className="flex items-baseline gap-4">
          <button
            id="logo-btn"
            onClick={() => onNavigate('home')}
            onMouseEnter={() => setShowSlogan(true)}
            onMouseLeave={() => setShowSlogan(false)}
            className="font-serif text-2xl sm:text-3xl font-bold text-buji-text tracking-widest hover:text-buji-accent cursor-pointer select-none focus:outline-none"
          >
            《不急》
          </button>
          
          <span 
            className={`font-serif text-xs text-buji-muted tracking-wider duration-700 ease-out transition-all ${
              showSlogan ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
            } hidden md:inline-block`}
          >
            人生是长跑，不是冲刺。
          </span>
        </div>

        {/* Navigation items */}
        <nav className="flex items-center gap-6 sm:gap-8">
          {navItems.map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`font-serif text-[15px] cursor-pointer focus:outline-none pb-1 relative transition-all ${
                currentView === item.id || (item.id === 'writing' && currentView === 'writing-detail') || (item.id === 'works' && currentView === 'works-detail')
                  ? 'text-buji-accent font-medium'
                  : 'text-buji-text hover:text-buji-accent'
              }`}
            >
              {item.label}
              {(currentView === item.id || (item.id === 'writing' && currentView === 'writing-detail') || (item.id === 'works' && currentView === 'works-detail')) && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-buji-accent animate-fade-in" />
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
