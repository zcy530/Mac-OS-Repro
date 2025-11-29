
import React, { useState } from 'react';

export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNum = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOp = (op: string) => {
    const currentValue = parseFloat(display);
    if (prevValue !== null && operator) {
      const result = calculate(prevValue, currentValue, operator);
      setDisplay(String(result));
      setPrevValue(result);
    } else {
      setPrevValue(currentValue);
    }
    setOperator(op);
    setWaitingForNewValue(true);
  };

  const calculate = (a: number, b: number, op: string) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return a / b;
      default: return b;
    }
  };

  const handleEqual = () => {
    if (prevValue !== null && operator) {
      const currentValue = parseFloat(display);
      const result = calculate(prevValue, currentValue, operator);
      setDisplay(String(result));
      setPrevValue(null);
      setOperator(null);
      setWaitingForNewValue(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  // E implies Exponential notation in some contexts, or Entry Clear. 
  // For visual fidelity to the screenshot, we keep it as a button that clears current entry or similar.
  // Here we'll map it to Clear Entry for now.
  const handleCE = () => {
      setDisplay('0');
  };

  // Button Style: White bg, black text, black border, deep solid shadow
  const btnClass = "bg-white border-2 border-black text-black font-bold text-2xl flex items-center justify-center shadow-[3px_3px_0_0_#000] active:bg-black active:text-white active:shadow-none active:translate-x-[2px] active:translate-y-[2px] leading-none pb-1";

  // Calculator internal background pattern (dense dither)
  const ditherBg = {
    backgroundImage: `conic-gradient(
        #000 0deg 90deg,
        #fff 90deg 180deg,
        #000 180deg 270deg,
        #fff 270deg 360deg
    )`,
    backgroundSize: '2px 2px'
  };

  return (
    <div className="h-full flex flex-col p-[2px]" style={ditherBg}>
      {/* Display Screen */}
      <div className="bg-white border-2 border-black p-2 mb-3 mt-1 mx-1 text-right text-3xl h-14 flex items-center justify-end overflow-hidden shadow-[inset_2px_2px_0_0_rgba(0,0,0,0)]">
        {display}
      </div>

      {/* Keypad Grid */}
      <div className="grid grid-cols-4 gap-3 px-1 pb-1 flex-1">
        {/* Row 1 */}
        <button className={btnClass} onClick={handleClear}>C</button>
        <button className={btnClass} onClick={handleCE}>E</button>
        <button className={btnClass} onClick={handleEqual}>=</button>
        <button className={btnClass} onClick={() => handleOp('*')}>*</button>

        {/* Row 2 */}
        <button className={btnClass} onClick={() => handleNum('7')}>7</button>
        <button className={btnClass} onClick={() => handleNum('8')}>8</button>
        <button className={btnClass} onClick={() => handleNum('9')}>9</button>
        <button className={btnClass} onClick={() => handleOp('/')}>/</button>

        {/* Row 3 */}
        <button className={btnClass} onClick={() => handleNum('4')}>4</button>
        <button className={btnClass} onClick={() => handleNum('5')}>5</button>
        <button className={btnClass} onClick={() => handleNum('6')}>6</button>
        <button className={btnClass} onClick={() => handleOp('-')}>-</button>

        {/* Row 4 & 5 Mixed layout for + and 0 */}
        <button className={btnClass} onClick={() => handleNum('1')}>1</button>
        <button className={btnClass} onClick={() => handleNum('2')}>2</button>
        <button className={btnClass} onClick={() => handleNum('3')}>3</button>
        
        {/* The + button spans 2 rows */}
        <button className={`${btnClass} row-span-2 h-full`} onClick={() => handleOp('+')}>+</button>

        {/* The 0 button spans 2 cols */}
        <button className={`${btnClass} col-span-2`} onClick={() => handleNum('0')}>0</button>
        <button className={btnClass} onClick={() => handleNum('.')}>.</button>
      </div>
    </div>
  );
};
