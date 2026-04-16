import React, { useState, useEffect, useCallback } from 'react';
import { MATCH_ITEMS } from '../constants';
import { Sparkles, Trophy, Shuffle } from 'lucide-react';
import { launchConfetti } from '../utils/confetti';

const BOARD_SIZE = 6;
const TARGET_SCORE = 300; // Puntos necesarios para ganar

interface MatchGameProps {
  onWin: () => void;
}

export const MatchGame: React.FC<MatchGameProps> = ({ onWin }) => {
  const [board, setBoard] = useState<string[][]>([]);
  const [selected, setSelected] = useState<{r: number, c: number} | null>(null);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(20);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // --- Core Logic Helpers ---

  const getRandomItem = () => {
    return MATCH_ITEMS[Math.floor(Math.random() * MATCH_ITEMS.length)].id;
  };

  const getItemVisual = (id: string) => MATCH_ITEMS.find(i => i.id === id);

  // Check for matches in a specific board configuration (pure function)
  const findMatchesInBoard = (currentBoard: string[][]) => {
    const matches: {r: number, c: number}[] = [];

    // Horizontal
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE - 2; c++) {
        const item = currentBoard[r][c];
        if (!item) continue;
        if (item === currentBoard[r][c+1] && item === currentBoard[r][c+2]) {
          matches.push({r, c}, {r, c: c+1}, {r, c: c+2});
        }
      }
    }

    // Vertical
    for (let c = 0; c < BOARD_SIZE; c++) {
      for (let r = 0; r < BOARD_SIZE - 2; r++) {
        const item = currentBoard[r][c];
        if (!item) continue;
        if (item === currentBoard[r+1][c] && item === currentBoard[r+2][c]) {
          matches.push({r, c}, {r: r+1, c}, {r: r+2, c});
        }
      }
    }
    
    // Unique matches
    const uniqueMatches = new Set(matches.map(m => `${m.r},${m.c}`));
    return Array.from(uniqueMatches).map(s => {
        const [r, c] = s.split(',').map(Number);
        return {r, c};
    });
  };

  // Check if there is at least one valid move on the board
  const hasPossibleMoves = (currentBoard: string[][]): boolean => {
    // Clone board to simulate swaps
    const tempBoard = currentBoard.map(row => [...row]);

    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        // Try swapping right
        if (c < BOARD_SIZE - 1) {
          // Swap
          [tempBoard[r][c], tempBoard[r][c+1]] = [tempBoard[r][c+1], tempBoard[r][c]];
          const matches = findMatchesInBoard(tempBoard);
          // Swap back
          [tempBoard[r][c], tempBoard[r][c+1]] = [tempBoard[r][c+1], tempBoard[r][c]];
          
          if (matches.length > 0) return true;
        }

        // Try swapping down
        if (r < BOARD_SIZE - 1) {
          // Swap
          [tempBoard[r][c], tempBoard[r+1][c]] = [tempBoard[r+1][c], tempBoard[r][c]];
          const matches = findMatchesInBoard(tempBoard);
          // Swap back
          [tempBoard[r][c], tempBoard[r+1][c]] = [tempBoard[r+1][c], tempBoard[r][c]];

          if (matches.length > 0) return true;
        }
      }
    }
    return false;
  };

  // Initialize Board
  const createBoard = useCallback((preventMatches = true) => {
    let newBoard: string[][] = [];
    let isValid = false;

    while (!isValid) {
      newBoard = [];
      for (let r = 0; r < BOARD_SIZE; r++) {
        const row: string[] = [];
        for (let c = 0; c < BOARD_SIZE; c++) {
          row.push(getRandomItem());
        }
        newBoard.push(row);
      }

      const matches = findMatchesInBoard(newBoard);
      const possible = hasPossibleMoves(newBoard);
      
      // If we want to start clean, ensure no matches initially BUT ensure moves exist
      if (preventMatches && matches.length === 0 && possible) {
        isValid = true;
      } else if (!preventMatches && possible) {
        // Just ensure it's playable
        isValid = true;
      }
    }
    setBoard(newBoard);
  }, []);

  useEffect(() => {
    createBoard();
  }, [createBoard]);

  // Deadlock detection & Auto-Shuffle
  useEffect(() => {
    if (!isProcessing && board.length > 0 && !gameWon && moves > 0) {
      const possible = hasPossibleMoves(board);
      if (!possible) {
        // Deadlock detected!
        setIsShuffling(true);
        setTimeout(() => {
          createBoard(true); // Create a new valid board
          setIsShuffling(false);
        }, 1500);
      }
    }
  }, [board, isProcessing, gameWon, moves, createBoard]);


  // --- Game Interaction ---

  const handleTileClick = async (r: number, c: number) => {
    if (isProcessing || isShuffling || gameWon || moves <= 0) return;

    if (!selected) {
      setSelected({r, c});
      return;
    }

    if (selected.r === r && selected.c === c) {
      setSelected(null);
      return;
    }

    const isAdjacent = Math.abs(selected.r - r) + Math.abs(selected.c - c) === 1;

    if (isAdjacent) {
      // Perform Swap visually
      const newBoard = [...board.map(row => [...row])];
      const temp = newBoard[r][c];
      newBoard[r][c] = newBoard[selected.r][selected.c];
      newBoard[selected.r][selected.c] = temp;
      
      setBoard(newBoard);
      setSelected(null);
      setIsProcessing(true);

      const matches = findMatchesInBoard(newBoard);

      if (matches.length > 0) {
        setMoves(prev => prev - 1);
        await processMatches(newBoard);
      } else {
        // Invalid move, swap back after short delay
        setTimeout(() => {
          const revertBoard = [...newBoard.map(row => [...row])];
          revertBoard[selected.r][selected.c] = newBoard[r][c];
          revertBoard[r][c] = temp;
          setBoard(revertBoard);
          setIsProcessing(false);
        }, 300);
      }
    } else {
      setSelected({r, c});
    }
  };

  const processMatches = async (currentBoard: string[][]) => {
    let activeBoard = [...currentBoard.map(row => [...row])];
    let loop = true;

    while (loop) {
      const matches = findMatchesInBoard(activeBoard);
      if (matches.length === 0) {
        loop = false;
        break;
      }

      // Add score
      setScore(prev => prev + (matches.length * 10));

      // Clear matches
      matches.forEach(({r, c}) => {
        activeBoard[r][c] = '';
      });
      setBoard([...activeBoard.map(row => [...row])]);
      
      // Wait for animation
      await new Promise(resolve => setTimeout(resolve, 300));

      // Drop down
      for (let c = 0; c < BOARD_SIZE; c++) {
        let emptyCount = 0;
        for (let r = BOARD_SIZE - 1; r >= 0; r--) {
          if (activeBoard[r][c] === '') {
            emptyCount++;
          } else if (emptyCount > 0) {
            activeBoard[r + emptyCount][c] = activeBoard[r][c];
            activeBoard[r][c] = '';
          }
        }
        // Refill top
        for (let r = 0; r < emptyCount; r++) {
          activeBoard[r][c] = getRandomItem();
        }
      }
      setBoard([...activeBoard.map(row => [...row])]);
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    setIsProcessing(false);
  };

  useEffect(() => {
    if (score >= TARGET_SCORE && !gameWon) {
      setGameWon(true);
      launchConfetti();
      setTimeout(onWin, 1500);
    }
  }, [score, gameWon, onWin]);

  const progressPercentage = Math.min((score / TARGET_SCORE) * 100, 100);

  return (
    <section id="match-game" className="min-h-screen py-16 px-4 bg-gradient-to-b from-purple-100 to-pink-100 flex flex-col items-center justify-center">
      <div className="bg-white p-6 rounded-3xl shadow-2xl border-4 border-gold-accent max-w-lg w-full relative">
        
        {/* Header Royal Match style */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col items-center bg-gray-100 p-2 rounded-lg border border-gray-300">
             <span className="text-xs font-bold text-gray-500 uppercase">Movimientos</span>
             <span className={`text-2xl font-black font-magic ${moves <= 5 ? 'text-red-500 animate-pulse' : 'text-blue-600'}`}>{moves}</span>
          </div>
          
          <div className="flex flex-col items-center w-full px-4">
             <div className="flex items-center gap-2 mb-1">
               <Trophy className="text-gold-accent fill-yellow-400" size={20} />
               <span className="font-bold text-gray-700">{score} / {TARGET_SCORE}</span>
             </div>
             <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
               <div 
                 className="h-full bg-green-500 transition-all duration-500 ease-out"
                 style={{ width: `${progressPercentage}%` }}
               />
             </div>
          </div>
        </div>

        {/* Overlays */}
        {gameWon && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 rounded-3xl animate-in zoom-in">
            <h3 className="text-4xl font-magic text-gold-accent mb-4">¡Ganaste!</h3>
            <p className="text-xl font-journal text-gray-600 mb-4">Eres una experta Posaposa</p>
            <div className="text-6xl animate-bounce">🏆</div>
          </div>
        )}

        {isShuffling && (
           <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 rounded-3xl backdrop-blur-sm animate-in fade-in">
             <Shuffle className="text-white animate-spin mb-4" size={48} />
             <h3 className="text-2xl font-magic text-white">Barajando...</h3>
             <p className="text-white/80 font-journal">Buscando más magia</p>
           </div>
        )}

        {/* Grid */}
        <div 
          className="grid gap-1 md:gap-2 bg-indigo-900 p-2 md:p-3 rounded-xl mx-auto shadow-inner border-b-8 border-indigo-950"
          style={{ 
            gridTemplateColumns: `repeat(${BOARD_SIZE}, minmax(0, 1fr))`
          }}
        >
          {board.map((row, r) => (
            row.map((itemId, c) => {
              const visual = getItemVisual(itemId);
              const isSelected = selected?.r === r && selected?.c === c;
              
              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => handleTileClick(r, c)}
                  disabled={moves === 0 || gameWon || isProcessing || isShuffling}
                  className={`
                    aspect-square w-full rounded-lg md:rounded-xl flex items-center justify-center text-2xl md:text-3xl lg:text-4xl
                    shadow-[0_4px_0_rgba(0,0,0,0.2)] active:shadow-none active:translate-y-1 transition-all duration-100
                    ${visual?.color || 'bg-gray-200'}
                    ${isSelected ? 'ring-4 ring-white z-10 scale-110 brightness-110' : ''}
                    ${!itemId ? 'invisible' : ''}
                  `}
                >
                  {visual?.icon}
                </button>
              );
            })
          ))}
        </div>

        {/* Footer info */}
        <div className="mt-6 text-center">
           {moves === 0 && !gameWon ? (
             <div className="animate-in slide-in-from-bottom">
                <p className="text-red-500 font-bold mb-2">¡Oh no! Se acabaron los movimientos.</p>
                <button 
                  onClick={() => { setMoves(20); setScore(0); createBoard(true); }}
                  className="bg-gold-accent text-white px-6 py-2 rounded-full font-bold hover:bg-yellow-600 shadow-lg transform hover:scale-105 transition-transform"
                >
                  Intentar de nuevo
                </button>
             </div>
           ) : (
            <div className="flex flex-col gap-2">
              <p className="font-journal text-gray-600 text-lg">
                ¡Ayuda al Gato Negro a conseguir {TARGET_SCORE} puntos!
              </p>
              <div className="flex justify-center gap-4 text-xs md:text-sm text-gray-400">
                <span>❤️ = Amor</span>
                <span>⚡ = Magia</span>
                <span>🩺 = Grey's</span>
              </div>
            </div>
           )}
        </div>
      </div>
    </section>
  );
};