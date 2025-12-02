import { Info } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';
import { SetCheckbox } from './SetCheckbox';

interface Exercise {
  id: string | number;
  name: string;
  category: string;
  sets: number;
  reps: number | string;
  description: string;
  tips?: string[];
}

interface ExerciseCardProps {
  exercise: Exercise;
  dayKey: string;
  completedSets: Record<string, boolean>;
  onToggle: (dayKey: string, exerciseId: string, setIndex: number) => void;
  onShowDetails: (exercise: Exercise) => void;
}

export const ExerciseCard = ({
  exercise,
  dayKey,
  completedSets,
  onToggle,
  onShowDetails,
}: ExerciseCardProps) => (
  <Card hover>
    <div className="flex justify-between items-start mb-2">
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{exercise.name}</h3>
      </div>
      <Badge category={exercise.category} />
    </div>

    <p className="text-indigo-600 font-bold mb-2">
      {exercise.sets} sets × {exercise.reps} {typeof exercise.reps === 'number' ? 'reps' : ''}
    </p>

    <p className="text-gray-700 mb-3">{exercise.description}</p>

    {exercise.tips && exercise.tips.length > 0 && (
      <div className="bg-blue-50 rounded-lg p-2 mb-3">
        <p className="text-sm text-blue-800 font-medium">💡 {exercise.tips[0]}</p>
      </div>
    )}

    <SetCheckbox
      exercise={exercise}
      dayKey={dayKey}
      completedSets={completedSets}
      onToggle={onToggle}
    />

    <button
      onClick={() => onShowDetails(exercise)}
      className="text-sm text-gray-600 hover:text-indigo-600 flex items-center mt-2"
    >
      <Info className="w-4 h-4 mr-1" />
      View full details
    </button>
  </Card>
);
