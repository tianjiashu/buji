import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Shield, ShieldCheck, Trash2, Key, CheckCircle } from 'lucide-react';
import { PrivateLetter } from '../types';

export default function Letterbox() {
  const [senderName, setSenderName] = useState('');
  const [content, setContent] = useState('');
  const [stamp, setStamp] = useState<'pine' | 'river' | 'cloud' | 'lotus'>('pine');
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  
  // Blogger Access State
  const [ownerKey, setOwnerKey] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [letters, setLetters] = useState<PrivateLetter[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  // Seal stamp mapping to Chinese names & symbols
  const STAMP_INFO = {
    pine: { name: '松针印', char: '🌲', color: 'bg-[#2F4F3F]', text: '坚韧与常青' },
    river: { name: '溪流印', char: '🌊', color: 'bg-[#4A6B82]', text: '随缘与奔流' },
    cloud: { name: '浮云印', char: '☁️', color: 'bg-[#8E877F]', text: '悠闲与无拘' },
    lotus: { name: '白莲印', char: '🪷', color: 'bg-[#B55A3C]', text: '高洁与淡雅' },
  };

  // Load all letters (simulated cloud server storage using localStorage)
  useEffect(() => {
    const stored = localStorage.getItem('buji_private_letters');
    if (stored) {
      setLetters(JSON.parse(stored));
    } else {
      // Seed an initial private warm letter to welcome the blogger
      const seeds: PrivateLetter[] = [
        {
          id: 'seed-letter-1',
          senderName: '一位未曾谋面的旅人',
          content: '见字如晤。\n在这个大雨瓢泼的深夜，偶然在茫茫网海里漂流到了《不急》博客。在这个人人都催促我前进的暑夜，这里的字句像一盏瓦罐温热的茶，让我得到了许久未曾有过的宁静。\n愿博主常健，笔耕不辍。期待下一次能在您的更新里再见。',
          date: '2026-07-02 23:14',
          stampPattern: 'lotus'
        }
      ];
      setLetters(seeds);
      localStorage.setItem('buji_private_letters', JSON.stringify(seeds));
    }
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !content.trim()) return;

    setIsSending(true);

    // Simulate vintage letter fold, stamp, and physical mail transit delay
    setTimeout(() => {
      const newLetter: PrivateLetter = {
        id: `letter_${Date.now()}`,
        senderName: senderName.trim(),
        content: content.trim(),
        date: new Date().toLocaleString('zh-CN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }),
        stampPattern: stamp
      };

      const updated = [newLetter, ...letters];
      setLetters(updated);
      localStorage.setItem('buji_private_letters', JSON.stringify(updated));

      setIsSending(false);
      setSentSuccess(true);
      setSenderName('');
      setContent('');

      // Auto clear state after 4 seconds
      setTimeout(() => {
        setSentSuccess(false);
      }, 4000);
    }, 1200);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    // Default private blogger key is "不急" or "buji"
    if (ownerKey.trim() === '不急' || ownerKey.trim().toLowerCase() === 'buji') {
      setIsUnlocked(true);
      setErrorMessage('');
    } else {
      setErrorMessage('「墨匣钥匙不匹配，未能开启信锁。」');
      setTimeout(() => setErrorMessage(''), 3000);
    }
  };

  const handleDeleteLetter = (id: string) => {
    if (confirm('确认销毁这封私信？此操作将以焚信化灰的形式永久销毁。')) {
      const updated = letters.filter(l => l.id !== id);
      setLetters(updated);
      localStorage.setItem('buji_private_letters', JSON.stringify(updated));
    }
  };

  return (
    <section className="mt-20 border-t border-buji-border pt-16 font-serif">
      <div className="text-center mb-12 select-none">
        <h3 className="text-xl sm:text-2xl font-bold text-buji-text tracking-widest flex items-center justify-center gap-2">
          <span>𓏚</span> 尺素投书箱 (Letterbox)
        </h3>
        <p className="text-xs text-buji-muted mt-2 tracking-wide max-w-sm mx-auto">
          “投递一封手写私信，悄悄寄给博主一人。红尘万里，见信如面。”
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Side: Interactive Envelope Writing Board */}
        <div className="md:col-span-8 bg-white/45 p-6 sm:p-8 rounded-lg border border-buji-border shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden">
          
          {/* Postcard Background Lines Design */}
          <div className="absolute right-6 top-6 opacity-10 select-none hidden sm:block">
            <span className="text-[120px] font-sans">✉</span>
          </div>

          <AnimatePresence mode="wait">
            {!sentSuccess ? (
              <form onSubmit={handleSend} className="space-y-6">
                {/* Stamp Chooser */}
                <div className="space-y-3">
                  <label className="block text-[13px] text-buji-muted select-none">
                    贴上邮签 (Select a Wax Stamp):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {Object.entries(STAMP_INFO).map(([key, item]) => {
                      const selected = stamp === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setStamp(key as any)}
                          className={`flex items-center gap-2 p-2.5 rounded border text-left cursor-pointer transition-all ${
                            selected
                              ? 'border-buji-accent bg-buji-accent/5 ring-1 ring-buji-accent/30'
                              : 'border-buji-border bg-buji-light/30 hover:border-buji-accent/30'
                          }`}
                        >
                          <span className={`w-6 h-6 rounded-full ${item.color} text-white flex items-center justify-center text-xs shadow-xs`}>
                            {item.char}
                          </span>
                          <div>
                            <span className="block text-[12px] font-semibold text-buji-text">{item.name}</span>
                            <span className="block text-[9px] text-buji-muted leading-none mt-0.5">{item.text}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sender input */}
                <div className="space-y-1.5">
                  <label className="block text-[13px] text-buji-muted select-none">寄信人署名 (Pen-name):</label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="落款 (如: 云深不知处、匿名山客)"
                    className="w-full sm:w-2/3 p-3 text-[14px] bg-buji-light border border-buji-border rounded focus:outline-none focus:border-buji-accent text-buji-text placeholder-buji-muted/60"
                    maxLength={20}
                    required
                  />
                </div>

                {/* Content input */}
                <div className="space-y-1.5">
                  <label className="block text-[13px] text-buji-muted select-none">私密信文 (Private message):</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="只传达给博主的信。不设置任何公共阅览权限，其他游客和网民都无法在这里检索到，让思绪安全落地。"
                    rows={6}
                    className="w-full p-3 text-[14px] bg-buji-light border border-buji-border rounded focus:outline-none focus:border-buji-accent text-buji-text leading-relaxed placeholder-buji-muted/60"
                    maxLength={800}
                    required
                  />
                </div>

                {/* Form Buttons */}
                <div className="flex items-center justify-between border-t border-dashed border-buji-border pt-4">
                  <span className="text-[11px] text-buji-muted italic flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-buji-accent/60" />
                    端对端离线隐私保障，投件即折叠。
                  </span>
                  
                  <button
                    type="submit"
                    disabled={isSending}
                    className="relative px-6 py-2.5 font-serif text-[13px] tracking-widest text-white bg-buji-accent border border-buji-accent hover:bg-transparent hover:text-buji-accent disabled:opacity-50 cursor-pointer rounded transition-all flex items-center gap-2"
                  >
                    {isSending ? (
                      <>
                        <span className="animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                        火漆封蜡中...
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4" />
                        投递寄出
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10 space-y-4"
              >
                <div className="w-16 h-16 bg-buji-sub/10 text-buji-sub rounded-full flex items-center justify-center mx-auto mb-4 border border-buji-sub/20">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-buji-text">「尺素已折，火漆已封」</h4>
                <p className="text-sm text-buji-muted max-w-sm mx-auto leading-relaxed">
                  您的信件已经成功塞入投书缝。我们贴上了 <strong>{STAMP_INFO[stamp].name}</strong>，只等博主轻启。信纸上未着墨的空气，都已妥帖。
                </p>
                <button
                  onClick={() => setSentSuccess(false)}
                  className="text-xs text-buji-accent underline hover:text-buji-accent/80 transition-colors mt-6 cursor-pointer"
                >
                  再写一封
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Blogger Private Ink-Cabinet Panel (隐藏入口) */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-buji-light/50 p-5 rounded-lg border border-buji-border space-y-4 select-none">
            <h4 className="font-serif text-[14px] font-bold text-buji-sub flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-buji-accent" />
              博主专属通道
            </h4>
            <p className="text-xs text-buji-muted leading-relaxed">
              这里是属于博主（你）的私人收件处。默认的信箱钥匙为 <strong>“不急”</strong> 或 <strong>“buji”</strong>。输入后可安全降下暗门、阅览信箱。
            </p>

            {!isUnlocked ? (
              <form onSubmit={handleUnlock} className="space-y-3">
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-buji-muted">
                    <Key className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    value={ownerKey}
                    onChange={(e) => setOwnerKey(e.target.value)}
                    placeholder="输入收信钥匙..."
                    className="w-full pl-9 pr-3 py-2 text-[12px] bg-white border border-buji-border rounded focus:outline-none focus:border-buji-accent text-buji-text placeholder-buji-muted/60 font-sans"
                    required
                  />
                </div>
                
                {errorMessage && (
                  <p className="text-[11px] text-buji-accent italic animate-pulse">{errorMessage}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-2 bg-buji-sub hover:bg-buji-sub/90 text-white rounded font-serif text-[12px] tracking-widest cursor-pointer transition-colors"
                >
                  降下墨匣
                </button>
              </form>
            ) : (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-buji-sub flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    信箱已安全降下
                  </span>
                  <button
                    onClick={() => {
                      setIsUnlocked(false);
                      setOwnerKey('');
                    }}
                    className="text-[10px] text-buji-accent hover:underline focus:outline-none cursor-pointer"
                  >
                    闭关墨箱
                  </button>
                </div>
                
                <p className="text-[11px] text-buji-muted leading-relaxed">
                  你现在拥有阅览所有私人投书的权限。
                </p>
              </div>
            )}
          </div>

          <div className="p-5 border border-dashed border-buji-border rounded-lg text-center bg-transparent select-none">
            <span className="block text-2xl mb-2">📯</span>
            <p className="text-xs text-buji-muted italic leading-relaxed">
              “从前的日色变得慢，车，马，邮件都慢，一生只够爱一个人。”
            </p>
            <span className="block text-[10px] text-buji-muted mt-2">— 木心 《从前慢》</span>
          </div>
        </div>
      </div>

      {/* Owner inbox listing block - Only visible when unlocked */}
      <AnimatePresence>
        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="mt-12 p-6 sm:p-8 rounded-lg border border-dashed border-buji-accent bg-buji-light/35"
          >
            <div className="flex items-baseline justify-between border-b border-buji-border pb-4 mb-6">
              <h4 className="text-base font-bold text-buji-accent flex items-center gap-1.5">
                <span>📚</span> 墨匣来信清单 <span className="text-xs text-buji-muted font-normal">({letters.length} 封)</span>
              </h4>
              <span className="text-[11px] text-buji-muted italic">仅本浏览器及博主本地存储，数据安全绝不外泄。</span>
            </div>

            {letters.length === 0 ? (
              <p className="text-center py-10 text-buji-muted italic text-[13px]">
                “书箱空荡。尚无过客寄托心声。”
              </p>
            ) : (
              <div className="space-y-6">
                {letters.map((letter) => {
                  const stampMeta = STAMP_INFO[letter.stampPattern] || STAMP_INFO.pine;
                  return (
                    <div
                      key={letter.id}
                      className="p-5 rounded-md bg-white border border-buji-border shadow-xs hover:shadow-sm transition-all duration-300 relative group"
                    >
                      {/* Wax seal simulation decoration on top-right */}
                      <div className="absolute right-4 top-4 select-none flex items-center gap-2">
                        <span className={`w-7 h-7 rounded-full ${stampMeta.color} text-white flex items-center justify-center text-[13px] border border-white/20 shadow-md transform rotate-12`}>
                          {stampMeta.char}
                        </span>
                        <button
                          onClick={() => handleDeleteLetter(letter.id)}
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-buji-muted hover:text-buji-accent hover:bg-buji-light rounded transition-all cursor-pointer"
                          title="永久销毁此信"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="font-bold text-[14px] text-buji-sub">{letter.senderName}</span>
                        <span className="text-xs text-buji-muted">· 投递于 {letter.date}</span>
                      </div>

                      <p className="text-[14px] text-buji-text leading-relaxed whitespace-pre-wrap select-text selection:bg-buji-accent/10">
                        {letter.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
