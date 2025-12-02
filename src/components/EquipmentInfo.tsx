import { CheckCircle } from 'lucide-react';
import { equipmentData } from '../data/equipmentData';

export const EquipmentInfo = () => (
  <div className="bg-white rounded-2xl shadow-xl p-6">
    <h2 className="text-2xl font-bold text-gray-800 mb-4">Equipment Setup & Notes</h2>

    <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 mb-6">
      <h3 className="font-bold text-lg text-indigo-800 mb-2">Your Racket Setup</h3>
      <p className="text-indigo-900 font-medium text-lg mb-2">{equipmentData.racket}</p>
      <p className="text-gray-700">{equipmentData.racketInfo}</p>
    </div>

    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
      <h3 className="font-bold text-lg text-blue-800 mb-2">Resistance Bands</h3>
      <p className="text-gray-700">{equipmentData.resistanceBands}</p>
    </div>

    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
      <h3 className="font-bold text-lg text-green-800 mb-3">Training Tips</h3>
      <ul className="space-y-2">
        {equipmentData.tips.map((tip, idx) => (
          <li key={idx} className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2 shrink-0 mt-0.5" />
            <span className="text-gray-700">{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
