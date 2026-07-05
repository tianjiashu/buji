import React from 'react';
import Letterbox from './Letterbox';

export default function AboutView() {
  const qas = [
    {
      q: '为什么博客的名字叫《不急》？',
      a: '因为我常感到焦虑。这个时代过载的信息流和无休止的“速成”叙事，让我们忘记了认知的生理极限。取名《不急》，是为了时刻警醒自己：真正的深度与质感，都是在漫长的摩挲中沉淀出来的。宁可慢一点，做扎实，也不要为了一时的虚荣或流量而消耗了造物的纯粹。'
    },
    {
      q: '那么，你是如何践行「慢」的？',
      a: '不追逐每个新生的库，而是去研习支撑它们运转的底层计算机理论；不把时间花在碎片化的快餐信息上，而是关掉电子设备，完整地读完一本书；在写一篇文章、设计一个作品时，不设截止日期，不为 SEO 优化，只求一字一句、一砖一瓦里，有对细节的打磨。'
    },
    {
      q: '不提供暗色模式、不加侧边栏和丰富功能，不会降低用户体验吗？',
      a: '体验有很多种。在繁华街区闪烁的霓虹灯是一种体验，而在安静的书室里点燃一炷香、翻动几张泛黄的书页也是一种体验。我希望提供的是后者。那些不断闪烁的按钮、繁杂的侧边挂件、高对比度的亮色设计，都会在无形中增加大脑的运算负担。在这里，我们做减法，让内容成为唯一的发声体。'
    }
  ];

  return (
    <div className="max-w-[680px] mx-auto px-6 animate-fade-in select-none">
      
      {/* Title */}
      <div className="border-b border-buji-border pb-4 mb-12">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-buji-text">
          关于手艺人与《不急》
        </h2>
      </div>

      {/* Narrative Section with physical portrait block */}
      <div className="flex flex-col sm:flex-row gap-8 items-start mb-12">
        {/* Physical Paper-grade Portrait card (Square, with border and light shadow) */}
        <div className="w-full sm:w-[160px] h-[160px] shrink-0 border border-buji-border bg-buji-light/80 p-2 rounded shadow-xs rotate-1 sm:-rotate-2 hover:rotate-0 transition-transform duration-500">
          <div className="w-full h-full border border-dashed border-buji-border flex flex-col items-center justify-center p-2 text-center text-buji-muted select-none">
            <span className="font-serif text-[40px] text-buji-accent">𓅪</span>
            <span className="font-serif text-[11px] tracking-widest uppercase font-medium mt-1">
              山林过客
            </span>
            <span className="font-mono text-[9px] text-buji-muted/65 mt-0.5">
              EST. 1996
            </span>
          </div>
        </div>

        {/* Story Introduction */}
        <div className="flex-1">
          <h3 className="font-serif text-lg font-semibold text-buji-text mb-3">
            你好，我是这里的主人。
          </h3>
          <p className="font-serif text-[15px] text-buji-text leading-[1.8] text-justify mb-4">
            一个深居简出的技术工作者。在这个数字时代，我是代码的修剪师，也是喜欢在寂静深夜研读旧纸书的手艺人。
          </p>
          <p className="font-serif text-[15px] text-buji-text leading-[1.8] text-justify">
            这个网站是我的自留地，也是我对抗数字焦虑的避难所。
            在这里，我记录对编译原理、分布式系统等硬核技术的慢读体会，也记录在喧嚣生活中偶有所得的随笔碎片。
          </p>
        </div>
      </div>

      {/* Concept Quote block */}
      <div className="p-6 bg-buji-light/35 rounded border border-buji-border mb-12 text-center">
        <p className="font-serif text-[15px] italic text-buji-sub leading-loose">
          “人生是长跑，不是冲刺。不慌不忙，才能看清路边的树木，与内心的微光。”
        </p>
      </div>

      {/* Q&A Dialogues */}
      <section className="mb-12">
        <h3 className="font-serif text-[16px] font-bold text-buji-accent uppercase tracking-widest mb-6 border-b border-dashed border-buji-border pb-2">
          自问自答 (Q & A)
        </h3>

        <div className="space-y-8">
          {qas.map((qa, idx) => (
            <div key={idx} className="space-y-2">
              <h4 className="font-serif text-[15px] sm:text-[16px] font-bold text-buji-text flex gap-2 items-baseline">
                <span className="text-buji-accent font-mono text-sm">Q:</span>
                {qa.q}
              </h4>
              <p className="font-serif text-[14px] sm:text-[15px] text-buji-text/90 leading-relaxed text-justify pl-6 border-l border-buji-border/60">
                {qa.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contacts Section */}
      <section className="border-t border-dashed border-buji-border pt-8 mt-12">
        <h3 className="font-serif text-sm font-semibold text-buji-accent tracking-wider mb-4">
          寻迹与投书 (Contact)
        </h3>
        <p className="font-serif text-[14px] text-buji-muted mb-4">
          如果你在某些深夜读到这些字句并有所共鸣，随时欢迎致信。慢读慢回，不急。
        </p>
        
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] font-serif">
          <a
            id="contact-email"
            href="mailto:example@domain.com"
            className="text-buji-text hover:text-buji-accent border-b border-buji-border hover:border-buji-accent transition-all duration-300 pb-0.5"
          >
            邮箱: example@domain.com
          </a>
          <a
            id="contact-github"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-buji-text hover:text-buji-accent border-b border-buji-border hover:border-buji-accent transition-all duration-300 pb-0.5"
          >
            GitHub
          </a>
          <a
            id="contact-twitter"
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-buji-text hover:text-buji-accent border-b border-buji-border hover:border-buji-accent transition-all duration-300 pb-0.5"
          >
            Twitter / X
          </a>
        </div>
      </section>

      {/* Elegant Ink & Letterbox Box */}
      <Letterbox />
    </div>
  );
}
