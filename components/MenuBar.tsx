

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
}

export const MenuBar: React.FC<MenuBarProps> = ({ onMenuSelect, language }) => {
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
               <path d="M17.3,6.3c-0.2-2.6-2.1-4.5-4.5-4.5c-1.8,0-3.2,1-4,2.4C8,3.5,7.3,3.3,6.6,3.3c-2.9,0-5.3,2.4-5.3,5.3c0,2.9,2.4,5.3,5.3,5.3c0.7,0,1.4-0.2,2-0.5c0.5,1.2,1.7,2.1,3,2.1c0.7,0,1.4-0.3,1.9-0.7c0.1,0.6,0.5,1.1,1.1,1.1h0.2c0.2,0,0.4-0.2,0.4-0.4V9.6c0-0.2-0.2-0.4-0.4-0.4h-0.2c-0.6,0-1.1,0.5-1.1,1.1c0,0.1,0,0.2,0.1,0.2c-0.3,0.3-0.7,0.5-1.1,0.5c-0.9,0-1.6-0.7-1.6-1.6c0-0.9,0.7-1.6,1.6-1.6c0.6,0,1.1,0.3,1.4,0.8c0.2-0.1,0.4-0.1,0.6-0.1C15.6,8.5,17.3,7.5,17.3,6.3z M6.6,12.5c-2.1,0-3.9-1.7-3.9-3.9c0-2.1,1.7-3.9,3.9-3.9c0.9,0,1.7,0.3,2.3,0.8C8.5,6.2,8.1,7.1,8.1,8c0,0.9,0.3,1.7,0.8,2.4C8.4,11.8,7.5,12.5,6.6,12.5z" />
            </svg>
          </button>
          {activeMenu === 'apple' && renderDropdown(menus.apple)}
        </div>

        {/* File Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 text-xl tracking-wide font-bold ${activeMenu === 'file' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('file')}
          >
            {t('File')}
          </button>
          {activeMenu === 'file' && renderDropdown(menus.file)}
        </div>

        {/* Edit Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 text-xl tracking-wide font-bold ${activeMenu === 'edit' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('edit')}
          >
            {t('Edit')}
          </button>
          {activeMenu === 'edit' && renderDropdown(menus.edit)}
        </div>

        {/* View Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 text-xl tracking-wide font-bold ${activeMenu === 'view' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('view')}
          >
            {t('View')}
          </button>
          {activeMenu === 'view' && renderDropdown(menus.view)}
        </div>

        {/* Special Menu */}
        <div className="relative h-full">
          <button 
            className={`h-full px-4 text-xl tracking-wide font-bold ${activeMenu === 'special' ? 'bg-black text-white' : 'active:bg-black active:text-white'}`}
            onClick={() => handleMenuClick('special')}
          >
            {t('Special')}
          </button>
          {activeMenu === 'special' && renderDropdown(menus.special)}
        </div>

      </div>
      <div className="text-xl px-4 font-bold tracking-wide">
        {time}
      </div>
    </div>
  );
};