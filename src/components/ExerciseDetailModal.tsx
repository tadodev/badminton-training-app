import { CheckCircle, PlayCircle, X } from 'lucide-react';
import { Badge } from './Badge';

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

interface ExerciseDetailModalProps {
  exercise: Exercise | null;
  onClose: () => void;
}

export const ExerciseDetailModal = ({ exercise, onClose }: ExerciseDetailModalProps) => {
  if (!exercise) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">{exercise.name}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Badge category={exercise.category} />
            <span className="text-lg font-bold text-indigo-600">
              {exercise.sets} sets × {exercise.reps} {typeof exercise.reps === 'number' ? 'reps' : ''}
            </span>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-lg mb-2">Description</h3>
            <p className="text-gray-700">{exercise.description}</p>
          </div>

          {exercise.tips && exercise.tips.length > 0 && (
            <div className="mb-6 bg-blue-50 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-3 text-blue-900">💡 Pro Tips</h3>
              <ul className="space-y-2">
                {exercise.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-blue-600 mr-2 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {exercise.targetMuscles && exercise.targetMuscles.length > 0 && (
            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2 text-purple-900">🎯 Target Muscles</h3>
              <div className="flex flex-wrap gap-2">
                {exercise.targetMuscles.map((muscle, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-sm font-medium"
                  >
                    {muscle}
                  </span>
                ))}
              </div>
            </div>
          )}

          {exercise.videoUrl && (
            <div className="mt-6">
              <h3 className="font-bold text-lg mb-3">📹 Video Tutorial</h3>
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                <PlayCircle className="w-16 h-16 text-gray-400" />
                <p className="ml-3 text-gray-500">Video coming soon</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
