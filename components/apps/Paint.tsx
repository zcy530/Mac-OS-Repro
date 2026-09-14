import React, { useRef, useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import helloImg from '../../hello.png';

type ToolType = 
  | 'lasso' | 'marquee' 
  | 'hand' | 'text' 
  | 'bucket' | 'spray' 
  | 'brush' | 'pencil' 
  | 'line' | 'eraser' 
  | 'rect' | 'rect_fill' 
  | 'round_rect' | 'round_rect_fill' 
  | 'oval' | 'oval_fill' 
  | 'freeform' | 'freeform_fill' 
  | 'polygon' | 'polygon_fill';

const TOOLS: ToolType[] = [
  'lasso', 'marquee',
  'hand', 'text',
  'bucket', 'spray',
  'brush', 'pencil',
  'line', 'eraser',
  'rect', 'rect_fill',
  'round_rect', 'round_rect_fill',
  'oval', 'oval_fill',
  'freeform', 'freeform_fill',
  'polygon', 'polygon_fill'
];

const PATTERNS = [
  'bg-black',
  'bg-gray-800',
  'bg-gray-600',
  'bg-gray-400',
  'bg-gray-200',
  'bg-white',
  'bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IndoaXRlIi8+PHJlY3Qgd2lkdGg9IjEiIGhlaWdodD0iMSIgZmlsbD0iYmxhY2siLz48L3N2Zz4=")]', // Dots
  'bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTAgNEw0IDBaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=")]', // Lines
  'bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IndoaXRlIi8+PHJlY3Qgd2lkdGg9IjQiIGhlaWdodD0iNCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI0IiB5PSI0IiB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJibGFjayIvPjwvc3ZnPg==")]', // Checker
  'bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IndoaXRlIi8+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjIiIGhlaWdodD0iMiIgZmlsbD0iYmxhY2siLz48L3N2Zz4=")]', // Grid
];

const ToolIcon: React.FC<{ tool: ToolType }> = ({ tool }) => {
  switch (tool) {
    case 'lasso': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M12 4c-4 0-7 3-7 7 0 4 3 7 7 7s7-3 7-7c0-1 0-2-1-2" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="18" cy="9" r="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'marquee': return <svg viewBox="0 0 24 24" className="w-10 h-10"><rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2"/></svg>;
    case 'hand': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M12 2a2 2 0 0 1 2 2v6h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V4a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'text': return <svg viewBox="0 0 24 24" className="w-10 h-10"><text x="12" y="18" textAnchor="middle" fontSize="20" fontFamily="serif" fill="currentColor">A</text></svg>;
    case 'bucket': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M4 10l8-8 8 8-8 8z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M12 18v4" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'spray': return <svg viewBox="0 0 24 24" className="w-10 h-10"><rect x="8" y="8" width="8" height="12" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M8 8l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="4" r="1" fill="currentColor"/></svg>;
    case 'brush': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M8 20c0-4 4-8 4-14 0 6 4 10 4 14H8z" fill="currentColor"/></svg>;
    case 'pencil': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M18 2l4 4-10 10H8v-4L18 2z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'line': return <svg viewBox="0 0 24 24" className="w-10 h-10"><line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'eraser': return <svg viewBox="0 0 24 24" className="w-10 h-10"><rect x="6" y="6" width="12" height="12" transform="rotate(-15 12 12)" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M8 16l4 4" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'rect': return <svg viewBox="0 0 24 24" className="w-10 h-10"><rect x="4" y="6" width="16" height="12" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'rect_fill': return <svg viewBox="0 0 24 24" className="w-10 h-10"><rect x="4" y="6" width="16" height="12" fill="currentColor"/></svg>;
    case 'round_rect': return <svg viewBox="0 0 24 24" className="w-10 h-10"><rect x="4" y="6" width="16" height="12" rx="4" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'round_rect_fill': return <svg viewBox="0 0 24 24" className="w-10 h-10"><rect x="4" y="6" width="16" height="12" rx="4" fill="currentColor"/></svg>;
    case 'oval': return <svg viewBox="0 0 24 24" className="w-10 h-10"><ellipse cx="12" cy="12" rx="8" ry="6" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'oval_fill': return <svg viewBox="0 0 24 24" className="w-10 h-10"><ellipse cx="12" cy="12" rx="8" ry="6" fill="currentColor"/></svg>;
    case 'freeform': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M4 12c2-4 6-8 10-4s4 8 0 12-8 0-10-8z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'freeform_fill': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M4 12c2-4 6-8 10-4s4 8 0 12-8 0-10-8z" fill="currentColor"/></svg>;
    case 'polygon': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M12 4l8 6-4 10H8L4 10z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
    case 'polygon_fill': return <svg viewBox="0 0 24 24" className="w-10 h-10"><path d="M12 4l8 6-4 10H8L4 10z" fill="currentColor"/></svg>;
    default: return null;
  }
};

export interface PaintRef {
  save: () => void;
}

export const Paint = forwardRef<PaintRef, { onClose?: () => void }>(({ onClose }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<ToolType>('pencil');
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [lineWidth, setLineWidth] = useState(2);
  const [selectedPattern, setSelectedPattern] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [hasLoadedInitialImage, setHasLoadedInitialImage] = useState(false);
  const [fileName, setFileName] = useState('untitled');
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [tempFileName, setTempFileName] = useState('');

  const containerRef = useRef<HTMLDivElement>(null);
  const isDirtyRef = useRef(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const drawHelloImage = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, img: HTMLImageElement) => {
    // Calculate scale to fit, but make it bigger as requested
    // Use 1.0 of canvas width or height, whichever fits
    const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 1.0;
    const w = img.width * scale;
    const h = img.height * scale;
    const x = (canvas.width - w) / 2;
    // Shift down by 16px to account for the difference between top margin (m-2=8px) and bottom margin (mb-10=40px)
    // This aligns the image with the visual center of the window rather than just the canvas
    const y = (canvas.height - h) / 4;

    // Create an offscreen canvas for low-res processing
    const pixelFactor = 4; // Higher = more pixelated/lower res
    const offCanvas = document.createElement('canvas');
    offCanvas.width = Math.ceil(canvas.width / pixelFactor);
    offCanvas.height = Math.ceil(canvas.height / pixelFactor);
    const offCtx = offCanvas.getContext('2d');
    
    if (!offCtx) return;

    // Draw scaled down image to offscreen canvas
    offCtx.drawImage(img, x / pixelFactor, y / pixelFactor, w / pixelFactor, h / pixelFactor);
    
    // Dithering on the small canvas
    const imageData = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height);
    const data = imageData.data;
    const width = offCanvas.width;
    
    for (let y = 0; y < offCanvas.height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        // Simple grayscale
        const oldVal = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114);
        const newVal = oldVal < 128 ? 0 : 255;
        
        data[i] = newVal;
        data[i + 1] = newVal;
        data[i + 2] = newVal;
        // Alpha remains unchanged (or set to 255 if transparent)
        if (data[i+3] > 0) data[i+3] = 255;
      }
    }
    
    offCtx.putImageData(imageData, 0, 0);

    // Draw the low-res result back to the main canvas, scaled up
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(offCanvas, 0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    const updateCanvasSize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (container && canvas) {
        const { clientWidth, clientHeight } = container;
        // Only update if dimensions changed to avoid loops/flicker
        if (canvas.width !== clientWidth || canvas.height !== clientHeight) {
          // Save current content
          const ctx = canvas.getContext('2d');
          const savedData = ctx?.getImageData(0, 0, canvas.width, canvas.height);
          
          canvas.width = clientWidth;
          canvas.height = clientHeight;
          
          // Restore content and fill background
          if (ctx) {
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // If user hasn't drawn and we have the image, redraw it centered/scaled
            if (!isDirtyRef.current && imageRef.current) {
               drawHelloImage(canvas, ctx, imageRef.current);
            } 
            // Otherwise try to preserve existing content centered
            else if (savedData && savedData.width > 0 && savedData.height > 0) {
              const offsetX = (canvas.width - savedData.width);
              const offsetY = (canvas.height - savedData.height);
              ctx.putImageData(savedData, offsetX, offsetY);
            }
          }
          setIsReady(true);
        }
      }
    };

    // Initial size
    updateCanvasSize();

    // Observe resize
    const observer = new ResizeObserver(updateCanvasSize);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hasLoadedInitialImage) return;
    
    const img = new Image();
    img.src = helloImg;
    
    img.onload = () => {
      imageRef.current = img;
      const canvas = canvasRef.current;
      if (canvas && !isDirtyRef.current) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawHelloImage(canvas, ctx, img);
        }
      }
      setHasLoadedInitialImage(true);
    };

    img.onerror = () => {
      console.error("Failed to load Macintosh image");
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.font = "italic bold 60px serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "black";
          ctx.fillText("hello.", canvas.width / 2, canvas.height / 2);
        }
      }
      setHasLoadedInitialImage(true);
    };
  }, [hasLoadedInitialImage]);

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
    isDirtyRef.current = true;
    const { x, y } = getPos(e);
    setIsDrawing(true);
    setStartPos({ x, y });
    
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.fillStyle = tool === 'eraser' ? '#fff' : '#000';
      ctx.strokeStyle = tool === 'eraser' ? '#fff' : '#000';
      ctx.lineWidth = tool === 'eraser' ? 10 : lineWidth;
    }
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    const { x, y } = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    if (tool === 'pencil' || tool === 'brush' || tool === 'eraser') {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const stopDrawing = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const { x, y } = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    
    if (ctx) {
      const w = x - startPos.x;
      const h = y - startPos.y;

      if (tool === 'rect' || tool === 'rect_fill') {
        if (tool === 'rect_fill') ctx.fillRect(startPos.x, startPos.y, w, h);
        else ctx.strokeRect(startPos.x, startPos.y, w, h);
      }
      else if (tool === 'oval' || tool === 'oval_fill') {
        ctx.beginPath();
        ctx.ellipse(startPos.x + w/2, startPos.y + h/2, Math.abs(w/2), Math.abs(h/2), 0, 0, 2 * Math.PI);
        if (tool === 'oval_fill') ctx.fill();
        else ctx.stroke();
      }
      else if (tool === 'line') {
        ctx.beginPath();
        ctx.moveTo(startPos.x, startPos.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      
      ctx.closePath();
    }
  };

  const handleSave = () => {
    setTempFileName(fileName);
    setIsSaveModalOpen(true);
  };

  const confirmSave = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.download = `${tempFileName || 'untitled'}.png`;
      link.href = canvas.toDataURL();
      link.click();
      setFileName(tempFileName || 'untitled');
      setIsSaveModalOpen(false);
    }
  };

  useImperativeHandle(ref, () => ({
    save: handleSave
  }));

  return (
    <div className="flex h-full font-chicago select-none relative retro-desktop">
      {/* Save Modal */}
      {isSaveModalOpen && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
          <div className="bg-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,0.5)] p-4 w-80 flex flex-col gap-4">
            <div className="text-center font-bold text-lg">Save Document</div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold">Save as:</label>
              <input 
                type="text" 
                value={tempFileName}
                onChange={(e) => setTempFileName(e.target.value)}
                className="border-2 border-black p-1 font-chicago outline-none focus:bg-gray-100"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && confirmSave()}
              />
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <button 
                onClick={() => setIsSaveModalOpen(false)}
                className="border-2 border-black px-4 py-1 hover:bg-black hover:text-white active:translate-y-[1px] active:translate-x-[1px] active:shadow-none shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
              >
                Cancel
              </button>
              <button 
                onClick={confirmSave}
                className="border-2 border-black px-4 py-1 bg-black text-white hover:bg-gray-800 active:translate-y-[1px] active:translate-x-[1px] active:shadow-none shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left Toolbar Container */}
      <div className="flex flex-col m-5 mr-0 mb-10 shrink-0 space-y-2">
        {/* Tools Grid */}
        <div className="w-24.5 border-2 border-black bg-white shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-2 gap-[1px] p-[0px] bg-black">
            {TOOLS.map(t => (
              <button
                key={t}
                className={`w-12 h-12 flex items-center justify-center ${tool === t ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'}`}
                onClick={() => setTool(t)}
              >
                <ToolIcon tool={t} />
              </button>
            ))}
          </div>
        </div>
        
        {/* Line Width Selector */}
        <div className="w-24.5 border-2 border-black bg-white shadow-[1px_1px_0_0_rgba(0,0,0,0.5)] flex flex-col items-center py-2 space-y-2">
          {[1, 2, 4, 6, 8].map(w => (
            <button 
              key={w}
              className={`w-8 h-4 flex items-center justify-center ${lineWidth === w ? 'bg-black' : ''}`}
              onClick={() => setLineWidth(w)}
            >
              <div className={`w-full bg-current ${lineWidth === w ? 'text-white' : 'text-black'}`} style={{ height: Math.max(1, w/2) }}></div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex m-4 flex-col min-w-0 overflow-hidden">
        {/* Canvas Area */}
        <div className="flex-1 p-1 pb-0 overflow-hidden relative flex flex-col">
          <div className="flex-1 bg-white shadow-[4px_4px_0_0_rgba(0,0,0,0.5)] border border-black relative flex flex-col">
            {/* Fake Window Title Bar */}
            <div className="h-8 border-b border-black flex items-center justify-between px-2 bg-white relative overflow-hidden shrink-0">
              {/* Close Box */}
              <button 
                className="w-4 h-4 border border-black bg-white active:bg-black z-20 flex items-center justify-center relative"
                onClick={onClose}
              >
              </button>

              <div className="absolute inset-0 flex flex-col justify-center space-y-[3px] px-1 pointer-events-none">
                 <div className="h-[1px] bg-black w-full"></div>
                 <div className="h-[1px] bg-black w-full"></div>
                 <div className="h-[1px] bg-black w-full"></div>
                 <div className="h-[1px] bg-black w-full"></div>
                 <div className="h-[1px] bg-black w-full"></div>
              </div>
              <span className="relative bg-white px-4 text-xl font-bold z-10 mx-auto pb-1">{fileName}</span>
              
              {/* Spacer for balance */}
              <div className="w-4"></div>
            </div>
            
            <div className="flex-1 relative overflow-hidden" ref={containerRef}>
              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="cursor-crosshair block"
              />
            </div>
          </div>
        </div>

        {/* Bottom Pattern Palette */}
        <div className="h-10 border-2 border-black bg-white flex shrink-0 m-4 mt-4 shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]">
          <div className="w-10 border-r-2 border-black flex items-center justify-center p-1">
             <div className={`w-full h-full border border-black ${PATTERNS[selectedPattern]}`}></div>
          </div>
          <div className="flex-1 flex overflow-x-auto scrollbar-hide">
            {PATTERNS.map((p, i) => (
              <button
                key={i}
                className={`w-8 h-full border-r border-black ${p} ${selectedPattern === i ? 'ring-2 ring-inset ring-black' : ''}`}
                onClick={() => setSelectedPattern(i)}
              />
            ))}
            {/* Fill remaining space with more patterns */}
            {Array(20).fill(0).map((_, i) => (
               <button
                key={`extra-${i}`}
                className={`w-8 h-full border-r border-black ${i % 2 === 0 ? 'bg-gray-100' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});