import { Target } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export const Header = ({ title, subtitle }: HeaderProps) => (
  <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">{title}</h1>
        <p className="text-gray-600">{subtitle}</p>
      </div>
      <Target className="w-16 h-16 text-indigo-600" />
    </div>
  </div>
);
