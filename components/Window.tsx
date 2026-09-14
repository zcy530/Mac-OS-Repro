import React, { useState, useRef, useEffect } from 'react';
import { WindowState, AppID } from '../types';

interface WindowProps {
  windowState: WindowState;
  onClose: (id: AppID) => void;
  onFocus: (id: AppID) => void;
  onMove: (id: AppID, x: number, y: number) => void;
  onResize?: (id: AppID, width: number, height: number) => void;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ windowState, onClose, onFocus, onMove, onResize, children }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const resizeStartPos = useRef({ x: 0, y: 0 });
  const startSize = useRef({ width: 0, height: 0 });
  
  const handleMouseDown = (e: React.MouseEvent) => {
    onFocus(windowState.id);
    setIsDragging(true);
    dragStartPos.current = {
      x: e.clientX - windowState.position.x,
      y: e.clientY - windowState.position.y
    };
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFocus(windowState.id);
    setIsResizing(true);
    resizeStartPos.current = { x: e.clientX, y: e.clientY };
    startSize.current = {
      width: windowState.size?.width ?? 400,
      height: windowState.size?.height ?? 300
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragStartPos.current.x;
        const newY = e.clientY - dragStartPos.current.y;
        onMove(windowState.id, newX, newY);
      } else if (isResizing && onResize) {
        const deltaX = e.clientX - resizeStartPos.current.x;
        const deltaY = e.clientY - resizeStartPos.current.y;
        const newWidth = Math.max(200, startSize.current.width + deltaX);
        const newHeight = Math.max(150, startSize.current.height + deltaY);
        onResize(windowState.id, newWidth, newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, windowState.id, onMove, onResize]);

  if (!windowState.isOpen) return null;

  return (
    <div
      className="absolute flex flex-col bg-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] rounded-md overflow-hidden"
      style={{
        left: windowState.position.x,
        top: windowState.position.y,
        width: windowState.size?.width ?? 400,
        height: windowState.size?.height ?? 300,
        zIndex: windowState.zIndex,
      }}
      onMouseDown={() => onFocus(windowState.id)}
    >
      {/* Title Bar */}
      <div
        className="h-9 border-b-2 border-black flex items-center justify-between px-2 cursor-grab active:cursor-grabbing bg-white relative"
        onMouseDown={handleMouseDown}
      >
        {/* Stripes Background for Title Bar */}
        <div className="absolute inset-0 top-1 bottom-1 mx-2 flex flex-col justify-center space-y-[2px] pointer-events-none">
           <div className="h-[2px] bg-black w-full"></div>
           <div className="h-[2px] bg-black w-full"></div>
           <div className="h-[2px] bg-black w-full"></div>
           <div className="h-[2px] bg-black w-full"></div>
           <div className="h-[2px] bg-black w-full"></div>
        </div>

        <div className="relative z-10 bg-white px-1">
             <button
              className="w-5 h-5 border-2 border-black bg-white active:bg-black flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                onClose(windowState.id);
              }}
            >
             <div className="w-2 h-[2px] bg-black"></div>
            </button>
        </div>

        <span className="font-bold bg-white px-4 z-10 mx-auto tracking-wide relative top-[1px]">
          {windowState.title}
        </span>

        {/* Right side spacer to balance the close button */}
        <div className="w-5 h-5 z-10 bg-white"></div> 
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-white relative">
        {children}
      </div>

      {/* Resize Handle */}
      {onResize && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-50 bg-white border-t border-l border-black flex items-center justify-center"
          onMouseDown={handleResizeMouseDown}
        >
          <svg viewBox="0 0 10 10" className="w-full h-full">
            <line x1="0" y1="10" x2="10" y2="0" stroke="black" strokeWidth="1" />
            <line x1="4" y1="10" x2="10" y2="4" stroke="black" strokeWidth="1" />
            <line x1="8" y1="10" x2="10" y2="8" stroke="black" strokeWidth="1" />
          </svg>
        </div>
      )}
    </div>
  );
};