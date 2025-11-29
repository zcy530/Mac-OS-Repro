
import React, { useState, useEffect } from 'react';

export const AlarmClock: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleExpand = () => setIsExpanded(!isExpanded);

  return (
    <div className="flex flex-col bg-white h-full select-none">
      <div className="flex items-center justify-between p-2 bg-white border-b-2 border-black">
        <div className="text-2xl font-bold tracking-widest">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
        <button onClick={toggleExpand} className="focus:outline-none">
           {isExpanded ? (
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <path d="M18 15l-6-6-6 6" />
               </svg>
           ) : (
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <path d="M6 9l6 6 6-6" />
               </svg>
           )}
        </button>
      </div>
      
      {isExpanded && (
        <div className="p-2 space-y-2 bg-white">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-black rounded-full flex items-center justify-center">
                 <div className="w-2 h-2 bg-black rounded-full"></div>
            </div>
            <span className="font-bold">Alarm On</span>
          </div>
          <div className="border-2 border-black p-1 text-right font-mono">
              07:00:00 AM
          </div>
        </div>
      )}
    </div>
  );
};
