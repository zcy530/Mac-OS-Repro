import React, { useState } from 'react';

export const Notepad: React.FC = () => {
  const [text, setText] = useState("Welcome to RetroMac OS.\n\nType your thoughts here...");

  return (
    <textarea
      className="w-full h-full p-2 resize-none outline-none text-lg border-none bg-transparent"
      value={text}
      onChange={(e) => setText(e.target.value)}
      spellCheck={false}
      style={{ fontFamily: 'inherit' }}
    />
  );
};