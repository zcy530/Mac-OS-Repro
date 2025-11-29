import React, { useRef, useState, useEffect } from 'react';

export const Paint: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pencil' | 'eraser' | 'rect'>('pencil');
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, []);

  const getPos = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent) => {
    const { x, y } = getPos(e);
    setIsDrawing(true);
    setStartPos({ x, y });
    
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx && tool !== 'rect') {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.fillStyle = tool === 'eraser' ? '#fff' : '#000';
      ctx.strokeStyle = tool === 'eraser' ? '#fff' : '#000';
      ctx.lineWidth = tool === 'eraser' ? 10 : 2;
    }
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    const { x, y } = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    if (tool === 'pencil' || tool === 'eraser') {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const stopDrawing = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const { x, y } = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    
    if (ctx && tool === 'rect') {
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.strokeRect(startPos.x, startPos.y, x - startPos.x, y - startPos.y);
    }
    
    if (ctx) ctx.closePath();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  };

  const toolClass = (t: string) => 
    `w-10 h-10 border-2 border-black flex items-center justify-center ${tool === t ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'}`;

  return (
    <div className="flex flex-col h-full">
      <div className="flex p-2 border-b-2 border-black space-x-2 bg-gray-100">
        <button className={toolClass('pencil')} onClick={() => setTool('pencil')}>
             ✎
        </button>
        <button className={toolClass('eraser')} onClick={() => setTool('eraser')}>
             ⌫
        </button>
         <button className={toolClass('rect')} onClick={() => setTool('rect')}>
             □
        </button>
        <div className="flex-1"></div>
        <button className="px-4 border-2 border-black font-bold active:bg-black active:text-white" onClick={clearCanvas}>
          Clear
        </button>
      </div>
      <div className="flex-1 overflow-hidden bg-white cursor-crosshair">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>
    </div>
  );
};