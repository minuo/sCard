import React from 'react';
import { pinyin } from 'pinyin-pro';
import { cn } from '../lib/utils';

interface PinyinTextProps {
  text: string;
  showPinyin?: boolean;
  center?: boolean;
}

export function PinyinText({ text, showPinyin = true, center = true }: PinyinTextProps) {
  const pinyinArray = pinyin(text, { type: 'array' });
  const chars = Array.from(text);

  const safePinyin = chars.map((char, index) => {
    if (/[，。！？；：“”‘’（）《》〈〉、\[\]\-—]/u.test(char) || /[.,!?;:'"()[\]{}-]/.test(char) || char.trim() === '') {
      return '';
    }
    if (pinyinArray.length === chars.length) {
      return pinyinArray[index] !== char ? pinyinArray[index] : '';
    }
    const p = pinyin(char, { type: 'array' })[0];
    return p !== char ? p : '';
  });

  const blocks: { leading: string; char: string; pinyin: string; trailing: string }[] = [];
  let currentLeading = '';

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    if (/[“‘（《〈\[{(]/.test(char)) {
      currentLeading += char;
    } else if (/[，。！？；：”’）》〉、\]}.,!?;:\-—]/.test(char) || char.trim() === '') {
      if (blocks.length > 0) {
        blocks[blocks.length - 1].trailing += char;
      } else {
        currentLeading += char; 
      }
    } else {
      blocks.push({
        leading: currentLeading,
        char: char,
        pinyin: safePinyin[i],
        trailing: ''
      });
      currentLeading = '';
    }
  }

  if (currentLeading && blocks.length > 0) {
    blocks[blocks.length - 1].trailing += currentLeading;
  } else if (currentLeading && blocks.length === 0) {
    blocks.push({ leading: currentLeading, char: '', pinyin: '', trailing: '' });
  }

  return (
    <div className={cn("flex flex-wrap items-end gap-y-10 md:gap-y-12", center ? "justify-center" : "justify-start")}>
      {blocks.map((block, i) => (
        <div key={`${i}-${block.char}`} className="flex items-end mb-[0.2em] max-w-full">
          {block.leading && (
            <span className="leading-none text-[1.1em]">{block.leading}</span>
          )}
          {block.char && (
            <div className="relative flex flex-col items-center justify-end mx-[0.1em]">
              {showPinyin && block.pinyin && (
                <span className="absolute bottom-[100%] left-1/2 -translate-x-1/2 text-[0.45em] text-current opacity-75 mb-3 font-sans select-none whitespace-nowrap leading-none tracking-normal">
                  {block.pinyin}
                </span>
              )}
              <span className="leading-none text-[1.1em] relative z-10">{block.char}</span>
            </div>
          )}
          {block.trailing && (
            <span className="leading-none text-[1.1em]">{block.trailing}</span>
          )}
        </div>
      ))}
    </div>
  );
}
