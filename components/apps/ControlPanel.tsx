
import React, { useState, useEffect, useRef } from 'react';
import { SystemSettings } from '../../types';

interface ControlPanelProps {
  settings: SystemSettings;
  onUpdate: (newSettings: SystemSettings) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ settings, onUpdate }) => {
  const [date, setDate] = useState(new Date());
  const volumeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Handlers to update parent state
  const setVolume = (vol: number) => onUpdate({ ...settings, volume: vol });
  const setBrightness = (b: number) => onUpdate({ ...settings, brightness: b });
  const setFontFamily = (f: string) => onUpdate({ ...settings, fontFamily: f });
  const setFontSize = (s: 'small'|'medium'|'large') => onUpdate({ ...settings, fontSize: s });
  const setLanguage = (l: 'en'|'zh'|'ja') => onUpdate({ ...settings, language: l });

  const handleVolumeDrag = (e: React.MouseEvent | MouseEvent) => {
    if (volumeRef.current) {
      const rect = volumeRef.current.getBoundingClientRect();
      const height = rect.height;
      const clientY = Math.max(rect.top, Math.min(rect.bottom, e.clientY));
      const relY = clientY - rect.top;
      const val = 7 - Math.floor((relY / height) * 8); 
      setVolume(Math.max(0, Math.min(7, val)));
    }
  };

  const handleMouseDownVolume = (e: React.MouseEvent) => {
    handleVolumeDrag(e);
    const moveHandler = (moveEvent: MouseEvent) => handleVolumeDrag(moveEvent);
    const upHandler = () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseup', upHandler);
    };
    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseup', upHandler);
  };

  // Dither background pattern for the panel
  const ditherPattern = {
    backgroundImage: `conic-gradient(
        #000 0deg 90deg,
        #fff 90deg 180deg,
        #000 180deg 270deg,
        #fff 270deg 360deg
    )`,
    backgroundSize: '2px 2px'
  };

  const t = (key: string) => {
      const dict: Record<string, Record<string, string>> = {
        'Brightness': { en: 'Brightness', zh: '亮度', ja: '明るさ' },
        'Language': { en: 'Language', zh: '语言', ja: '言語' },
        'Font': { en: 'Font', zh: '字体', ja: 'フォント' },
        'Size': { en: 'Size', zh: '大小', ja: 'サイズ' },
      };
      return dict[key]?.[settings.language] || key;
  };

  return (
    <div className="w-full h-full bg-[#bbb] p-[3px] flex gap-[3px] select-none text-black" style={ditherPattern}>
      
      {/* LEFT COLUMN: Speaker Volume */}
      <div className="w-16 bg-white border-2 border-black flex flex-col items-center py-2 justify-between shrink-0">
        <div className="text-2xl">
          🔊
        </div>
        
        {/* Slider Track */}
        <div 
          ref={volumeRef}
          className="relative h-40 w-8 cursor-pointer"
          onMouseDown={handleMouseDownVolume}
        >
          {/* Track Bar */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-black -translate-x-1/2"></div>
          <div className="absolute left-1/2 top-0 bottom-0 w-[6px] bg-white border border-black -translate-x-1/2 opacity-50"></div>
          
          {/* Thumb */}
          <div 
            className="absolute left-0 w-full h-5 bg-white border-2 border-black shadow-[1px_1px_0_0_black] z-10 flex items-center justify-center pointer-events-none transition-all duration-75"
            style={{ bottom: `${(settings.volume / 7) * 80}%` }}
          >
             <div className="w-full h-[1px] bg-black"></div>
          </div>
        </div>

        <div className="font-bold text-xl">{settings.volume}</div>
      </div>

      {/* RIGHT COLUMN: Grid of Settings */}
      <div className="flex-1 flex flex-col gap-[3px] overflow-hidden">
        
        {/* Row 1: Date & Time */}
        <div className="h-12 bg-white border-2 border-black flex items-center justify-between px-4 font-bold font-mono shrink-0">
            <div>{date.toLocaleDateString()}</div>
            <div>{date.toLocaleTimeString()}</div>
        </div>

        {/* Row 2: Brightness & Language */}
        <div className="h-40 flex gap-[3px] shrink-0">
            {/* Brightness */}
            <div className="flex-1 bg-white border-2 border-black p-2 flex flex-col items-center justify-center min-w-0">
                 <div className="font-bold mb-1 border-b-2 border-black w-full text-center">
                    {t('Brightness')}
                 </div>
                 <div className="flex items-center w-full justify-between px-2 gap-2 mt-1">
                     <span className="text-2xl opacity-50">☼</span>
                     <div className="flex space-x-[1px] flex-1 justify-center">
                         {[0,1,2,3,4,5,6,7].map(v => (
                             <div 
                                key={v}
                                className={`w-3 h-8 border border-black cursor-pointer ${Math.floor(settings.brightness / 2) >= v ? 'bg-black' : 'bg-white'}`}
                                onClick={() => setBrightness(v * 2 + 1)}
                             ></div>
                         ))}
                     </div>
                     <span className="text-2xl font-bold">☼</span>
                 </div>
            </div>

            {/* Language */}
            <div className="w-40 bg-white border-2 border-black p-2 flex flex-col items-center shrink-0">
                 <div className="font-bold mb-1 border-b-2 border-black w-full text-center shrink-0">
                     {t('Language')}
                 </div>
                 <div className="flex flex-col w-full mt-1 pl-2 overflow-y-auto">
                     <label className="flex items-center cursor-pointer hover:bg-black hover:text-white px-1">
                         <div className={`w-4 h-4 border-2 border-black mr-2 flex items-center justify-center ${settings.language === 'en' ? 'bg-black' : 'bg-white'}`}>
                            {settings.language === 'en' && <div className="w-2 h-2 bg-white"></div>}
                         </div>
                         English
                         <input 
                            type="radio" 
                            checked={settings.language === 'en'} 
                            onChange={() => setLanguage('en')}
                            className="hidden"
                         />
                     </label>
                     <label className="flex items-center cursor-pointer hover:bg-black hover:text-white px-1">
                        <div className={`w-4 h-4 border-2 border-black mr-2 flex items-center justify-center ${settings.language === 'zh' ? 'bg-black' : 'bg-white'}`}>
                            {settings.language === 'zh' && <div className="w-2 h-2 bg-white"></div>}
                         </div>
                         中文
                         <input 
                            type="radio" 
                            checked={settings.language === 'zh'} 
                            onChange={() => setLanguage('zh')}
                            className="hidden"
                         />
                     </label>
                     <label className="flex items-center cursor-pointer hover:bg-black hover:text-white px-1">
                        <div className={`w-4 h-4 border-2 border-black mr-2 flex items-center justify-center ${settings.language === 'ja' ? 'bg-black' : 'bg-white'}`}>
                            {settings.language === 'ja' && <div className="w-2 h-2 bg-white"></div>}
                         </div>
                         日本語
                         <input 
                            type="radio" 
                            checked={settings.language === 'ja'} 
                            onChange={() => setLanguage('ja')}
                            className="hidden"
                         />
                     </label>
                 </div>
            </div>
        </div>

        {/* Row 3: Font Settings */}
        <div className="flex-1 bg-white border-2 border-black p-2 flex gap-3 min-h-0">
            
            {/* Font Family */}
            <div className="flex-1 border-2 border-black p-1 flex flex-col min-w-0">
                <div className="text-center font-bold border-b-2 border-black mb-1 shrink-0">
                    {t('Font')}
                </div>
                <div className="flex flex-col gap-1 overflow-y-auto pr-1">
                     {['Jersey 20', 'Silkscreen', 'Noto Sans Mono'].map(f => (
                         <div 
                            key={f} 
                            className={`cursor-pointer px-2 truncate ${settings.fontFamily === f ? 'bg-black text-white' : 'hover:bg-gray-200'}`}
                            onClick={() => setFontFamily(f)}
                         >
                             {f}
                         </div>
                     ))}
                </div>
            </div>

            {/* Font Size */}
            <div className="w-40 border-2 border-black p-1 flex flex-col shrink-0">
                <div className="text-center font-bold border-b-2 border-black mb-1 shrink-0">
                    {t('Size')}
                </div>
                 <div className="flex flex-col gap-1 overflow-y-auto">
                     {['small', 'medium', 'large'].map(s => (
                         <div 
                            key={s} 
                            className={`cursor-pointer px-2 capitalize ${settings.fontSize === s ? 'bg-black text-white' : 'hover:bg-gray-200'}`}
                            onClick={() => setFontSize(s as any)}
                         >
                             {s}
                         </div>
                     ))}
                </div>
            </div>

        </div>

      </div>
    </div>
  );
};
