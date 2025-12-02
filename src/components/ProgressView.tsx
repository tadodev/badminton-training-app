import { Button } from './Button';

interface ProgressViewProps {
  getDayProgress: (day: string) => number;
  resetProgress: () => void;
}

export const ProgressView = ({ getDayProgress, resetProgress }: ProgressViewProps) => {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const weekProgress = days.map((day) => getDayProgress(day));
  const avgProgress = Math.round(weekProgress.reduce((a, b) => a + b, 0) / weekProgress.length);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Your Progress</h2>
        <Button variant="danger" size="sm" onClick={resetProgress}>
          Reset Progress
        </Button>
      </div>

      <div className="bg-linear-to-r from-indigo-500 to-purple-500 rounded-xl p-6 text-white mb-6">
        <h3 className="text-lg font-medium mb-2">Weekly Average</h3>
        <div className="text-5xl font-bold">{avgProgress}%</div>
        <p className="mt-2">Keep pushing! 💪</p>
      </div>

      <div className="space-y-3">
        {days.map((day) => {
          const progress = getDayProgress(day);
          return (
            <div key={day}>
              <div className="flex justify-between mb-1">
                <span className="font-medium capitalize">{day}</span>
                <span className="text-indigo-600 font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-indigo-600 h-3 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
