import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Flame, Heart } from 'lucide-react';

interface ExtendedComment {
  id: string;
  author: string;
  content: string;
  date: string;
  likes?: number;
}

interface GiscusMockProps {
  itemSlug: string;
}

const PSEUDONYMS = [
  '听雨客', '枕松人', '卧云子', '扫叶僧', '看潮生', 
  '烹茶子', '煨雪人', '一苇渡江', '浮萍客', '墨溪居士',
  '山中旧识', '叩石人', '拾花女', '避秦客', '不语禅'
];

export default function GiscusMock({ itemSlug }: GiscusMockProps) {
  const [comments, setComments] = useState<ExtendedComment[]>([]);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  
  // Track user's own comments in this browser to allow deletion
  const [ownCommentIds, setOwnCommentIds] = useState<string[]>([]);
  // Track comments this user liked in this browser
  const [likedCommentIds, setLikedCommentIds] = useState<string[]>([]);

  // Load comments, likes, and own IDs from localStorage
  useEffect(() => {
    const key = `comments_${itemSlug}`;
    const stored = localStorage.getItem(key);
    
    // Load local history
    const storedOwn = localStorage.getItem('buji_own_comments');
    if (storedOwn) setOwnCommentIds(JSON.parse(storedOwn));
    
    const storedLiked = localStorage.getItem('buji_liked_comments');
    if (storedLiked) setLikedCommentIds(JSON.parse(storedLiked));

    if (stored) {
      setComments(JSON.parse(stored));
    } else {
      // Seed some beautiful, reflective initial comments for this article to feel rich
      const initialComments: Record<string, ExtendedComment[]> = {
        'slowing-down-relearning-code': [
          {
            id: 'seed-1',
            author: '晓风微雨',
            content: '读到“慢, 反而成了最快的高速公路”，不禁掩卷长思。在这个人人都想用三天速成、四天架构的时代，能沉下心来写三个月编译器的人太少了。这篇文章像一杯温热的清茶，洗去了我这几天的浮躁。',
            date: '2025-10-16 14:32',
            likes: 12
          },
          {
            id: 'seed-2',
            author: '工匠精神追寻者',
            content: '深有同感。用 C 语言手写一遍底层不仅重塑了对代码的理解，更重塑了写代码时的那份平静。非常赞赏这种不赶时间的态度。',
            date: '2025-10-17 09:15',
            likes: 8
          }
        ],
        'tool-metaphors-and-anxiety': [
          {
            id: 'seed-3',
            author: '平心静气',
            content: '以前每次按下 Ctrl+S 看见浏览器立即热重载，总觉得自己效率奇高。如今读完，才意识到这种极速反馈下，大脑里很少产生深度而完整的逻辑网，而是在一次次试错中形成了条件反射。看来，真要刻意制造一些“摩擦力”了。',
            date: '2026-03-11 18:24',
            likes: 15
          }
        ],
        'zen-and-motorcycle-maintenance': [
          {
            id: 'seed-4',
            author: '暮色看书人',
            content: '“良质，存在于你慢下来的那一刻。”这句话写得太好了。在 AI 满天飞的时代，那种静下心来仔细推敲每一个函数命名的手艺人乐趣，才是最难能可贵的编程精髓。',
            date: '2026-05-19 22:40',
            likes: 21
          }
        ]
      };

      const seeds = initialComments[itemSlug] || [];
      setComments(seeds);
      localStorage.setItem(key, JSON.stringify(seeds));
    }
  }, [itemSlug]);

  const generatePseudonym = () => {
    const randomIndex = Math.floor(Math.random() * PSEUDONYMS.length);
    setAuthor(PSEUDONYMS[randomIndex]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const newId = `comment_${Date.now()}`;
    const newComment: ExtendedComment = {
      id: newId,
      author: author.trim(),
      content: content.trim(),
      date: new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }),
      likes: 0
    };

    const updated = [...comments, newComment];
    setComments(updated);
    localStorage.setItem(`comments_${itemSlug}`, JSON.stringify(updated));

    // Update own list to allow deletion
    const newOwn = [...ownCommentIds, newId];
    setOwnCommentIds(newOwn);
    localStorage.setItem('buji_own_comments', JSON.stringify(newOwn));

    setAuthor('');
    setContent('');
  };

  const handleResonate = (commentId: string) => {
    if (likedCommentIds.includes(commentId)) return; // prevent duplicate resonate locally

    const updated = comments.map(c => {
      if (c.id === commentId) {
        return { ...c, likes: (c.likes || 0) + 1 };
      }
      return c;
    });

    setComments(updated);
    localStorage.setItem(`comments_${itemSlug}`, JSON.stringify(updated));

    const newLiked = [...likedCommentIds, commentId];
    setLikedCommentIds(newLiked);
    localStorage.setItem('buji_liked_comments', JSON.stringify(newLiked));
  };

  const handleDelete = (commentId: string) => {
    if (confirm('确认销毁此条留言？留言一旦在瓦罐中焚毁，无法复原。')) {
      const updated = comments.filter(c => c.id !== commentId);
      setComments(updated);
      localStorage.setItem(`comments_${itemSlug}`, JSON.stringify(updated));

      const updatedOwn = ownCommentIds.filter(id => id !== commentId);
      setOwnCommentIds(updatedOwn);
      localStorage.setItem('buji_own_comments', JSON.stringify(updatedOwn));
    }
  };

  return (
    <section className="mt-16 pt-12 border-t border-dashed border-buji-border select-none font-serif">
      {/* Title */}
      <h4 className="font-serif text-lg font-semibold text-buji-text mb-8 flex items-center justify-between">
        <span>🍂 共鸣与讨论 <span className="text-xs text-buji-muted font-normal">({comments.length})</span></span>
        <span className="text-[11px] text-buji-muted font-normal tracking-wider">匿名留言板 · 墨迹未干</span>
      </h4>

      {/* Comment list */}
      <div className="space-y-6 mb-10">
        <AnimatePresence>
          {comments.length === 0 ? (
            <p className="font-serif text-[14px] text-buji-muted italic text-center py-6">
              “千江有水千江月，此处尚无声。” 期待你的静心留言。
            </p>
          ) : (
            comments.map((comment) => {
              const isOwn = ownCommentIds.includes(comment.id);
              const isLiked = likedCommentIds.includes(comment.id);
              return (
                <motion.div 
                  key={comment.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-5 rounded-md bg-buji-light/20 border border-buji-border relative group hover:border-buji-accent/30 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between gap-4 mb-2 select-none">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[14px] text-buji-sub">
                        {comment.author}
                      </span>
                      {isOwn && (
                        <span className="text-[9px] bg-buji-accent/10 text-buji-accent px-1.5 py-0.2 rounded font-sans">
                          己出
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-buji-muted">
                      {comment.date}
                    </span>
                  </div>

                  <p className="text-[14px] text-buji-text leading-relaxed whitespace-pre-wrap select-text selection:bg-buji-accent/10">
                    {comment.content}
                  </p>

                  {/* Actions area */}
                  <div className="mt-3.5 flex items-center gap-4 justify-between border-t border-dashed border-buji-border/40 pt-2.5">
                    <button
                      onClick={() => handleResonate(comment.id)}
                      className={`flex items-center gap-1.5 text-xs transition-all cursor-pointer ${
                        isLiked 
                          ? 'text-buji-accent font-medium' 
                          : 'text-buji-muted hover:text-buji-accent'
                      }`}
                      title={isLiked ? "已共鸣" : "感同身受"}
                    >
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${isLiked ? 'bg-buji-accent/10' : 'bg-buji-light/50 group-hover:bg-buji-light'} transition-all`}>
                        <span className="text-[10px]">🈴</span>
                      </span>
                      <span>{comment.likes || 0} 共鸣</span>
                    </button>

                    {isOwn && (
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[11px] text-buji-muted hover:text-buji-accent transition-all cursor-pointer"
                        title="销毁留言"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>焚毁</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white/30 p-5 rounded-md border border-buji-border">
        <div className="text-xs text-buji-muted italic flex justify-between select-none">
          <span>留下你的只言片语，记录这一刻的沉淀与共鸣。</span>
          <span>免登录 · 匿名保护</span>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2.5 items-start sm:items-center">
          <input
            id="comment-author-input"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="雅号 / 称呼 (如: 听雨客)"
            className="w-full sm:w-1/2 p-3 text-[14px] bg-buji-light border border-buji-border rounded focus:outline-none focus:border-buji-accent placeholder-buji-muted/70 text-buji-text"
            maxLength={20}
            required
          />
          <button
            type="button"
            onClick={generatePseudonym}
            className="px-3.5 py-2.5 text-xs text-buji-sub hover:text-buji-accent bg-buji-light/60 hover:bg-buji-light border border-buji-border rounded cursor-pointer transition-all flex items-center gap-1 shrink-0"
            title="掷一次典雅雅号"
          >
            🎲 求个雅号
          </button>
        </div>

        <div>
          <textarea
            id="comment-content-textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="写下你的思考... (不急，慢慢组织语言，最高500字)"
            rows={4}
            className="w-full p-3 text-[14px] bg-buji-light border border-buji-border rounded focus:outline-none focus:border-buji-accent placeholder-buji-muted/70 text-buji-text leading-relaxed"
            maxLength={500}
            required
          />
        </div>

        <div className="flex justify-end pt-1">
          <button
            id="comment-submit-btn"
            type="submit"
            className="px-6 py-2.5 text-[13px] tracking-widest text-white bg-buji-accent border border-buji-accent hover:bg-transparent hover:text-buji-accent rounded transition-all cursor-pointer focus:outline-none"
          >
            落笔提交
          </button>
        </div>
      </form>
    </section>
  );
}

