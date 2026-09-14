
import React, { useState, useEffect } from 'react';

export const AlarmClock: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Alarm State
  const [alarmHour, setAlarmHour] = useState<string>('07');
  const [alarmMinute, setAlarmMinute] = useState<string>('00');
  const [alarmPeriod, setAlarmPeriod] = useState<'AM' | 'PM'>('AM');
  const [isAlarmEnabled, setIsAlarmEnabled] = useState(false);
  const [isRinging, setIsRinging] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      // Check Alarm
      if (isAlarmEnabled && !isRinging) {
        const currentHour12 = now.getHours() % 12 || 12;
        const currentPeriod = now.getHours() >= 12 ? 'PM' : 'AM';
        const currentMinute = now.getMinutes();
        const currentSecond = now.getSeconds();

        if (
          parseInt(alarmHour) === currentHour12 &&
          parseInt(alarmMinute) === currentMinute &&
          alarmPeriod === currentPeriod &&
          currentSecond === 0
        ) {
          setIsRinging(true);
          // Play sound if possible, or just visual
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isAlarmEnabled, isRinging, alarmHour, alarmMinute, alarmPeriod]);

  const handleHourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) return;
    if (val > 12) val = 12;
    if (val < 1) val = 1;
    setAlarmHour(val.toString().padStart(2, '0'));
  };

  const handleMinuteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) return;
    if (val > 59) val = 59;
    if (val < 0) val = 0;
    setAlarmMinute(val.toString().padStart(2, '0'));
  };

  const toggleAlarm = () => {
    setIsAlarmEnabled(!isAlarmEnabled);
    setIsRinging(false); // Reset ringing if turning off
  };

  const stopAlarm = () => {
    setIsRinging(false);
    setIsAlarmEnabled(false);
  };

  return (
    <div className={`flex flex-col h-full select-none p-4 gap-4 transition-colors duration-500 ${isRinging ? 'bg-black text-white' : 'bg-white text-black'}`}>
      
      {/* Current Time Display */}
      <div className="flex flex-col items-center justify-center border-b-2 border-current pb-4">
        <div className="text-sm font-bold uppercase tracking-widest mb-1">Current Time</div>
        <div className="text-5xl font-bold font-mono tracking-wider">
          {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
        </div>
        <div className="text-xl font-bold mt-1">
            {currentTime.toLocaleDateString()}
        </div>
      </div>

      {/* Alarm Controls */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        
        {isRinging ? (
            <div className="flex flex-col items-center animate-pulse">
                <div className="text-4xl font-bold mb-4">WAKE UP!</div>
                <button 
                    onClick={stopAlarm}
                    className="px-6 py-2 bg-white text-black border-2 border-white font-bold text-xl hover:bg-gray-200"
                >
                    STOP ALARM
                </button>
            </div>
        ) : (
            <>
                <div className="flex items-center gap-2">
                    <div className="flex flex-col items-center">
                        <label className="text-xs font-bold mb-1">HR</label>
                        <input 
                            type="number" 
                            min="1" 
                            max="12" 
                            value={alarmHour}
                            onChange={handleHourChange}
                            className={`w-16 h-12 text-3xl text-center border-2 border-black font-mono focus:outline-none focus:bg-gray-100 ${isAlarmEnabled ? 'opacity-50 pointer-events-none' : ''}`}
                        />
                    </div>
                    <span className="text-3xl font-bold mt-4">:</span>
                    <div className="flex flex-col items-center">
                        <label className="text-xs font-bold mb-1">MIN</label>
                        <input 
                            type="number" 
                            min="0" 
                            max="59" 
                            value={alarmMinute}
                            onChange={handleMinuteChange}
                            className={`w-16 h-12 text-3xl text-center border-2 border-black font-mono focus:outline-none focus:bg-gray-100 ${isAlarmEnabled ? 'opacity-50 pointer-events-none' : ''}`}
                        />
                    </div>
                    <div className="flex flex-col gap-1 mt-4">
                        <button 
                            onClick={() => !isAlarmEnabled && setAlarmPeriod('AM')}
                            className={`px-2 py-1 text-xs font-bold border border-black ${alarmPeriod === 'AM' ? 'bg-black text-white' : 'bg-white'} ${isAlarmEnabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            AM
                        </button>
                        <button 
                            onClick={() => !isAlarmEnabled && setAlarmPeriod('PM')}
                            className={`px-2 py-1 text-xs font-bold border border-black ${alarmPeriod === 'PM' ? 'bg-black text-white' : 'bg-white'} ${isAlarmEnabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            PM
                        </button>
                    </div>
                </div>

                {/* Toggle Switch */}
                <div 
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={toggleAlarm}
                >
                    <div className={`w-12 h-6 border-2 border-black rounded-full relative transition-colors ${isAlarmEnabled ? 'bg-black' : 'bg-white'}`}>
                        <div className={`absolute top-0.5 w-4 h-4 bg-current border border-black rounded-full transition-all ${isAlarmEnabled ? 'left-[26px] bg-white' : 'left-1 bg-black'}`}></div>
                    </div>
                    <span className="font-bold text-xl">{isAlarmEnabled ? 'ON' : 'OFF'}</span>
                </div>

                <div className="text-sm font-mono h-6">
                    {isAlarmEnabled ? `Alarm set for ${alarmHour}:${alarmMinute} ${alarmPeriod}` : 'Alarm is disabled'}
                </div>
            </>
        )}

      </div>
    </div>
  );
};
