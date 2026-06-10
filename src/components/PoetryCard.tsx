import React, { forwardRef } from 'react';
import { Poem, CardConfig } from '../types';
import { PinyinText } from './PinyinText';
import { cn } from '../lib/utils';

interface PoetryCardProps {
  poem: Poem;
  config: CardConfig;
}

const themeStyles = {
  default: 'bg-white text-gray-900 border-gray-200 shadow-sm',
  dark: 'bg-gray-900 text-gray-100 border-gray-800 shadow-xl',
  sepia: 'bg-[#f4ebd8] text-[#5c4b37] border-[#e6d5b8] shadow-md',
  blush: 'bg-[#fff0f5] text-[#8a4b62] border-[#fde2e9] shadow-md',
  stone: 'bg-[#e5e5e4] text-[#4a4a49] border-[#d1d1d0] shadow-md',
};

const formatParagraphs = (paragraphs: string[]) => {
  return paragraphs || [];
};

const ShanshuiBackground: React.FC<{ config: CardConfig }> = ({ config }) => {
  const bgType = config.inkwashBg || 'none';
  const opacity = config.inkwashOpacity !== undefined ? config.inkwashOpacity : 0.35;

  if (bgType === 'none') return null;

  return (
    <div 
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden"
      style={{ opacity }}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 794 1123"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradients that use currentColor to match theme text colors automatically! */}
          <linearGradient id="mist-grad-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="mist-grad-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="mist-grad-3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.45" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          
          <radialGradient id="sun-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="60%" stopColor="currentColor" stopOpacity="0.08" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="misty-cloud" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.12" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>

        {bgType === 'classic' && (
          <>
            {/* Birds (Crane/Egret Flocks) flying high */}
            <g opacity="0.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
              {/* Bird 1 */}
              <path d="M120,240 Q130,225 140,235 Q150,225 160,240 Q140,245 120,240 Z" fill="currentColor" fillOpacity="0.1" />
              {/* Bird 2 */}
              <path d="M165,215 Q172,204 179,211 Q186,204 193,215 Q179,219 165,215 Z" fill="currentColor" fillOpacity="0.1" />
              {/* Bird 3 */}
              <path d="M95,270 Q102,260 109,267 Q116,260 123,270 Q109,274 95,270 Z" fill="currentColor" fillOpacity="0.1" />
              {/* Bird 4 */}
              <path d="M210,250 Q215,242 220,247 Q225,242 230,250" />
              {/* Bird 5 */}
              <path d="M240,230 Q244,224 248,228 Q252,224 256,230" />
            </g>

            {/* Sun/Moon backdrop */}
            <circle cx="600" cy="220" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.1" />
            <circle cx="600" cy="220" r="40" fill="currentColor" opacity="0.03" />

            {/* Far mountains */}
            <path
              d="M-50,750 Q120,530 350,680 T750,560 T850,620 L850,1123 L-50,1123 Z"
              fill="url(#mist-grad-1)"
            />

            {/* Middle mountains */}
            <path
              d="M-50,840 Q180,690 420,790 T794,680 T850,730 L850,1123 L-50,1123 Z"
              fill="url(#mist-grad-2)"
            />

            {/* Clouds / Mist layer between mountains */}
            <ellipse cx="400" cy="850" rx="280" ry="60" fill="url(#misty-cloud)" />

            {/* Close mountains */}
            <path
              d="M-50,910 Q250,820 520,890 T794,800 T850,840 L850,1123 L-50,1123 Z"
              fill="url(#mist-grad-3)"
            />

            {/* Solitary fishing boat (孤舟独钓) */}
            <g transform="translate(340, 875)" opacity="0.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
              {/* Boat hulls */}
              <path d="M10,20 Q40,20 70,20 Q60,32 40,32 Q20,32 10,20 Z" fill="currentColor" fillOpacity="0.3" />
              {/* Fisherman sitting */}
              <path d="M32,10 Q36,10 38,15 L32,20 Z" fill="currentColor" />
              {/* Bamboo straw hat */}
              <path d="M26,10 Q35,4 44,10 Z" fill="currentColor" />
              {/* Fishing rod */}
              <line x1="38" y1="12" x2="68" y2="-2" />
              {/* Water waves ripple */}
              <path d="M-15,30 Q15,33 45,30 T105,30" opacity="0.4" />
              <path d="M5,35 Q35,37 65,35" opacity="0.2" />
            </g>


          </>
        )}

        {bgType === 'sunset' && (
          <>
            {/* The Sunset Orb */}
            <circle cx="397" cy="420" r="110" fill="url(#sun-grad)" />

            {/* Flying Geese passing in front of or near the Sunset */}
            <g opacity="0.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none">
              <path d="M360,330 Q366,320 372,326 Q378,320 384,330" />
              <path d="M380,310 Q385,301 390,306 Q395,301 400,310" />
              <path d="M400,295 Q404,287 408,291 Q412,287 416,295" />
              <path d="M340,350 Q345,342 350,346 Q355,342 360,350" />
              <path d="M420,285 Q423,278 426,281 Q429,278 432,285" />
            </g>

            {/* Left giant mountain side */}
            <path
              d="M-50,1123 L-50,750 Q120,800 240,860 T480,940 T794,910 L794,1123 Z"
              fill="url(#mist-grad-2)"
            />

            {/* Distant soft mountain backdrop */}
            <path
              d="M200,1123 Q380,820 540,840 T850,790 L850,1123 Z"
              fill="url(#mist-grad-1)"
              opacity="0.8"
            />

            {/* Right steep peak foreground */}
            <path
              d="M380,1123 Q520,880 650,860 T850,890 L850,1123 Z"
              fill="url(#mist-grad-3)"
            />

            {/* Water reflections at bottom */}
            <g opacity="0.4" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
              <line x1="220" y1="990" x2="380" y2="990" />
              <line x1="180" y1="1020" x2="420" y2="1020" strokeWidth="1.5" />
              <line x1="280" y1="1050" x2="490" y2="1050" />
              <line x1="120" y1="1070" x2="250" y2="1070" />
            </g>


          </>
        )}

        {bgType === 'bamboo' && (
          <>
            {/* Top-Right Bamboo branches sweeping in */}
            <g opacity="0.8" stroke="currentColor" strokeLinecap="round" fill="currentColor">
              {/* Main stems */}
              <path d="M794,80 Q620,130 480,165 Q420,180 340,180" fill="none" strokeWidth="4" />
              <path d="M794,140 Q670,220 540,270 Q450,300 370,305" fill="none" strokeWidth="3" />
              <path d="M794,30 Q680,80 580,105" fill="none" strokeWidth="2" />

              {/* Slender side twigs */}
              <path d="M580,138 Q520,180 480,210" fill="none" strokeWidth="1.5" />
              <path d="M480,165 Q410,210 380,230" fill="none" strokeWidth="1.5" />
              <path d="M600,230 Q540,285 500,320" fill="none" strokeWidth="1.2" />

              {/* Bamboo leaves (clusters) */}
              {/* Cluster A */}
              <path d="M340,180 Q290,200 250,215 Q300,195 340,180 Z" />
              <path d="M340,180 Q295,182 260,185 Q305,180 340,180 Z" />
              <path d="M340,180 Q305,165 272,150 Q310,168 340,180 Z" />

              {/* Cluster B */}
              <path d="M420,177 Q370,210 330,235 Q380,200 420,177 Z" />
              <path d="M420,177 Q380,175 340,172 Q385,175 420,177 Z" />

              {/* Cluster C on twig */}
              <path d="M480,210 Q430,250 395,280 Q440,240 480,210 Z" />
              <path d="M480,210 Q440,225 405,235 Q445,220 480,210 Z" />
              <path d="M480,210 Q445,195 412,180 Q450,198 480,210 Z" />

              {/* Cluster D Lower Stem */}
              <path d="M370,305 Q310,335 260,355 Q320,325 370,305 Z" />
              <path d="M370,305 Q320,312 280,315 Q325,310 370,305 Z" />
              <path d="M370,305 Q335,290 300,270 Q340,290 370,305 Z" />

              {/* Cluster E */}
              <path d="M500,320 Q440,370 390,405 Q450,355 500,320 Z" />
              <path d="M500,320 Q455,335 415,345 Q460,330 500,320 Z" />
            </g>

            {/* Bottom-Left Bamboo rising up */}
            <g opacity="0.75" stroke="currentColor" strokeLinecap="round" fill="currentColor">
              <path d="M-10,1050 Q100,1000 180,900 Q220,840 250,750" fill="none" strokeWidth="4.5" />
              <path d="M-10,1110 Q140,1040 220,950 Q260,900 290,810" fill="none" strokeWidth="3" />

              {/* Side twigs */}
              <path d="M120,950 Q190,910 215,860" fill="none" strokeWidth="1.5" />
              <path d="M180,900 Q260,860 280,820" fill="none" strokeWidth="1.5" />

              {/* Leaves */}
              <path d="M250,750 Q220,690 200,640 Q230,695 250,750 Z" />
              <path d="M250,750 Q250,680 248,620 Q256,680 250,750 Z" />
              <path d="M250,750 Q280,700 295,650 Q280,705 250,750 Z" />

              <path d="M290,810 Q280,740 270,680 Q290,745 290,810 Z" />
              <path d="M290,810 Q320,760 335,710 Q315,765 290,810 Z" />

              <path d="M215,860 Q200,810 185,760 Q210,815 215,860 Z" />
              <path d="M215,860 Q235,820 245,780 Q230,825 215,860 Z" />
            </g>


          </>
        )}

        {bgType === 'misty' && (
          <>
            {/* Elegant cascading Willow Branches from right edge */}
            <g opacity="0.65" stroke="currentColor" fill="none" strokeLinecap="round">
              {/* Willow Branch 1 */}
              <path d="M794,-20 Q700,120 680,300 Q660,450 670,600 Q680,700 690,760" strokeWidth="1.2" />
              {/* Willow Branch 2 */}
              <path d="M794,40 Q730,200 710,380 Q690,520 710,680 Q720,760 725,820" strokeWidth="1" />
              {/* Willow Branch 3 */}
              <path d="M794,110 Q760,250 750,420 Q740,560 760,710" strokeWidth="0.8" />

              {/* Willow Leaves along Branch 1 */}
              <g fill="currentColor" opacity="0.75" stroke="none">
                <path d="M740,75 Q720,80 705,85 Q725,82 740,75 Z" />
                <path d="M710,140 Q690,150 675,160 Q695,152 710,140 Z" />
                <path d="M690,220 Q665,232 645,245 Q670,235 690,220 Z" />
                <path d="M682,300 Q655,315 635,330 Q660,318 682,300 Z" />
                <path d="M670,380 Q645,398 625,415 Q648,400 670,380 Z" />
                <path d="M666,470 Q640,490 620,510 Q643,492 666,470 Z" />
                <path d="M668,560 Q645,582 628,605 Q648,585 668,560 Z" />
              </g>

              {/* Willow Leaves along Branch 2 */}
              <g fill="currentColor" opacity="0.75" stroke="none">
                <path d="M760,110 Q740,118 722,125 Q742,120 760,110 Z" />
                <path d="M738,180 Q715,190 695,200 Q718,192 738,180 Z" />
                <path d="M722,270 Q698,282 678,295 Q702,284 722,270 Z" />
                <path d="M714,360 Q688,375 668,390 Q692,378 714,360 Z" />
                <path d="M706,450 Q680,468 660,488 Q683,470 706,450 Z" />
                <path d="M704,540 Q680,560 660,582 Q682,562 704,540 Z" />
                <path d="M708,630 Q685,652 668,675 Q688,655 708,630 Z" />
              </g>
            </g>

            {/* Distant soft rounded misty mountain peninsulas */}
            <path
              d="M-50,960 Q180,880 400,940 T850,910 L850,1123 L-50,1123 Z"
              fill="url(#mist-grad-1)"
              opacity="0.9"
            />

            {/* Clouds / Mist layers swirling */}
            <ellipse cx="200" cy="980" rx="250" ry="50" fill="url(#misty-cloud)" opacity="0.8" />
            <ellipse cx="600" cy="950" rx="200" ry="40" fill="url(#misty-cloud)" opacity="0.6" />

            {/* Liquid water ripples */}
            <g opacity="0.45" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
              <path d="M120,930 Q280,945 440,930 T760,930" fill="none" />
              <path d="M80,980 Q220,992 360,980 T640,980" fill="none" opacity="0.7" />
              <path d="M180,1030 Q300,1040 420,1030 T660,1030" fill="none" opacity="0.5" />
              <path d="M250,1075 Q350,1082 450,1075 T550,1075" fill="none" opacity="0.3" />
            </g>


          </>
        )}
      </svg>
    </div>
  );
};

