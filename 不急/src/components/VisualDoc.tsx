import React, { useState } from 'react';

export default function VisualDoc() {
  const [copied, setCopied] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const colors = [
    { name: '背景色', hex: '#F5F0EB', desc: '米白，纸质质感。作为全站默认底色，避免高亮纯白带来的电子疲劳，营造和风细雨的纸张阅读感。', usage: '全站 body 背景、主体视窗' },
    { name: '主文字色', hex: '#2C2C2C', desc: '墨灰。避免纯黑 #000000 的机械与刺眼感，具有墨汁落于纸张后的沉淀美。', usage: '正文、主要标题、核心说明' },
    { name: '强调色', hex: '#B55A3C', desc: '陶土红。取自传统红砖与茶壶陶土。不花哨、饱和度低，只点缀于线条、引用块边缘、链接悬停和活动指示器中。', usage: '分割线、链接悬停、落笔按钮' },
    { name: '辅助色', hex: '#2F4F3F', desc: '深墨绿。取自深林松针。低调、雅致，用于次要标签分类（如 “深耕”）或特殊小标题。', usage: '分类标签、部分重点字段' },
    { name: '浅背景色', hex: '#F0EBE3', desc: '侧边栏或代码块底色。相较于默认背景略深，提供有机的模块边界，不破坏纸张的统一性。', usage: '代码块、标签圆角底、评论框背景' },
    { name: '辅助说明色', hex: '#8E877F', desc: '暖灰。用于极微小的副标题、日期、阅读时间等，使其自动淡出在视线之外，只在需要时被阅读。', usage: '发表日期、阅读估计、页脚说明' },
  ];

  const rules = [
    { name: '正文宽度', val: 'max-w-[680px]', desc: '锁定经典书籍黄金视线宽度，单行不宜超过 40 个中文字符，保障视线轻松游走。' },
    { name: '正文字号', val: '17px - 18px', desc: '比常规网页的 14-16px 略大，更符合传统印物尺寸，让文字自显尊严。' },
    { name: '正文行高', val: '1.9 - 2.0', desc: '宽松空灵。如同字里行间的“呼吸孔”，避免密集压迫，使人在屏幕前愿意读下去。' },
    { name: '段落间距', val: 'mb-8 (2rem)', desc: '较大的段落间距。无需首行缩进，用天然的垂直空白来分隔段落与思绪。' },
    { name: '排版对齐', val: '左对齐 (text-left)', desc: '坚守阅读物理惯性。标题可居中以示庄重，但所有随笔列表及正文一律左对齐。' },
  ];

  const cssVariables = `:root {
  /* 《不急》经典纸质感配色方案 */
  --color-buji-bg: #F5F0EB;       /* 纸张底色 */
  --color-buji-text: #2C2C2C;     /* 墨灰正文 */
  --color-buji-accent: #B55A3C;   /* 陶土红 */
  --color-buji-sub: #2F4F3F;      /* 深墨绿 */
  --color-buji-light: #F0EBE3;    /* 稍微深一点的纸张色 */
  --color-buji-muted: #8E877F;    /* 灰字日期/页脚 */
  --color-buji-border: #E6DFD5;   /* 书页物理接缝线 */

  /* 字体栈 */
  --font-serif: "Source Serif 4", "Noto Serif SC", Georgia, "Songti SC", serif;
  --font-mono: "JetBrains Mono", monospace;
}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(cssVariables);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="max-w-[680px] mx-auto px-6 font-serif animate-fade-in select-none">
      
      {/* Introduction */}
      <section className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold text-buji-text mb-6 pb-2 border-b border-buji-border tracking-wider">
          《不急》视觉设计系统 (Visual System)
        </h2>
        <p className="text-[15px] sm:text-[16px] text-buji-text leading-relaxed italic text-buji-accent mb-4">
          “像一本纸书，不是在刷信息流。”
        </p>
        <p className="text-[15px] text-buji-text leading-relaxed mb-6">
          不急博客的核心视觉哲学是<strong>“减速与留白”</strong>。
          在这个被通知、弹窗和高亮渐变色塞满的数字世界里，我们退回铅字、米白纸张与陶土色的怀抱。
          不搞夺人眼球的动画，不设眼花缭乱的侧边栏。用克制的色彩、有温度的衬线体（思源宋体）以及充沛的负空间，去构建一个能让人坐下来读完一篇文章的安静港湾。
        </p>
      </section>

      {/* Section 1: Color System */}
      <section className="mb-12">
        <h3 className="text-xl font-semibold text-buji-text mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-buji-accent inline-block"></span>
          一、 纸本色彩系统 (Color Palette)
        </h3>
        
        <div className="grid grid-cols-1 gap-6">
          {colors.map((color, idx) => (
            <div 
              key={idx} 
              onClick={() => copyColor(color.hex)}
              className="flex flex-col sm:flex-row gap-4 p-4 border border-buji-border rounded bg-buji-light/20 hover:border-buji-accent/40 cursor-pointer transition-all duration-300 relative group"
              title="点击复制色值"
            >
              {/* Color Swatch */}
              <div className="w-full sm:w-24 h-16 sm:h-auto rounded border border-buji-border shrink-0 flex flex-col justify-end p-2 transition-transform duration-300 group-hover:scale-102" style={{ backgroundColor: color.hex }}>
                <span className="font-mono text-[10px] bg-white/85 px-1 rounded text-center text-gray-800 font-semibold shadow-xs">
                  {color.hex}
                </span>
              </div>
              
              {/* Details */}
              <div className="flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <h4 className="font-semibold text-buji-text text-sm sm:text-[15px] group-hover:text-buji-accent transition-colors">{color.name}</h4>
                  <span className="text-[11px] font-mono text-buji-muted font-normal">{color.hex}</span>
                  {copiedHex === color.hex && (
                    <span className="text-[10px] text-white bg-buji-accent px-1.5 py-0.2 rounded font-sans ml-2 animate-pulse">已复制!</span>
                  )}
                </div>
                <p className="text-xs sm:text-[13px] text-buji-text leading-relaxed mb-1">{color.desc}</p>
                <div className="text-[11px] text-buji-accent font-medium italic">应用场景: {color.usage}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Typography */}
      <section className="mb-12">
        <h3 className="text-xl font-semibold text-buji-text mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-buji-accent inline-block"></span>
          二、 字体排版栈 (Typography Stack)
        </h3>
        
        <div className="space-y-6">
          <div className="border border-buji-border p-5 rounded bg-white/20">
            <h4 className="text-[14px] font-semibold text-buji-accent mb-2">中英长文阅读字体 (Main Serif)</h4>
            <div className="text-2xl font-serif text-buji-text mb-3 tracking-wide">
              思源宋体 / Noto Serif SC <span className="text-lg text-buji-muted"> & </span> Georgia
            </div>
            <p className="text-[14px] text-buji-muted leading-relaxed">
              宋体字具有强烈的人文温度和起笔停笔的呼吸感，相比于无衬线体（黑体），它不易让读者产生信息流式的倦怠感，最能传递纸质书的精巧。
            </p>
          </div>

          <div className="border border-buji-border p-5 rounded bg-white/20">
            <h4 className="text-[14px] font-semibold text-buji-accent mb-2">等宽代码字体 (Monospace)</h4>
            <div className="text-lg font-mono text-buji-text mb-3">
              JetBrains Mono / Fira Code
            </div>
            <p className="text-[14px] text-buji-muted leading-relaxed">
              低饱和度配色代码段，提供不突兀的视线落点，等宽字母具有极高的行级整齐度。
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Layout Spacing */}
      <section className="mb-12">
        <h3 className="text-xl font-semibold text-buji-text mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-buji-accent inline-block"></span>
          三、 版面排版规范 (Layout & Spacing)
        </h3>
        
        <div className="border border-buji-border rounded overflow-hidden divide-y divide-buji-border">
          {rules.map((rule, idx) => (
            <div key={idx} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2 hover:bg-buji-light/10 transition-colors">
              <div className="font-semibold text-buji-text text-sm sm:text-[15px]">{rule.name}</div>
              <div className="text-xs sm:text-[13px] text-buji-accent font-mono font-bold">{rule.val}</div>
              <div className="text-xs sm:text-[13px] text-buji-muted sm:text-right max-w-sm">{rule.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Developer CSS Code */}
      <section className="mb-12">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h3 className="text-xl font-semibold text-buji-text flex items-center gap-2">
            <span className="w-1.5 h-6 bg-buji-accent inline-block"></span>
            四、 CSS 变量定义 (Drizzle / Astro Integration)
          </h3>
          <button
            id="copy-css-btn"
            onClick={copyToClipboard}
            className="text-xs text-buji-accent border border-buji-accent/30 hover:bg-buji-accent hover:text-white px-2.5 py-1 rounded transition-all cursor-pointer focus:outline-none"
          >
            {copied ? '已复制' : '复制变量'}
          </button>
        </div>
        
        <div className="relative">
          <pre className="p-4 rounded bg-buji-light/80 border border-buji-border text-xs font-mono text-buji-text leading-relaxed overflow-x-auto">
            {cssVariables}
          </pre>
        </div>
      </section>

      {/* Section 5: Taboos (Dos & Don'ts) */}
      <section className="mb-12">
        <h3 className="text-xl font-semibold text-buji-text mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-buji-accent inline-block"></span>
          五、 视觉禁忌清单 (Visual Taboos)
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-red-50/40 border border-red-100 rounded text-buji-text">
            <h4 className="font-semibold text-red-800 text-[14px] mb-3 flex items-center gap-1.5">
              <span>✕</span> 严禁做法 (Strictly Forbidden)
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] list-disc list-inside text-red-900/80">
              <li>**无暗色模式**：破坏纯粹的书本底色纸质感。</li>
              <li>**无侧边栏**：保持单一信息列，避免视线涣散。</li>
              <li>**无广告弹窗**：不应该有任何吸睛悬浮组件。</li>
              <li>**禁止荧光/高饱和色**：严禁采用亮蓝或科技紫渐变。</li>
              <li>**禁止无衬线黑体**：正文与大标题绝不用机械无衬线。</li>
            </ul>
          </div>

          <div className="p-5 bg-green-50/40 border border-green-100 rounded text-buji-text">
            <h4 className="font-semibold text-green-800 text-[14px] mb-3 flex items-center gap-1.5">
              <span>✓</span> 极力倡导 (Highly Recommended)
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] list-disc list-inside text-green-900/80">
              <li>**大面积呼吸式白**：宁可空白，不可拥挤。</li>
              <li>**细微磨砂边框**：卡片边框用点线或虚线，极度素雅。</li>
              <li>**古朴的上一章/下一章**：代替没有诗意的 Next/Prev。</li>
              <li>**沉稳慢阻尼滚动**：整站具有滑过宣纸般的摩擦感。</li>
              <li>**打字机式首章**：营造墨水一个字一个字现出的仪式。</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
