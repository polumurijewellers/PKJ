"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Diamond, Hexagon, Circle, Triangle, Square } from "lucide-react";

// Gem Definition
type GemType = "diamond" | "ruby" | "emerald" | "sapphire" | "amethyst";

const GEM_TYPES: GemType[] = ["diamond", "ruby", "emerald", "sapphire", "amethyst"];
const GRID_SIZE = 8;

interface Gem {
  id: string;
  type: GemType;
}

const getGemIcon = (type: GemType) => {
  switch (type) {
    case "diamond": return <Diamond className="text-foreground fill-foreground/20" size={28} />;
    case "ruby": return <Square className="text-red-500 fill-red-500/20" size={28} />;
    case "emerald": return <Hexagon className="text-green-400 fill-green-400/20" size={28} />;
    case "sapphire": return <Circle className="text-blue-400 fill-blue-400/20" size={28} />;
    case "amethyst": return <Triangle className="text-purple-400 fill-purple-400/20" size={28} />;
    default: return <Diamond size={28} />;
  }
};

const JewelleryMatch = () => {
  const [grid, setGrid] = useState<Gem[][]>([]);
  const [score, setScore] = useState(0);
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize Grid strictly on client component mount to prevent hydration mismatch
  useEffect(() => {
    initializeGrid();
  }, []);

  const getRandomGem = (): Gem => ({
    id: Math.random().toString(36).substring(2, 9),
    type: GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)],
  });

  const initializeGrid = () => {
    const newGrid = Array(GRID_SIZE).fill(null).map(() => 
      Array(GRID_SIZE).fill(null).map(() => getRandomGem())
    );
    // Simple initialization (no immediate match checking for brevity)
    setGrid(newGrid);
    setScore(0);
  };

  const handleCellClick = (r: number, c: number) => {
    if (isProcessing) return;

    if (!selectedCell) {
      setSelectedCell({ r, c });
      return;
    }

    const { r: sr, c: sc } = selectedCell;

    // Check if adjacent (horizontal or vertical, distance == 1)
    const isAdjacent = (Math.abs(sr - r) === 1 && sc === c) || (Math.abs(sc - c) === 1 && sr === r);

    if (isAdjacent) {
      swapAndCheck(sr, sc, r, c);
    }

    setSelectedCell(null);
  };

  const swapAndCheck = async (r1: number, c1: number, r2: number, c2: number) => {
    setIsProcessing(true);
    const newGrid = [...grid.map(row => [...row])];
    
    // Swap
    const temp = newGrid[r1][c1];
    newGrid[r1][c1] = newGrid[r2][c2];
    newGrid[r2][c2] = temp;
    setGrid(newGrid);

    // Wait for swap animation (approx 300ms)
    await new Promise(resolve => setTimeout(resolve, 300));

    // Check matches (simple horizontal/vertical check)
    let hasMatch = false;
    let matchedPositions = new Set<string>();

    // Check Horizontal
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE - 2; c++) {
        if (newGrid[r][c].type === newGrid[r][c+1].type && newGrid[r][c].type === newGrid[r][c+2].type) {
          hasMatch = true;
          matchedPositions.add(`${r},${c}`);
          matchedPositions.add(`${r},${c+1}`);
          matchedPositions.add(`${r},${c+2}`);
        }
      }
    }

    // Check Vertical
    for (let c = 0; c < GRID_SIZE; c++) {
      for (let r = 0; r < GRID_SIZE - 2; r++) {
        if (newGrid[r][c].type === newGrid[r+1][c].type && newGrid[r][c].type === newGrid[r+2][c].type) {
          hasMatch = true;
          matchedPositions.add(`${r},${c}`);
          matchedPositions.add(`${r+1},${c}`);
          matchedPositions.add(`${r+2},${c}`);
        }
      }
    }

    if (hasMatch) {
      // Process Match
      setScore(prev => prev + (matchedPositions.size * 10));
      
      // Remove matches using unique empty IDs to prevent React DOM key conflicts
      matchedPositions.forEach(pos => {
        const [mr, mc] = pos.split(',').map(Number);
        newGrid[mr][mc] = { id: `empty-${mr}-${mc}-${Math.random()}`, type: 'diamond' };
      });
      setGrid([...newGrid]);

      await new Promise(resolve => setTimeout(resolve, 200));

      for (let c = 0; c < GRID_SIZE; c++) {
        let emptySpaces = 0;
        for (let r = GRID_SIZE - 1; r >= 0; r--) {
          if (newGrid[r][c].id.startsWith('empty')) {
            emptySpaces++;
          } else if (emptySpaces > 0) {
            newGrid[r + emptySpaces][c] = newGrid[r][c];
            newGrid[r][c] = { id: `empty-${r}-${c}`, type: 'diamond' };
          }
        }
        // Fill top empty spaces with new random gems
        for (let r = 0; r < emptySpaces; r++) {
          newGrid[r][c] = getRandomGem();
        }
      }
      setGrid([...newGrid]);
    } else {
      // Revert Swap if no match
      const revertGrid = [...newGrid.map(row => [...row])];
      const temp2 = revertGrid[r1][c1];
      revertGrid[r1][c1] = revertGrid[r2][c2];
      revertGrid[r2][c2] = temp2;
      setGrid(revertGrid);
    }
    
    setIsProcessing(false);
  };

  if (grid.length === 0) return null; // Wait for client mount

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-8 max-w-lg mx-auto w-full">
      {/* Scoreboard */}
      <div className="w-full bg-foreground/5 border border-gold/20 backdrop-blur-xl rounded-2xl p-6 flex justify-between items-center shadow-2xl">
        <div>
          <h2 className="text-gold uppercase tracking-widest text-[10px] font-bold">Jewellery Match</h2>
          <p className="text-3xl font-serif text-foreground">{score.toLocaleString()}</p>
        </div>
        <button 
          onClick={initializeGrid}
          className="px-6 py-2 bg-gold/10 hover:bg-gold/20 border border-gold/40 text-gold rounded-full transition-colors text-xs uppercase tracking-widest font-bold"
        >
          Reset Board
        </button>
      </div>

      {/* Game Grid */}
      <div className="bg-background/60 p-4 border border-foreground/5 shadow-2xl rounded-xl backdrop-blur-2xl">
        <div 
          className="grid gap-1 sm:gap-2"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {grid.map((row, r) => 
            row.map((gem, c) => (
              <motion.div
                key={gem.id}
                layout
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: gem.id.startsWith('empty') ? 0 : 1, scale: gem.id.startsWith('empty') ? 0 : 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onClick={() => handleCellClick(r, c)}
                className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg cursor-pointer transition-colors shadow-inner ${
                  selectedCell?.r === r && selectedCell?.c === c 
                    ? "bg-gold/30 border border-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.8)] scale-110 z-10" 
                    : "bg-foreground/5 hover:bg-foreground/10 border border-foreground/10"
                }`}
              >
                <div className={selectedCell?.r === r && selectedCell?.c === c ? "animate-pulse" : "drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"}>
                  {getGemIcon(gem.type)}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default JewelleryMatch;
