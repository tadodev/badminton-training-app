import { useState, useEffect } from 'react';
import { trainingData } from '../data/trainingProgram';

export const useProgress = () => {
  const [completedSets, setCompletedSets] = useState(() => {
    try {
      const saved = localStorage.getItem('badminton-progress');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('badminton-progress', JSON.stringify(completedSets));
  }, [completedSets]);

  const toggleSet = (day: string, exerciseId: string | number, setNum: number): void => {
    const key = `${day}-${exerciseId}-${setNum}`;
    setCompletedSets((prev: Record<string, boolean>) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const resetProgress = () => {
    setCompletedSets({});
    localStorage.removeItem('badminton-progress');
  };

  const getDayProgress = (day: string): number => {
    const dayData = trainingData[day as keyof typeof trainingData];
    if (!dayData) return 0;
    const totalSets = dayData.exercises.reduce((acc, ex) => acc + ex.sets, 0);
    const completed = Object.keys(completedSets).filter(
      key => key.startsWith(`${day}-`) && completedSets[key]
    ).length;
    return totalSets > 0 ? Math.round((completed / totalSets) * 100) : 0;
  };

  return { completedSets, toggleSet, resetProgress, getDayProgress };
};