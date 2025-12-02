import { Button } from './Button';

interface SetCheckboxProps {
  exercise: {
    id: string | number;
    sets: number;
  };
  dayKey: string;
  completedSets: Record<string, boolean>;
  onToggle: (dayKey: string, exerciseId: string, setIndex: number) => void;
}

export const SetCheckbox = ({ exercise, dayKey, completedSets, onToggle }: SetCheckboxProps) => (
    <div className="flex gap-2 flex-wrap">
        {Array.from({ length: exercise.sets }).map((_, idx) => {
            const isCompleted = completedSets[`${dayKey}-${exercise.id}-${idx}`];
            return (
                <Button
                    key={idx}
                    variant={isCompleted ? 'success' : 'secondary'}
                    size="sm"
                    onClick={() => onToggle(dayKey, String(exercise.id), idx)}
                >
                    Set {idx + 1}
                </Button>
            );
        })}
    </div>
);
