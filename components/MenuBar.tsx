

import React, { useState, useEffect, useRef } from 'react';
import { SystemSettings } from '../types';

interface MenuItem {
  label?: string;
  action?: string;
  disabled?: boolean;
  type?: 'item' | 'separator';
}

interface MenuBarProps {
  onMenuSelect: (action: string) => void;
  language: SystemSettings['language'];
  isPaintOpen?: boolean;
  onPaintSave?: () => void;
  onPaintClose?: () => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({ 
  onMenuSelect, 
  language,
  isPaintOpen,
  onPaintSave,
  onPaintClose
}) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [time, setTime] = useState<string>('');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      clearInterval(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Translations
  const t = (key: string) => {
    const dict: Record<string, Record<string, string>> = {
      'New Folder': { en: 'New Folder', zh: '新建文件夹', ja: '新規フォルダー' },
      'Open': { en: 'Open', zh: '打开', ja: '開く' },
      'Close': { en: 'Close', zh: '关闭', ja: '閉じる' },
      'Undo': { en: 'Undo', zh: '撤销', ja: '取り消す' },
      'Cut': { en: 'Cut', zh: '剪切', ja: 'カット' },
      'Copy': { en: 'Copy', zh: '复制', ja: 'コピー' },
      'Paste': { en: 'Paste', zh: '粘贴', ja: 'ペースト' },
      'Clear': { en: 'Clear', zh: '清除', ja: '消去' },
      'by Icon': { en: 'by Icon', zh: '按图标', ja: 'アイコンで' },
      'by Name': { en: 'by Name', zh: '按名称', ja: '名前で' },
      'Clean Up': { en: 'Clean Up', zh: '整理', ja: 'クリーンアップ' },
      'Empty Trash': { en: 'Empty Trash', zh: '清空废纸篓', ja: 'ゴミ箱を空にする' },
      'Shutdown': { en: 'Shutdown', zh: '关机', ja: 'システム終了' },
      'File': { en: 'File', zh: '文件', ja: 'ファイル' },
      'Edit': { en: 'Edit', zh: '编辑', ja: '編集' },
      'View': { en: 'View', zh: '查看', ja: '表示' },
      'Special': { en: 'Special', zh: '特别', ja: '特別' },
      'About RetroMac OS...': { en: 'About RetroMac OS...', zh: '关于 RetroMac OS...', ja: 'RetroMac OSについて...' },
      'Alarm Clock': { en: 'Alarm Clock', zh: '闹钟', ja: 'アラームクロック' },
      'Calculator': { en: 'Calculator', zh: '计算器', ja: '計算機' },
      'Control Panel': { en: 'Control Panel', zh: '控制面板', ja: 'コントロールパネル' },
      'Key Caps': { en: 'Key Caps', zh: '键位', ja: 'キーキャップ' },
      'Note Pad': { en: 'Note Pad', zh: '记事本', ja: 'ノートパッド' },
      'Puzzle': { en: 'Puzzle', zh: '拼图', ja: 'パズル' },
      'Scrapbook': { en: 'Scrapbook', zh: '剪贴簿', ja: 'スクラップブック' },
    };
    return dict[key]?.[language] || key;
  };

  const menus: Record<string, MenuItem[]> = {
    apple: [
      { label: t('About RetroMac OS...'), action: 'about', type: 'item' },
      { type: 'separator' },
      { label: t('Alarm Clock'), action: 'alarm', type: 'item' },
      { label: t('Calculator'), action: 'calculator', type: 'item' },
      { label: t('Control Panel'), action: 'control_panel', type: 'item' },
      { label: t('Key Caps'), disabled: true, type: 'item' },
      { label: t('Note Pad'), action: 'notepad', type: 'item' },
      { label: t('Puzzle'), action: 'puzzle', type: 'item' },
      { label: t('Scrapbook'), disabled: true, type: 'item' }
    ],
    file: [
      { label: t('New Folder'), disabled: true, type: 'item' },
      { label: t('Open'), disabled: true, type: 'item' },
      { type: 'separator' },
      { label: t('Close'), action: 'close', type: 'item' }
    ],
    edit: [
      { label: t('Undo'), disabled: true, type: 'item' },
      { type: 'separator' },
      { label: t('Cut'), disabled: true, type: 'item' },
      { label: t('Copy'), disabled: true, type: 'item' },
      { label: t('Paste'), disabled: true, type: 'item' },
      { label: t('Clear'), disabled: true, type: 'item' }
    ],
    view: [
      { label: t('by Icon'), disabled: true, type: 'item' },
      { label: t('by Name'), disabled: true, type: 'item' }
    ],
    special: [
      { label: t('Clean Up'), disabled: true, type: 'item' },
      { label: t('Empty Trash'), disabled: true, type: 'item' },
      { type: 'separator' },
      { label: t('Shutdown'), action: 'shutdown', type: 'item' }
    ]
  };

  const handleMenuClick = (menuKey: string) => {
    setActiveMenu(activeMenu === menuKey ? null : menuKey);
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.disabled || item.type === 'separator') return;
    if (item.action) {
      onMenuSelect(item.action);
    }
    setActiveMenu(null);
  };

  const renderDropdown = (items: MenuItem[]) => (
    <div className="absolute top-full left-0 mt-[1px] min-w-[200px] bg-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] z-50 flex flex-col py-1">
      {items.map((item, idx) => {
        if (item.type === 'separator') {
          return <div key={idx} className="h-[2px] bg-black my-1 mx-2" />;
        }
        return (
          <button
            key={idx}
            className={`text-left px-6 py-1 text-lg leading-tight tracking-wide ${
              item.disabled 
                ? 'text-gray-400 cursor-default' 
                : 'hover:bg-black hover:text-white cursor-pointer active:bg-black active:text-white'
            }`}
            disabled={item.disabled}
            onClick={() => handleItemClick(item)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div ref={menuRef} className="h-9 bg-white border-b-2 border-black flex items-center justify-between px-2 select-none z-50 relative">
      <div className="flex items-center space-x-0 h-full">
        
        {/* Apple Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 flex items-center justify-center ${activeMenu === 'apple' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('apple')}
          >
            <svg width="20" height="20" viewBox="0 0 384 512" fill="currentColor" className="w-5 h-5">
               <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z"/>
            </svg>
          </button>
          {activeMenu === 'apple' && renderDropdown(menus.apple)}
        </div>

        {/* File Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 tracking-wide font-bold ${activeMenu === 'file' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('file')}
          >
            {t('File')}
          </button>
          {activeMenu === 'file' && renderDropdown(menus.file)}
        </div>

        {/* Edit Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 tracking-wide font-bold ${activeMenu === 'edit' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('edit')}
          >
            {t('Edit')}
          </button>
          {activeMenu === 'edit' && renderDropdown(menus.edit)}
        </div>

        {/* View Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 tracking-wide font-bold ${activeMenu === 'view' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('view')}
          >
            {t('View')}
          </button>
          {activeMenu === 'view' && renderDropdown(menus.view)}
        </div>

        {/* Special Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 tracking-wide font-bold ${activeMenu === 'special' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('special')}
          >
            {t('Special')}
          </button>
          {activeMenu === 'special' && renderDropdown(menus.special)}
        </div>

      </div>
      <div className="px-4 font-bold tracking-wide flex items-center space-x-4">
        {isPaintOpen ? (
          <>
            <button onClick={onPaintSave} className="hover:underline">Save</button>
            <button onClick={onPaintClose} className="hover:underline">Close</button>
          </>
        ) : (
          time
        )}
      </div>
    </div>
  );
};