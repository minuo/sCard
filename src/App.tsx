import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { Download, LayoutTemplate, Droplet, BookOpen, Settings2, ChevronLeft, ChevronRight, Search, Printer } from 'lucide-react';
import * as htmlToImage from 'html-to-image';
import { poems as poemsTang } from './data';
import { poems as poemsSysx } from './data_sysx';
import { CardConfig, Poem, ThemeName } from './types';
import { PoetryCard } from './components/PoetryCard';
import { cn } from './lib/utils';

export default function App() {
  const [dbType, setDbType] = useState<'tang' | 'sysx'>('tang');
  const [selectedPoemIndex, setSelectedPoemIndex] = useState(0);
  const [config, setConfig] = useState<CardConfig>({
    theme: 'default',
    showPinyin: true,
    fontFamily: 'serif',
    inkwashBg: 'none',
    inkwashOpacity: 0.1,
  });
  const [isExporting, setIsExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [cardHeight, setCardHeight] = useState(1123);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const activePoems = useMemo(() => {
    return dbType === 'tang' ? poemsTang : poemsSysx;
  }, [dbType]);

  // 当切换数据库时，自动将当前页索引设回 0 避免数组越界
  useEffect(() => {
    setSelectedPoemIndex(0);
  }, [dbType]);

  const filteredPoems = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return activePoems
      .map((poem, index) => ({ poem, index }))
      .filter(({ poem }) => 
        poem.title.toLowerCase().includes(term) || 
        poem.author.toLowerCase().includes(term)
      )
      .slice(0, 10);
  }, [searchTerm, activePoems]);

  const selectedPoem = activePoems[selectedPoemIndex] || activePoems[0];

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const { clientWidth } = containerRef.current;
        const availableWidth = clientWidth - 32;
        const targetWidth = 794;
        
        let targetScale = Math.min(availableWidth / targetWidth, 1);
        if (targetScale < 0.1) targetScale = 0.1;
        setScale(targetScale);
      }
    };

    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    updateScale();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    setCardHeight(cardRef.current.offsetHeight);
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setCardHeight(entry.contentRect.height);
      }
    });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [selectedPoemIndex, config.showPinyin, config.fontFamily]);

  const handleExport = useCallback(async () => {
    if (cardRef.current === null) return;
    
    try {
      setIsExporting(true);
      const dataUrl = await htmlToImage.toPng(cardRef.current, { 
        quality: 1, 
        pixelRatio: 2,
        width: 794,
        height: cardRef.current.offsetHeight
      });
      const link = document.createElement('a');
      link.download = `${selectedPoem.title}-诗词卡片.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to generate image', err);
      alert('导出图片失败，请稍后重试');
    } finally {
      setIsExporting(false);
    }
  }, [selectedPoem]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleNext = useCallback(() => {
    setSelectedPoemIndex(prev => (prev < activePoems.length - 1 ? prev + 1 : 0));
  }, [activePoems.length]);

  const handlePrev = useCallback(() => {
    setSelectedPoemIndex(prev => (prev > 0 ? prev - 1 : activePoems.length - 1));
  }, [activePoems.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (
        activeEl?.tagName === 'INPUT' || 
        activeEl?.tagName === 'SELECT' || 
        activeEl?.tagName === 'TEXTAREA' ||
        activeEl?.getAttribute('contenteditable') === 'true'
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleNext, handlePrev]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col md:flex-row">
      {/* Sidebar Controls */}
      <aside className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col h-auto md:h-screen shrink-0 sticky top-0 overflow-y-auto z-20 no-print">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h1 className="text-xl font-bold flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <span>诗词卡片生成器</span>
          </h1>
          <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full font-sans whitespace-nowrap">
            共 {activePoems.length} 首
          </span>
        </div>

        {/* 数据库体系选择 */}
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <label className="text-xs font-bold tracking-wider text-gray-400 uppercase block mb-2 font-sans">
            当前体系 (切换诗词库)
          </label>
          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setDbType('tang')}
              className={cn(
                "flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer text-center",
                dbType === 'tang' 
                  ? "bg-white text-indigo-600 shadow-sm font-bold" 
                  : "text-gray-500 hover:text-gray-900"
              )}
            >
              唐诗三百首
            </button>
            <button
              onClick={() => setDbType('sysx')}
              className={cn(
                "flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer text-center",
                dbType === 'sysx' 
                  ? "bg-white text-indigo-600 shadow-sm font-bold" 
                  : "text-gray-500 hover:text-gray-900"
              )}
            >
              诗韵书香
            </button>
          </div>
        </div>

        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-gray-400 absolute left-3" />
              <input
                type="text"
                placeholder="搜索诗词名或作者..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-sans"
              />
            </div>
            {showDropdown && filteredPoems.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto z-50">
                {filteredPoems.map(({ poem, index }) => (
                  <div
                    key={index}
                    className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0"
                    onClick={() => {
                      setSelectedPoemIndex(index);
                      setSearchTerm('');
                      setShowDropdown(false);
                    }}
                  >
                    <div className="font-medium text-sm text-gray-900">{poem.title}</div>
                    <div className="text-xs text-gray-500 mt-1">{poem.dynasty} · {poem.author}</div>
                  </div>
                ))}
              </div>
            )}
            {showDropdown && searchTerm.trim() !== '' && filteredPoems.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl p-4 text-center text-sm text-gray-500 z-50">
                未找到相关诗词
              </div>
            )}
          </div>
        </div>

        <div className="p-6 space-y-8 flex-1">
          {/* Poem Selection */}
          <section className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-gray-500 flex items-center">
              <BookOpen className="w-4 h-4 mr-2" /> 选择诗词
            </label>
            <div className="grid grid-cols-1 gap-2">
              <select 
                className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                value={selectedPoemIndex}
                onChange={(e) => setSelectedPoemIndex(Number(e.target.value))}
              >
                {activePoems.map((poem, index) => (
                  <option key={index} value={index}>
                    {poem.title} - {poem.author}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Theme Selection */}
          <section className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-gray-500 flex items-center">
              <Droplet className="w-4 h-4 mr-2" /> 主题风格
            </label>
            <div className="flex flex-wrap gap-3">
              {(['default', 'dark', 'sepia', 'blush', 'stone'] as ThemeName[]).map(theme => (
                <button
                  key={theme}
                  onClick={() => setConfig(prev => ({ ...prev, theme }))}
                  className={cn(
                    "w-10 h-10 rounded-full border transition-all",
                    "border-gray-300 shadow-sm",
                    config.theme === theme 
                      ? "border-indigo-500 scale-110 shadow-md ring-2 ring-indigo-200" 
                      : "hover:border-gray-400 hover:shadow"
                  )}
                  style={{
                    backgroundColor: 
                      theme === 'default' ? '#ffffff' : 
                      theme === 'dark' ? '#111827' :
                      theme === 'sepia' ? '#f4ebd8' :
                      theme === 'blush' ? '#fff0f5' : '#e5e5e4'
                  }}
                  title={
                    theme === 'default' ? '留白经典' :
                    theme === 'dark' ? '暗夜墨色' :
                    theme === 'sepia' ? '复古泛黄' :
                    theme === 'blush' ? '胭脂粉黛' : '青石浅灰'
                  }
                />
              ))}
            </div>
          </section>

          {/* Shanshui Inkwash Selection */}
          <section className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-gray-500 flex items-center">
              <span className="w-4 h-4 mr-2 flex items-center justify-center text-[10px] border border-gray-400 rounded-full font-bold">墨</span>
              水墨山水底纹
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'none', name: '无底纹' },
                { id: 'classic', name: '远山孤舟' },
                { id: 'sunset', name: '落江夕照' },
                { id: 'bamboo', name: '清风拂竹' },
                { id: 'misty', name: '烟雨遥看' }
              ].map(bg => (
                <button
                  key={bg.id}
                  onClick={() => setConfig(prev => ({ ...prev, inkwashBg: bg.id as any }))}
                  className={cn(
                    "py-2 px-3 text-xs rounded-lg border text-center transition-all cursor-pointer font-medium",
                    config.inkwashBg === bg.id
                      ? "bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm font-bold"
                      : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300"
                  )}
                  style={{ gridColumn: bg.id === 'none' ? 'span 2' : 'auto' }}
                >
                  {bg.name}
                </button>
              ))}
            </div>

            {config.inkwashBg !== 'none' && (
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>底纹不透明度</span>
                  <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px]">
                    {Math.round((config.inkwashOpacity ?? 0.35) * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={config.inkwashOpacity ?? 0.35}
                  onChange={(e) => setConfig(prev => ({ ...prev, inkwashOpacity: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 block"
                />
              </div>
            )}
          </section>

          {/* Settings Grid */}
          <section className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-gray-500 flex items-center">
              <Settings2 className="w-4 h-4 mr-2" /> 排版设置
            </label>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-medium">显示拼音</span>
                <input 
                  type="checkbox" 
                  checked={config.showPinyin}
                  onChange={(e) => setConfig(prev => ({ ...prev, showPinyin: e.target.checked }))}
                  className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
              </label>

              <div className="flex space-x-2">
                <button 
                  onClick={() => setConfig(prev => ({ ...prev, fontFamily: 'serif' }))}
                  className={`flex-1 py-1 px-3 rounded-md text-sm font-serif transition-colors ${config.fontFamily === 'serif' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  宋体
                </button>
                <button 
                  onClick={() => setConfig(prev => ({ ...prev, fontFamily: 'sans' }))}
                  className={`flex-1 py-1 px-3 rounded-md text-sm font-sans transition-colors ${config.fontFamily === 'sans' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  黑体
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="p-6 border-t border-gray-100 bg-white no-print">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-50 text-white rounded-xl shadow-sm font-medium flex items-center justify-center space-x-2 transition-colors cursor-pointer mb-3"
          >
            <Download className="w-5 h-5" />
            <span>{isExporting ? '生成中...' : '下载图片'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="w-full py-3 px-4 bg-white border border-indigo-600 hover:bg-indigo-50 text-indigo-700 rounded-xl shadow-sm font-medium flex items-center justify-center space-x-2 transition-colors cursor-pointer"
          >
            <Printer className="w-5 h-5" />
            <span>打印 PDF</span>
          </button>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden group">
        {/* <header className="p-4 border-b border-gray-200 bg-white md:bg-transparent md:border-b-0 shrink-0 z-20 relative">
          <h2 className="text-xl font-bold flex items-center justify-center space-x-2 text-gray-700 md:hidden">
            <LayoutTemplate className="w-5 h-5" />
            <span>卡片预览</span>
          </h2>
        </header> */}

        <div className="flex-1 bg-gray-100 relative overflow-hidden" ref={containerRef}>
          <div className="absolute inset-0 overflow-y-auto overflow-x-hidden flex justify-center p-4 py-8 md:py-12">
            {/* Sizing wrapper */}
            <div 
              style={{ width: 794 * scale, height: cardHeight * scale }}
              className="relative transition-all duration-200"
            >
              {/* Scaled wrapper for A4 visual */}
              <div 
                className="absolute top-0 left-0 transition-transform duration-200 animate-fade-in fade-in-scale block-print-hide"
                style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
              >
                <div id="print-area" className="shadow-2xl bg-white origin-top-left rounded-2xl overflow-hidden">
                  <PoetryCard ref={cardRef} poem={selectedPoem} config={config} />
                </div>
              </div>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 md:p-4 bg-white hover:bg-gray-50 rounded-full shadow-lg text-gray-500 hover:text-gray-900 border border-gray-200 z-10 cursor-pointer no-print"
            title="上一首"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          
          <button 
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 md:p-4 bg-white hover:bg-gray-50 rounded-full shadow-lg text-gray-500 hover:text-gray-900 border border-gray-200 z-10 cursor-pointer no-print"
            title="下一首"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        </div>
      </main>
    </div>
  );
}
