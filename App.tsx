import React, { useState, useEffect } from 'react';
import { MenuBar } from './components/MenuBar';
import { Window } from './components/Window';
import { Notepad } from './components/apps/Notepad';
import { Paint, PaintRef } from './components/apps/Paint';
import { Calculator } from './components/apps/Calculator';
import { AiAssistant } from './components/apps/AiAssistant';
import { AlarmClock } from './components/apps/AlarmClock';
import { Puzzle } from './components/apps/Puzzle';
import { ControlPanel } from './components/apps/ControlPanel';
import { Finder } from './components/apps/Finder';
import { WindowState, AppID, SystemSettings, FileSystemItem } from './types';

const INITIAL_WINDOWS: WindowState[] = [
  { id: AppID.HARD_DRIVE, title: 'Macintosh HD', isOpen: false, zIndex: 1, position: { x: 50, y: 50 }, size: { width: 560, height: 350 }, isMinimized: false },
  { id: AppID.NOTEPAD, title: 'Notepad', isOpen: false, zIndex: 1, position: { x: 100, y: 100 }, size: { width: 400, height: 300 }, isMinimized: false },
  { id: AppID.PAINT, title: 'MacPaint', isOpen: false, zIndex: 1, position: { x: 0, y: 38 }, size: { width: 1024, height: 700 }, isMinimized: false },
  { id: AppID.CALCULATOR, title: 'Calculator', isOpen: false, zIndex: 1, position: { x: 200, y: 200 }, size: { width: 260, height: 380 }, isMinimized: false },
  { id: AppID.AI_ASSISTANT, title: 'Knowledge Nav', isOpen: false, zIndex: 1, position: { x: 300, y: 80 }, size: { width: 400, height: 500 }, isMinimized: false },
  { id: AppID.ALARM_CLOCK, title: 'Alarm Clock', isOpen: false, zIndex: 1, position: { x: 500, y: 50 }, size: { width: 320, height: 380 }, isMinimized: false },
  { id: AppID.PUZZLE, title: 'Puzzle', isOpen: false, zIndex: 1, position: { x: 250, y: 150 }, size: { width: 200, height: 250 }, isMinimized: false },
  { id: AppID.CONTROL_PANEL, title: 'Control Panel', isOpen: false, zIndex: 1, position: { x: 80, y: 80 }, size: { width: 640, height: 420 }, isMinimized: false },
  { id: AppID.FINDER, title: 'Finder', isOpen: true, zIndex: 0, position: { x: 0, y: 0 }, isMinimized: true } // Virtual window for desktop
];