export const PoetryCard = forwardRef<HTMLDivElement, PoetryCardProps>(
  ({ poem, config }, ref) => {
    const formattedParagraphs = formatParagraphs(poem.paragraphs);

    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden transition-colors duration-300",
          "flex flex-col items-center justify-start border",
          themeStyles[config.theme]
        )}
        style={{
          width: '794px',
          minHeight: '1123px',
          padding: '80px',
          fontFamily: config.fontFamily === 'serif' 
            ? '"Noto Serif SC", "Songti SC", "SimSun", serif' 
            : '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Heiti SC", sans-serif'
        }}
      >
        {/* Shanshui Premium Ink Wash Background */}
        <ShanshuiBackground config={config} />

        {/* Decorative corner borders */}
        <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-current opacity-20 rounded-tl-xl pointer-events-none" />
        <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-current opacity-20 rounded-tr-xl" />
        <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-current opacity-20 rounded-bl-xl" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-current opacity-20 rounded-br-xl" />

        <div className="flex flex-col items-center w-full mt-32 mb-auto z-10">
          {/* Title */}
          <div className="text-4xl md:text-5xl font-bold mb-10 text-center tracking-wider">
            <PinyinText text={poem.title} showPinyin={config.showPinyin} center={true} />
          </div>

          {/* Author / Dynasty */}
          <div className="text-xl md:text-2xl opacity-80 mb-16 flex justify-center items-end space-x-4 text-center">
            <PinyinText text={`[${poem.dynasty}]`} showPinyin={config.showPinyin} center={true} />
            <PinyinText text={poem.author} showPinyin={config.showPinyin} center={true} />
          </div>

          {/* Paragraphs */}
          <div className="text-2xl md:text-3xl leading-none space-y-12 md:space-y-14 w-full flex flex-col items-center">
            {formattedParagraphs.map((para, i) => (
              <div key={i} className="w-fit text-center break-inside-avoid">
                <PinyinText text={para} showPinyin={config.showPinyin} center={true} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
);
PoetryCard.displayName = 'PoetryCard';
