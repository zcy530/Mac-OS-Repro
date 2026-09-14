import React, { useState } from 'react';

interface NotepadProps {
  onSave?: (name: string, content: string) => void;
  onClose?: () => void;
  initialContent?: string;
  initialFilename?: string;
}

export const Notepad: React.FC<NotepadProps> = ({ onSave, onClose, initialContent, initialFilename }) => {
  const [text, setText] = useState(initialContent || "Welcome to RetroMac OS.\n\nType your thoughts here...");
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [filename, setFilename] = useState(initialFilename || "Untitled");

  React.useEffect(() => {
    if (initialContent !== undefined) {
      setText(initialContent);
    }
  }, [initialContent]);

  React.useEffect(() => {
    if (initialFilename) {
      setFilename(initialFilename);
    } else {
      setFilename("Untitled");
    }
  }, [initialFilename]);

  const handleSave = () => {
    if (onSave) {
      onSave(filename, text);
      setShowSaveDialog(false);
      setShowSuccessDialog(true);
    }
  };

  return (
    <div className="flex flex-col w-full h-full bg-[#fff9c4]">
      {showSuccessDialog && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] p-4 w-64 text-center">
            <div className="mb-4">Saved {filename} to Documents!</div>
            <button 
              className="px-4 py-1 border border-black bg-black text-white hover:bg-gray-800"
              onClick={() => setShowSuccessDialog(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {showSaveDialog && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] p-4 w-64">
            <div className="font-bold mb-2">Save As...</div>
            <input 
              type="text" 
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              className="w-full border border-black p-1 mb-4 font-inherit"
              autoFocus
            />
            <div className="flex justify-end space-x-2">
              <button 
                className="px-3 py-1 border border-black hover:bg-gray-100"
                onClick={() => setShowSaveDialog(false)}
              >
                Cancel
              </button>
              <button 
                className="px-3 py-1 border border-black bg-black text-white hover:bg-gray-800"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <textarea
        className="flex-1 p-2 resize-none outline-none text-lg border-none bg-transparent"
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        style={{ fontFamily: 'inherit' }}
      />

      <div className="flex justify-end border-t border-black p-2 bg-gray-100 space-x-2">
        <button 
          className="px-4 py-1 border border-black bg-white active:bg-black active:text-white text-sm shadow-[1px_1px_0_0_rgba(0,0,0,1)]"
          onClick={onClose}
        >
          Close
        </button>
        <button 
          className="px-4 py-1 border border-black bg-black text-white active:bg-white active:text-black text-sm shadow-[1px_1px_0_0_rgba(0,0,0,1)]"
          onClick={() => {
            if (initialFilename) {
              handleSave();
            } else {
              setShowSaveDialog(true);
            }
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
};