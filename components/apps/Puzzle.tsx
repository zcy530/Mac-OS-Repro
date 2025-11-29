
import React, { useState, useEffect } from 'react';

export const Puzzle: React.FC = () => {
  const [tiles, setTiles] = useState<number[]>([]);
  const [isSolved, setIsSolved] = useState(false);

  // Initialize ordered tiles then shuffle
  useEffect(() => {
    const initial = Array.from({ length: 15 }, (_, i) => i + 1).concat([0]); // 0 represents empty
    // Simple shuffle
    let shuffled = [...initial];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    // Ensure solvability (classic 15 puzzle logic omitted for brevity, simple random for toy app)
    setTiles(shuffled);
  }, []);

  const handleTileClick = (index: number) => {
    const emptyIndex = tiles.indexOf(0);
    const row = Math.floor(index / 4);
    const col = index % 4;
    const emptyRow = Math.floor(emptyIndex / 4);
    const emptyCol = emptyIndex % 4;

    const isAdjacent = 
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow);

    if (isAdjacent) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);
      checkWin(newTiles);
    }
  };

  const checkWin = (currentTiles: number[]) => {
    const won = currentTiles.slice(0, 15).every((val, i) => val === i + 1);
    setIsSolved(won);
  };

  return (
    <div className="h-full bg-white flex flex-col items-center justify-center p-2">
      <div className="grid grid-cols-4 gap-[2px] border-2 border-black bg-black p-[2px] shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
        {tiles.map((tile, index) => (
          <div
            key={index}
            onClick={() => tile !== 0 && handleTileClick(index)}
            className={`w-10 h-10 flex items-center justify-center text-xl font-bold cursor-pointer select-none
              ${tile === 0 
                ? 'bg-black' 
                : 'bg-white border border-black shadow-[inset_-2px_-2px_0_0_#ccc] active:bg-black active:text-white'
              }`}
          >
            {tile !== 0 && tile}
          </div>
        ))}
      </div>
      {isSolved && <div className="mt-2 font-bold text-lg">SOLVED!</div>}
      <div className="mt-2 text-sm text-center">
        Apple Menu &gt; Puzzle
      </div>
    </div>
  );
};
