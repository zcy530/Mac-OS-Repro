
import React, { useState } from 'react';
import { AppID, FileSystemItem } from '../../types';

interface FinderProps {
  onOpenApp: (id: AppID) => void;
  onOpenDocument: (item: FileSystemItem) => void;
  files: FileSystemItem[];
}

export const Finder: React.FC<FinderProps> = ({ onOpenApp, onOpenDocument, files }) => {
  const [currentPathId, setCurrentPathId] = useState<string>('root');

  // Get items in current folder
  const currentItems = files.filter(f => f.parentId === currentPathId);

  const handleItemClick = (item: FileSystemItem) => {
    if (item.type === 'folder') {
      setCurrentPathId(item.id);
    } else if (item.type === 'app' && item.appId) {
      onOpenApp(item.appId);
    } else if (item.type === 'document') {
      onOpenDocument(item);
    }
  };

  const handleBack = () => {
    const currentFolder = files.find(f => f.id === currentPathId);
    if (currentFolder && currentFolder.parentId) {
      setCurrentPathId(currentFolder.parentId);
    }
  };

  const renderIcon = (type: string, iconName?: string) => {
    if (type === 'folder') {
      return (
        <svg width="48" height="40" viewBox="0 0 48 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Tab */}
          <path 
            d="M6 10 L8 4 H20 L22 10 Z" 
            stroke="black" 
            strokeWidth="2" 
            fill="white" 
            strokeLinejoin="round"
          />
          {/* Body */}
          <rect x="4" y="10" width="40" height="26" stroke="black" strokeWidth="2" fill="white" />
        </svg>
      );
    } else if (type === 'document') {
      return (
        <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Paper Outline with Dog-ear */}
          <path d="M4 2 H20 L28 10 V38 H4 Z" stroke="black" strokeWidth="2" fill="white" />
          {/* Dog-ear Fold */}
          <path d="M20 2 V10 H28" stroke="black" strokeWidth="2" fill="white" />
          {/* Text Lines */}
          <line x1="8" y1="14" x2="24" y2="14" stroke="black" strokeWidth="2" />
          <line x1="8" y1="20" x2="24" y2="20" stroke="black" strokeWidth="2" />
          <line x1="8" y1="26" x2="24" y2="26" stroke="black" strokeWidth="2" />
          <line x1="8" y1="32" x2="18" y2="32" stroke="black" strokeWidth="2" />
        </svg>
      );
    } else if (type === 'app') {
        let svgContent = null;
        switch(iconName) {
            case 'doc': svgContent = (
                <>
                    <path d="M6 3 H18 V21 H6 V3 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 8 H15" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 12 H15" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 16 H15" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 6 H8" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 10 H8" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 14 H8" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 18 H8" stroke="currentColor" strokeWidth="2" />
                </>
            ); break;
            case 'paint': svgContent = (
                <>
                    <path d="M18 4 L14 8 L10 20 L12 22 L20 10 L22 6 L18 4 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                    <path d="M14 8 L20 10" stroke="currentColor" strokeWidth="1" />
                    <path d="M4 16 C2 16 2 20 4 22 C6 24 10 24 10 22" fill="none" stroke="currentColor" strokeWidth="2" />
                </>
            ); break;
            case 'calc': svgContent = (
                <>
                    <rect x="5" y="2" width="14" height="20" rx="2" fill="white" stroke="currentColor" strokeWidth="2" />
                    <rect x="7" y="5" width="10" height="4" fill="white" stroke="currentColor" strokeWidth="1" />
                    <rect x="7" y="11" width="3" height="3" fill="currentColor" />
                    <rect x="12" y="11" width="3" height="3" fill="currentColor" />
                    <rect x="7" y="15" width="3" height="3" fill="currentColor" />
                    <rect x="12" y="15" width="3" height="3" fill="currentColor" />
                </>
            ); break;
            case 'clock': svgContent = (
              <>
                <circle cx="12" cy="12" r="9" fill="white" stroke="currentColor" strokeWidth="2" />
                <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 2v2 M12 20v2 M2 12h2 M20 12h2" stroke="currentColor" strokeWidth="2" />
              </>
            ); break;
            case 'ai': svgContent = (
                <>
                    <path d="M4 8 H20 V20 H4 Z" fill="white" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 12 H16" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 16 H16" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 4 V8" stroke="currentColor" strokeWidth="2" />
                    <path d="M6 4 L6 8" stroke="currentColor" strokeWidth="2" />
                    <path d="M18 4 L18 8" stroke="currentColor" strokeWidth="2" />
                </>
            ); break;
            case 'puzzle': svgContent = <path d="M10 4h4v4h-4z M14 8h4v4h-4z M6 8h4v4h-4z M10 12h4v4h-4z" fill="white" stroke="currentColor" strokeWidth="2" />; break;
            case 'cp': svgContent = <path d="M4 6h16 M4 12h16 M4 18h16 M8 4v4 M16 10v4 M12 16v4" fill="white" stroke="currentColor" strokeWidth="2" />; break;
            default: return null;
        }

        return (
            <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center mb-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {svgContent}
                </svg>
            </div>
        );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full">
        {/* Breadcrumb / Navigation Bar */}
        <div className="h-8 border-b-2 border-black flex items-center px-2 bg-white shrink-0">
            {currentPathId !== 'root' && (
                <button 
                    onClick={handleBack}
                    className="flex items-center px-2 py-0.5 border border-black hover:bg-black hover:text-white mr-2 text-sm font-bold"
                >
                    &lt; Back
                </button>
            )}
            <span className="font-bold">
              {currentPathId === 'root' ? 'Macintosh HD' : files.find(f => f.id === currentPathId)?.name || 'Unknown'}
            </span>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-wrap gap-4 p-4 select-none items-start content-start overflow-auto">
        {currentItems.map((item) => (
            <div 
                key={item.id} 
                className="flex flex-col items-center w-24 cursor-pointer group"
                onDoubleClick={() => handleItemClick(item)}
            >
            <div className="mb-1 group-active:opacity-50">
                {renderIcon(item.type, item.icon)}
            </div>
            <span className="text-center text-sm font-bold bg-white px-1 border border-transparent group-hover:border-black group-active:bg-black group-active:text-white break-words w-full leading-tight">
                {item.name}
            </span>
            </div>
        ))}
        </div>
    </div>
  );
};
