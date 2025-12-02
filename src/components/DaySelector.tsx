import { Button } from './Button';

interface Day {
  key: string;
  label: string;
}

interface DaySelectorProps {
  days: Day[];
  activeDay: string;
  onDayChange: (day: string) => void;
  getDayProgress: (day: string) => number;
}

export const DaySelector = ({ days, activeDay, onDayChange, getDayProgress }: DaySelectorProps) => (
    <div className="bg-white rounded-2xl shadow-xl p-4 mb-6">
        <div className="flex gap-2 flex-wrap justify-center">
            {days.map(day => {
                const progress = getDayProgress(day.key);
                return (
                    <div key={day.key} className="relative">
                        <Button
                            variant={activeDay === day.key ? 'primary' : 'secondary'}
                            size="lg"
                            onClick={() => onDayChange(day.key)}
                            className={activeDay === day.key ? 'shadow-lg' : ''}
                        >
                            {day.label}
                        </Button>
                        {progress > 0 && (
                            <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                {progress}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    </div>
);
