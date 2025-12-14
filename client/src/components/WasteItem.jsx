import React from 'react';
import { Leaf, Recycle, Biohazard } from 'lucide-react';

const pointsMapping = {
  Organic: { points: 10, color: 'green', Icon: Leaf },
  Recyclable: { points: 15, color: 'blue', Icon: Recycle },
  Hazardous: { points: 20, color: 'red', Icon: Biohazard },
};

const WasteItem = ({ item }) => {
  const { primary_category, item_name, timestamp } = item;
  const details = pointsMapping[primary_category] || { points: 5, color: 'gray', Icon: Recycle };
  
  const colorVariants = {
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', button: 'border-green-500 text-green-500' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', button: 'border-blue-500 text-blue-500' },
    red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-600', button: 'border-red-500 text-red-500' },
    gray: { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-600', button: 'border-gray-500 text-gray-500' }
  };
  
  const colors = colorVariants[details.color];

  return (
    <li className={`flex items-center justify-between p-4 ${colors.bg} rounded-lg border ${colors.border}`}>
      <div className="flex items-center">
        <div className={`mr-4 ${colors.text}`}>
          <details.Icon size={24} />
        </div>
        <div>
          <p className="font-bold text-gray-800">{item_name}</p>
          <p className="text-sm text-gray-500">
            {new Date(timestamp?.toDate()).toLocaleString()}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className={`font-semibold px-3 py-1 rounded-full ${colors.bg} ${colors.text}`}>
          +{details.points} pts
        </span>
        <button className={`text-sm font-medium px-3 py-1 border-2 rounded-full ${colors.button} hover:opacity-80`}>
          Report
        </button>
      </div>
    </li>
  );
};

export default WasteItem;