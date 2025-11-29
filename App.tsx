


import React, { useState } from 'react';
import { MenuBar } from './components/MenuBar';
import { Window } from './components/Window';
import { Notepad } from './components/apps/Notepad';
import { Paint } from './components/apps/Paint';
import { Calculator } from './components/apps/Calculator';
import { AiAssistant } from './components/apps/AiAssistant';
import { AlarmClock } from './components/apps/AlarmClock';
import { Puzzle } from './components/apps/Puzzle';
import { ControlPanel } from './components/apps/ControlPanel';
import { WindowState, AppID, SystemSettings } from './types';

const INITIAL_WINDOWS: WindowState[] = [
  { id: AppID.NOTEPAD, title: 'Notepad', isOpen: false, zIndex: 1, position: { x: 100, y: 100 }, size: { width: 400, height: 300 }, isMinimized: false },
  { id: AppID.PAINT, title: 'MacPaint', isOpen: false, zIndex: 1, position: { x: 150, y: 150 }, size: { width: 500, height: 400 }, isMinimized: false },
  { id: AppID.CALCULATOR, title: 'Calculator', isOpen: false, zIndex: 1, position: { x: 200, y: 200 }, size: { width: 260, height: 380 }, isMinimized: false },
  { id: AppID.AI_ASSISTANT, title: 'Knowledge Nav', isOpen: false, zIndex: 1, position: { x: 300, y: 80 }, size: { width: 400, height: 500 }, isMinimized: false },
  { id: AppID.ALARM_CLOCK, title: 'Alarm Clock', isOpen: false, zIndex: 1, position: { x: 500, y: 50 }, size: { width: 200, height: 100 }, isMinimized: false },
  { id: AppID.PUZZLE, title: 'Puzzle', isOpen: false, zIndex: 1, position: { x: 250, y: 150 }, size: { width: 200, height: 250 }, isMinimized: false },
  { id: AppID.CONTROL_PANEL, title: 'Control Panel', isOpen: false, zIndex: 1, position: { x: 80, y: 80 }, size: { width: 500, height: 320 }, isMinimized: false },
  { id: AppID.FINDER, title: 'Finder', isOpen: true, zIndex: 0, position: { x: 0, y: 0 }, isMinimized: true } // Virtual window for desktop
];

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [topZIndex, setTopZIndex] = useState(10);
  
  // Global System Settings
  const [settings, setSettings] = useState<SystemSettings>({
    volume: 3,
    brightness: 10,
    fontSize: 'medium',
    fontFamily: 'Jersey 20',
    language: 'en'
  });

  const openWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isOpen: true, zIndex: topZIndex + 1, isMinimized: false };
      }
      return w;
    }));
    setTopZIndex(prev => prev + 1);
  };

  const closeWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
  };

  const focusWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: topZIndex + 1 } : w));
    setTopZIndex(prev => prev + 1);
  };

  const moveWindow = (id: AppID, x: number, y: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, position: { x, y } } : w));
  };

  const handleMenuSelect = (action: string) => {
    switch (action) {
      case 'about':
        alert('RetroMac OS v1.0\n\nA tribute to the 1984 Macintosh.\nBuilt with React & Gemini.');
        break;
      case 'close':
        // Find the top-most open window that isn't the Finder
        const openWindows = windows.filter(w => w.isOpen && w.id !== AppID.FINDER);
        if (openWindows.length > 0) {
          const topWindow = openWindows.reduce((prev, current) => 
            (prev.zIndex > current.zIndex) ? prev : current
          );
          closeWindow(topWindow.id);
        }
        break;
      case 'notepad':
        openWindow(AppID.NOTEPAD);
        break;
      case 'calculator':
        openWindow(AppID.CALCULATOR);
        break;
      case 'alarm':
        openWindow(AppID.ALARM_CLOCK);
        break;
      case 'puzzle':
        openWindow(AppID.PUZZLE);
        break;
      case 'control_panel':
        openWindow(AppID.CONTROL_PANEL);
        break;
      case 'shutdown':
        if(confirm("Are you sure you want to shut down?")) {
            const root = document.getElementById('root');
            if (root) root.innerHTML = '<div style="height:100vh;background:black;color:white;display:flex;align-items:center;justify-content:center;font-family:monospace;">It is now safe to turn off your computer.</div>';
        }
        break;
      default:
        break;
    }
  };

  // Render Logic
  const renderApp = (id: AppID) => {
    switch (id) {
      case AppID.NOTEPAD: return <Notepad />;
      case AppID.PAINT: return <Paint />;
      case AppID.CALCULATOR: return <Calculator />;
      case AppID.AI_ASSISTANT: return <AiAssistant />;
      case AppID.ALARM_CLOCK: return <AlarmClock />;
      case AppID.PUZZLE: return <Puzzle />;
      case AppID.CONTROL_PANEL: 
        return <ControlPanel settings={settings} onUpdate={setSettings} />;
      default: return null;
    }
  };

  // Compute Global Styles based on Settings
  const screenStyle: React.CSSProperties = {
    fontFamily: settings.fontFamily,
    fontSize: settings.fontSize === 'small' ? '14px' : settings.fontSize === 'large' ? '24px' : '18px',
    filter: `brightness(${0.5 + (settings.brightness / 15) * 0.7})`
  };

  const t = (key: string) => {
    const dict: Record<string, Record<string, string>> = {
      'Hard Drive': { en: 'Hard Drive', zh: '硬盘', ja: 'ハードドライブ' },
      'Notepad': { en: 'Notepad', zh: '记事本', ja: 'ノートパッド' },
      'MacPaint': { en: 'MacPaint', zh: '画板', ja: 'Macペイント' },
      'Calculator': { en: 'Calculator', zh: '计算器', ja: '計算機' },
      'AI Assistant': { en: 'AI Assistant', zh: 'AI助手', ja: 'AIアシスタント' },
      'Trash': { en: 'Trash', zh: '废纸篓', ja: 'ゴミ箱' },
    };
    return dict[key]?.[settings.language] || key;
  };

  return (
    <div className="h-screen w-screen bg-black flex items-center justify-center p-4 sm:p-8">
      {/* The Actual Screen */}
      <div 
          className="w-full h-full max-w-[1280px] bg-white relative overflow-hidden flex flex-col rounded-lg shadow-2xl"
          style={screenStyle}
      >
          <MenuBar onMenuSelect={handleMenuSelect} language={settings.language} />
          
          {/* Desktop Area */}
          <div className="flex-1 retro-desktop relative overflow-hidden p-4">
            
            {/* Right Aligned Disk Icons */}
            <div className="absolute top-4 right-4 flex flex-col items-end gap-6 z-0">
              <DesktopIcon label={t("Hard Drive")} icon="hdd" onClick={() => {}} />
              <DesktopIcon label={t("Notepad")} icon="doc" onClick={() => openWindow(AppID.NOTEPAD)} />
              <DesktopIcon label={t("MacPaint")} icon="paint" onClick={() => openWindow(AppID.PAINT)} />
              <DesktopIcon label={t("Calculator")} icon="calc" onClick={() => openWindow(AppID.CALCULATOR)} />
              <DesktopIcon label={t("AI Assistant")} icon="ai" onClick={() => openWindow(AppID.AI_ASSISTANT)} />
            </div>

            {/* Trash Icon (Bottom Right) */}
            <div className="absolute bottom-4 right-4 z-0">
               <DesktopIcon label={t("Trash")} icon="trash" onClick={() => {}} />
            </div>

            {/* Windows */}
            {windows.map(win => (
                win.id !== AppID.FINDER && (
                    <Window
                        key={win.id}
                        windowState={win}
                        onClose={closeWindow}
                        onFocus={focusWindow}
                        onMove={moveWindow}
                    >
                        {renderApp(win.id)}
                    </Window>
                )
            ))}
          </div>
      </div>
    </div>
  );
}

