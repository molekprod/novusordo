
import React, { useState, useEffect } from 'react';
import { Building } from '../types';
import { NEWS_HEADLINES } from '../constants';

export const NewsTicker: React.FC<{ buildings: Building[] }> = ({ buildings }) => {
  const [headlines, setHeadlines] = useState<string[]>([]);
  useEffect(() => {
    const generateHeadlines = () => {
      let pool = [...NEWS_HEADLINES['generic']];
      buildings.forEach(b => {
        if (b.count > 0 && NEWS_HEADLINES[b.id]) pool = [...pool, ...NEWS_HEADLINES[b.id]];
      });
      setHeadlines(pool.sort(() => 0.5 - Math.random()).slice(10));
    };
    generateHeadlines();
    const interval = setInterval(generateHeadlines, 40000);
    return () => clearInterval(interval);
  }, [buildings]);

  return (
    <div className="w-full bg-[#300] border-y border-red-900 overflow-hidden relative h-8 flex items-center z-30">
        <div className="absolute left-0 z-10 bg-[#300] text-red-500 font-bold px-2 h-full flex items-center text-xs uppercase tracking-widest border-r border-red-900 shadow-[5px_0_10px_rgba(0,0,0,0.5)]">Breaking News</div>
        <div className="whitespace-nowrap animate-ticker flex items-center gap-8 pl-[100%]">
            {headlines.map((text, i) => (
                <span key={i} className="text-red-400 text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                    {text}
                </span>
            ))}
        </div>
    </div>
  );
};
