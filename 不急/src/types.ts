export interface Article {
  slug: string;
  title: string;
  date: string;
  category: '深耕' | '随想' | '碎片';
  excerpt: string;
  content: string;
  readTime: number; // in minutes
  oldArticleText?: string; // e.g., "这篇写于 2 年前，但依然值得读"
}

export interface Project {
  slug: string;
  title: string;
  tags: string[]; // e.g., ["翻译", "开源"]
  excerpt: string;
  description: string; // rich narrative introduction
  status: '进行中' | '已完成' | '归档';
  githubUrl?: string;
  docsUrl?: string;
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface PrivateLetter {
  id: string;
  senderName: string;
  content: string;
  date: string;
  stampPattern: 'pine' | 'river' | 'cloud' | 'lotus';
}