// Icon Component
const DesktopIcon: React.FC<{ label: string; icon: string; onClick: () => void }> = ({ label, icon, onClick }) => {
    const renderSvg = () => {
        switch(icon) {
            case 'hdd': return <path d="M4 6h16v12H4z M6 10h12v1H6z" fill="white" stroke="currentColor" strokeWidth="2" />;
            case 'doc': return <path d="M6 2h8l4 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="white" stroke="currentColor" strokeWidth="2" />;
            case 'paint': return <path d="M12 2L2 12l4 4 10-10z M2 22h20" fill="white" stroke="currentColor" strokeWidth="2" />;
            case 'calc': return <rect x="4" y="2" width="16" height="20" rx="2" fill="white" stroke="currentColor" strokeWidth="2" />;
            case 'ai': return <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z M12 6v12 M6 12h12" fill="white" stroke="currentColor" strokeWidth="2" />;
            case 'trash': return <path d="M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" fill="white" stroke="currentColor" strokeWidth="2" />;
            default: return null;
        }
    }
  return (
    <div 
        className="flex flex-col items-center w-24 cursor-pointer group active:opacity-50"
        onDoubleClick={onClick}
    >
      <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center mb-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {renderSvg()}
        </svg>
      </div>
      <span className="bg-white border-2 border-transparent px-1 group-hover:border-black group-hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-center leading-tight font-bold text-lg">
        {label}
      </span>
    </div>
  );
};