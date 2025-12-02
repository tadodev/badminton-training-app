import { Activity } from 'lucide-react';
import { ExerciseCard } from './ExerciseCard';

interface Exercise {
  id: string | number;
  name: string;
  category: string;
  sets: number;
  reps: number | string;
  description: string;
  tips?: string[];
}

interface DayData {
  focus: string;
  intensity: string;
  duration: string;
  exercises: Exercise[];
}

interface ExerciseListProps {
  dayData: DayData | null;
  dayKey: string;
  completedSets: Record<string, boolean>;
  onToggle: (dayKey: string, exerciseId: string, setIndex: number) => void;
  onShowDetails: (exercise: Exercise) => void;
}

export const ExerciseList = ({
  dayData,
  dayKey,
  completedSets,
  onToggle,
  onShowDetails,
}: ExerciseListProps) => {
  if (!dayData) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {dayKey.charAt(0).toUpperCase() + dayKey.slice(1)}
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Activity className="w-5 h-5 text-indigo-600 mr-2" />
            <p className="text-lg font-medium text-indigo-600">{dayData.focus}</p>
          </div>
          <div className="text-sm text-gray-600">
            <span className="font-medium">{dayData.intensity}</span> • {dayData.duration}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {dayData.exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            dayKey={dayKey}
            completedSets={completedSets}
            onToggle={onToggle}
            onShowDetails={onShowDetails}
          />
        ))}
      </div>
    </div>
  );
};
