import { useState } from 'react'
import { Dumbbell, TrendingUp, Zap } from 'lucide-react'
import './App.css'
import { 
  Header, 
  ExerciseDetailModal,
  ExerciseList,
  ProgressView,
  EquipmentInfo,
  Navigation,
  DaySelector
} from '@/components'
import { trainingData } from './data/trainingProgram'
import { useProgress } from './hooks/useProgress'

interface Exercise {
  id: string | number;
  name: string;
  category: string;
  sets: number;
  reps: number | string;
  description: string;
  tips?: string[];
  targetMuscles?: string[];
  videoUrl?: string;
}

const App = () => {
  const [activeDay, setActiveDay] = useState<string>('monday');
  const [activeCategory, setActiveCategory] = useState<string>('training');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const { completedSets, toggleSet, resetProgress, getDayProgress } = useProgress();

  const navItems = [
    { key: 'training', label: 'Training', icon: Dumbbell },
    { key: 'progress', label: 'Progress', icon: TrendingUp },
    { key: 'equipment', label: 'Equipment', icon: Zap }
  ];

  const days = [
    { key: 'monday', label: 'Mon' },
    { key: 'tuesday', label: 'Tue' },
    { key: 'wednesday', label: 'Wed' },
    { key: 'thursday', label: 'Thu' },
    { key: 'friday', label: 'Fri' },
    { key: 'saturday', label: 'Sat' },
    { key: 'sunday', label: 'Sun' }
  ];

  const handleToggleSet = (day: string, exerciseId: string | number, setNum: number) => {
    toggleSet(day, String(exerciseId), setNum);
  };

  const dayData = trainingData[activeDay as keyof typeof trainingData];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Header 
          title="Badminton Training Program"
          subtitle="Modular Architecture - Extensible for Videos, Images & More"
        />

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <Navigation 
            items={navItems}
            activeItem={activeCategory}
            onItemChange={setActiveCategory}
          />
        </div>

        {activeCategory === 'equipment' && <EquipmentInfo />}
        
        {activeCategory === 'progress' && (
          <ProgressView getDayProgress={getDayProgress} resetProgress={resetProgress} />
        )}

        {activeCategory === 'training' && (
          <>
            <DaySelector 
              days={days}
              activeDay={activeDay}
              onDayChange={setActiveDay}
              getDayProgress={getDayProgress}
            />
            <ExerciseList
              dayData={dayData}
              dayKey={activeDay}
              completedSets={completedSets}
              onToggle={handleToggleSet}
              onShowDetails={setSelectedExercise}
            />
          </>
        )}

        <ExerciseDetailModal 
          exercise={selectedExercise}
          onClose={() => setSelectedExercise(null)}
        />
      </div>
    </div>
  );
};

export default App;
