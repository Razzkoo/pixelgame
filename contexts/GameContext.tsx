'use client';

/**
 * GameContext.tsx
 * Global state management for the Pixel Game: Memori & Ingatan
 * Stores selected character, collected memories, and final score.
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// =============================================
// TYPES
// =============================================

export type CharacterId = 'fico' | 'oyen' | 'kai' | 'fox' | 'cat' | 'bunny';

export interface Character {
  id: CharacterId;
  name: string;
  description: string;
  color: string;        // pixel body color (CSS)
  accentColor: string;  // pixel accent color
  speed: number;        // base movement speed multiplier
  jumpPower: number;    // base jump power multiplier   
}

export interface MemoryFragment {
  id: number;
  text: string;         // short memory snippet shown on collect
  color: string;        // fragment visual color
  points: number;       // points awarded
}

export interface GameResult {
  score: number;
  fragmentsCollected: number;
  totalFragments: number;
  collectedMemories: MemoryFragment[];
  timeElapsed: number;  // seconds
  character: Character | null;
}

export interface GameContextType {
  selectedCharacter: Character | null;
  setSelectedCharacter: (char: Character) => void;
  gameResult: GameResult | null;
  setGameResult: (result: GameResult) => void;
  resetGame: () => void;
}

// =============================================
// CHARACTER DEFINITIONS (ASSETS TERBARU)
// =============================================

export const CHARACTERS: Character[] = [
  {
    id: 'fico',
    name: 'Fico Capybara',
    description: 'Tenang & lincah. Menjelajahi Sunny Land demi menyatukan kenangan.',
    color: '#A97142',
    accentColor: '#FFD700',
    speed: 1.15,
    jumpPower: 1.1,
  },
  {
    id: 'oyen',
    name: 'Oyen Cat',
    description: 'Gesit & penuh rasa ingin tahu. Menemukan ingatan di balik rintangan.',
    color: '#F48C24',
    accentColor: '#FFF3B0',
    speed: 1.25,
    jumpPower: 1.15,
  },
  {
    id: 'kai',
    name: 'Kai Dino',
    description: 'Kuat & berani. Menghadapi monster penjaga ingatan dengan mantap.',
    color: '#3BB273',
    accentColor: '#FF595E',
    speed: 1.0,
    jumpPower: 1.25,
  },
];

// =============================================
// MEMORY FRAGMENTS POOL
// =============================================

export const MEMORY_FRAGMENTS: MemoryFragment[] = [
  { id: 1,  text: 'Suara tawa di sore hari…',          color: '#FFD700', points: 10 },
  { id: 2,  text: 'Aroma hujan pertama musim semi…',    color: '#87CEEB', points: 10 },
  { id: 3,  text: 'Genggaman tangan yang hangat…',      color: '#FF69B4', points: 15 },
  { id: 4,  text: 'Lagu yang dinyanyikan ibu…',         color: '#DDA0DD', points: 15 },
  { id: 5,  text: 'Cahaya matahari di bawah pohon…',    color: '#FFA500', points: 20 },
  { id: 6,  text: 'Rasa kue buatan nenek…',             color: '#F4A460', points: 20 },
  { id: 7,  text: 'Malam bintang bersama sahabat…',     color: '#9370DB', points: 25 },
  { id: 8,  text: 'Janji yang tak terlupakan…',         color: '#FF4500', points: 30 },
];

// =============================================
// CONTEXT
// =============================================

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [selectedCharacter, setSelectedCharacterState] = useState<Character | null>(null);
  const [gameResult, setGameResultState] = useState<GameResult | null>(null);

  const setSelectedCharacter = useCallback((char: Character) => {
    setSelectedCharacterState(char);
  }, []);

  const setGameResult = useCallback((result: GameResult) => {
    setGameResultState(result);
  }, []);

  const resetGame = useCallback(() => {
    setGameResultState(null);
  }, []);

  return (
    <GameContext.Provider
      value={{
        selectedCharacter,
        setSelectedCharacter,
        gameResult,
        setGameResult,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextType {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside <GameProvider>');
  return ctx;
}