const INITIAL_FILES: FileSystemItem[] = [
  { id: 'apps', name: 'Applications', type: 'folder', parentId: 'root' },
  { id: 'docs', name: 'Documents', type: 'folder', parentId: 'root' },
  { id: 'music', name: 'Music', type: 'folder', parentId: 'root' },
  { id: 'pics', name: 'Pictures', type: 'folder', parentId: 'root' },
  { id: 'readme', name: 'ReadMe', type: 'document', parentId: 'root', content: 'Welcome to RetroMac OS!' },
  { id: 'sysinfo', name: 'System Info', type: 'document', parentId: 'root', content: 'RetroMac OS v1.0' },
  
  // Apps in Applications folder
  { id: 'app-notepad', name: 'Notepad', type: 'app', parentId: 'apps', appId: AppID.NOTEPAD, icon: 'doc' },
  { id: 'app-paint', name: 'MacPaint', type: 'app', parentId: 'apps', appId: AppID.PAINT, icon: 'paint' },
  { id: 'app-calc', name: 'Calculator', type: 'app', parentId: 'apps', appId: AppID.CALCULATOR, icon: 'calc' },
  { id: 'app-alarm', name: 'Alarm Clock', type: 'app', parentId: 'apps', appId: AppID.ALARM_CLOCK, icon: 'clock' },
  { id: 'app-ai', name: 'AI Assistant', type: 'app', parentId: 'apps', appId: AppID.AI_ASSISTANT, icon: 'ai' },
  { id: 'app-puzzle', name: 'Puzzle', type: 'app', parentId: 'apps', appId: AppID.PUZZLE, icon: 'puzzle' },
  { id: 'app-cp', name: 'Control Panel', type: 'app', parentId: 'apps', appId: AppID.CONTROL_PANEL, icon: 'cp' },
];

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [topZIndex, setTopZIndex] = useState(10);
  const [files, setFiles] = useState<FileSystemItem[]>(INITIAL_FILES);
  const paintRef = React.useRef<PaintRef>(null);
  
  // Global System Settings
  const [settings, setSettings] = useState<SystemSettings>({
    volume: 3,
    brightness: 10,
    fontSize: 'medium',
    fontFamily: 'Noto Sans Mono',
    language: 'en'
  });

  // Click Sound Effect
  useEffect(() => {
    const playClickSound = () => {
      // Only play if volume is > 0
      if (settings.volume === 0) return;

      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Mechanical Keyboard Switch Simulation (Blue Switch Style)
      // Combining a high-pitched "click" with a low-pitched "thock" (bottom out).

      // 1. The "Click" (High pitched snap mechanism)
      const oscClick = ctx.createOscillator();
      const gainClick = ctx.createGain();
      oscClick.connect(gainClick);
      gainClick.connect(ctx.destination);
      
      oscClick.type = 'square';
      oscClick.frequency.setValueAtTime(1200, ctx.currentTime);
      oscClick.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.01);
      
      // Sharp, short click
      gainClick.gain.setValueAtTime((settings.volume / 7) * 0.15, ctx.currentTime);
      gainClick.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.01);
      
      oscClick.start();
      oscClick.stop(ctx.currentTime + 0.01);

      // 2. The "Thock" (Keycap hitting the plate)
      const oscThock = ctx.createOscillator();
      const gainThock = ctx.createGain();
      oscThock.connect(gainThock);
      gainThock.connect(ctx.destination);

      oscThock.type = 'triangle';
      oscThock.frequency.setValueAtTime(300, ctx.currentTime);
      oscThock.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.05);

      // Deeper body sound
      gainThock.gain.setValueAtTime((settings.volume / 7) * 0.3, ctx.currentTime);
      gainThock.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      oscThock.start();
      oscThock.stop(ctx.currentTime + 0.05);
    };

    const handleClick = () => {
      playClickSound();
    };

    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, [settings.volume]);

  const openWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isOpen: true, zIndex: topZIndex + 1, isMinimized: false };
      }
      return w;
    }));
    setTopZIndex(prev => prev + 1);
  };

  const openDocument = (item: FileSystemItem) => {
    setWindows(prev => prev.map(w => {
      if (w.id === AppID.NOTEPAD) {
        return { 
          ...w, 
          isOpen: true, 
          zIndex: topZIndex + 1, 
          isMinimized: false, 
          content: item.content,
          openedFileId: item.id,
          openedFileName: item.name
        };
      }
      return w;
    }));
    setTopZIndex(prev => prev + 1);
  };

  const closeWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => w.id === id ? { 
      ...w, 
      isOpen: false,
      content: undefined,
      openedFileId: undefined,
      openedFileName: undefined
    } : w));
  };

  const focusWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: topZIndex + 1 } : w));
    setTopZIndex(prev => prev + 1);
  };

  const moveWindow = (id: AppID, x: number, y: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, position: { x, y } } : w));
  };

  const resizeWindow = (id: AppID, width: number, height: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, size: { width, height } } : w));
  };

  const addFile = (file: FileSystemItem) => {
    setFiles(prev => [...prev, file]);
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
    const windowState = windows.find(w => w.id === id);
    switch (id) {
      case AppID.HARD_DRIVE: return <Finder onOpenApp={openWindow} onOpenDocument={openDocument} files={files} />;
      case AppID.NOTEPAD: return <Notepad 
        key={windowState?.openedFileId || 'notepad-app'}
        initialContent={windowState?.content}
        initialFilename={windowState?.openedFileName}
        onSave={(name, content) => {
          if (windowState?.openedFileId) {
            setFiles(prev => prev.map(f => 
              f.id === windowState.openedFileId 
                ? { ...f, content, name }
                : f
            ));
          } else {
            addFile({
              id: `doc-${Date.now()}`,
              name,
              type: 'document',
              parentId: 'docs',
              content
            });
          }
        }} 
        onClose={() => closeWindow(AppID.NOTEPAD)}
      />;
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
    fontFamily: `"${settings.fontFamily}", sans-serif`,
    fontSize: settings.fontSize === 'small' ? '16px' : settings.fontSize === 'large' ? '26px' : '20px',
    filter: `brightness(${0.5 + (settings.brightness / 15) * 0.7})`
  };

  const t = (key: string) => {
    const dict: Record<string, Record<string, string>> = {
      'Macintosh HD': { en: 'Macintosh HD', zh: 'Macintosh HD', ja: 'Macintosh HD' },
      'Notepad': { en: 'Notepad', zh: '记事本', ja: 'ノートパッド' },
      'MacPaint': { en: 'MacPaint', zh: '画板', ja: 'Macペイント' },
      'Calculator': { en: 'Calculator', zh: '计算器', ja: '計算機' },
      'Alarm Clock': { en: 'Alarm Clock', zh: '闹钟', ja: '目覚まし時計' },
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
          <MenuBar 
            onMenuSelect={handleMenuSelect} 
            language={settings.language}
            isPaintOpen={windows.find(w => w.id === AppID.PAINT)?.isOpen}
            onPaintSave={() => paintRef.current?.save()}
            onPaintClose={() => closeWindow(AppID.PAINT)}
          />
          
          {/* Desktop Area */}
          <div className="flex-1 retro-desktop relative overflow-hidden p-4">
            
            {/* Right Aligned Disk Icons */}
            <div className="absolute top-4 right-12 flex flex-col items-end gap-6 z-0">
              <DesktopIcon label={t("Macintosh HD")} icon="hdd" onClick={() => openWindow(AppID.HARD_DRIVE)} />
              <DesktopIcon label={t("Notepad")} icon="doc" onClick={() => openWindow(AppID.NOTEPAD)} />
              <DesktopIcon label={t("MacPaint")} icon="paint" onClick={() => openWindow(AppID.PAINT)} />
              <DesktopIcon label={t("Calculator")} icon="calc" onClick={() => openWindow(AppID.CALCULATOR)} />
              <DesktopIcon label={t("Alarm Clock")} icon="clock" onClick={() => openWindow(AppID.ALARM_CLOCK)} />
              <DesktopIcon label={t("AI Assistant")} icon="ai" onClick={() => openWindow(AppID.AI_ASSISTANT)} />
            </div>

            {/* Trash Icon (Bottom Right) */}
            <div className="absolute bottom-4 right-12 z-0">
               <DesktopIcon label={t("Trash")} icon="trash" onClick={() => {}} />
            </div>

            {/* Windows */}
            {windows.map(win => {
                // Special case for Paint: Render full screen without Window wrapper
                if (win.id === AppID.PAINT) {
                    if (!win.isOpen) return null;
                    return (
                        <div 
                            key={win.id} 
                            className="absolute inset-0 z-50 bg-white"
                            style={{ zIndex: win.zIndex }}
                            onMouseDown={() => focusWindow(win.id)}
                        >
                            <Paint ref={paintRef} onClose={() => closeWindow(AppID.PAINT)} />
                        </div>
                    );
                }

                return win.id !== AppID.FINDER && (
                    <Window
                        key={win.id}
                        windowState={win}
                        onClose={closeWindow}
                        onFocus={focusWindow}
                        onMove={moveWindow}
                        onResize={resizeWindow}
                    >
                        {renderApp(win.id)}
                    </Window>
                );
            })}
          </div>
      </div>
    </div>
  );
}

// Icon Component
const DesktopIcon: React.FC<{ label: string; icon: string; onClick: () => void }> = ({ label, icon, onClick }) => {
    const renderSvg = () => {
        switch(icon) {
            case 'hdd': return (
                <>
                    {/* Floppy Disk Body */}
                    <path d="M5 3 H19 V21 H5 V3 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                    {/* Shutter */}
                    <path d="M8 3 V9 H16 V3" fill="white" stroke="currentColor" strokeWidth="2" />
                    {/* Label Area */}
                    <path d="M7 14 H17 V19 H7 V14 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                </>
            );
            case 'doc': return (
                <>
                    {/* Notepad Page */}
                    <path d="M6 3 H18 V21 H6 V3 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                    {/* Lines */}
                    <path d="M9 8 H15" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 12 H15" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 16 H15" stroke="currentColor" strokeWidth="2" />
                    {/* Spiral Binding Hints */}
                    <path d="M4 6 H8" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 10 H8" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 14 H8" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 18 H8" stroke="currentColor" strokeWidth="2" />
                </>
            );
            case 'paint': return (
                <>
                    {/* Brush Handle */}
                    <path d="M18 4 L14 8 L10 20 L12 22 L20 10 L22 6 L18 4 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                    {/* Brush Detail */}
                    <path d="M14 8 L20 10" stroke="currentColor" strokeWidth="1" />
                    {/* Paint Blob */}
                    <path d="M4 16 C2 16 2 20 4 22 C6 24 10 24 10 22" fill="none" stroke="currentColor" strokeWidth="2" />
                </>
            );
            case 'calc': return (
                <>
                    {/* Calculator Body */}
                    <rect x="5" y="2" width="14" height="20" rx="2" fill="white" stroke="currentColor" strokeWidth="2" />
                    {/* Screen */}
                    <rect x="7" y="5" width="10" height="4" fill="white" stroke="currentColor" strokeWidth="1" />
                    {/* Buttons */}
                    <rect x="7" y="11" width="3" height="3" fill="currentColor" />
                    <rect x="12" y="11" width="3" height="3" fill="currentColor" />
                    <rect x="7" y="15" width="3" height="3" fill="currentColor" />
                    <rect x="12" y="15" width="3" height="3" fill="currentColor" />
                </>
            );
            case 'clock': return (
              <>
                <circle cx="12" cy="12" r="9" fill="white" stroke="currentColor" strokeWidth="2" />
                <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 2v2 M12 20v2 M2 12h2 M20 12h2" stroke="currentColor" strokeWidth="2" />
              </>
            );
            case 'ai': return (
                <>
                    <path d="M4 8 H20 V20 H4 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 12 H16" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 16 H16" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 4 V8" stroke="currentColor" strokeWidth="2" />
                    <path d="M6 4 L6 8" stroke="currentColor" strokeWidth="2" />
                    <path d="M18 4 L18 8" stroke="currentColor" strokeWidth="2" />
                </>
            );
            case 'trash': return (
                <>
                    <path d="M5 6h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M7 6v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6" fill="white" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 6V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" fill="white" stroke="currentColor" strokeWidth="2"/>
                    <line x1="10" y1="10" x2="10" y2="18" stroke="currentColor" strokeWidth="2"/>
                    <line x1="12" y1="10" x2="12" y2="18" stroke="currentColor" strokeWidth="2"/>
                    <line x1="14" y1="10" x2="14" y2="18" stroke="currentColor" strokeWidth="2"/>
                </>
            );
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
      <span className="bg-white border-2 border-transparent px-1 group-hover:border-black group-hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-center leading-tight font-bold">
        {label}
      </span>
    </div>
  );
};