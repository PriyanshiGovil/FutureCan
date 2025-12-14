import React from 'react';
import { Recycle, Leaf, Biohazard } from 'lucide-react';

const categoryDetails = {
  Recyclable: { icon: Recycle, color: 'text-blue-500', bgColor: 'bg-blue-100' },
  Organic: { icon: Leaf, color: 'text-green-500', bgColor: 'bg-green-100' },
  Hazardous: { icon: Biohazard, color: 'text-red-500', bgColor: 'bg-red-100' },
  Default: { icon: Recycle, color: 'text-gray-500', bgColor: 'bg-gray-100' },
};

const StatItem = ({ name, value }) => {
  const details = categoryDetails[name] || categoryDetails.Default;
  const Icon = details.icon;

  return (
    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${details.bgColor} ${details.color}`}>
        <Icon size={20} />
      </div>
      <div className="ml-4">
        <p className="font-semibold text-gray-700">{name}</p>
        <p className="text-sm text-gray-500">{value} items</p>
      </div>
    </div>
  );
};


const WasteStatistics = ({ chartData }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg h-full">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Waste Statistics</h3>
      <div className="space-y-4">
        {chartData.length > 0 ? (
          chartData.map(item => <StatItem key={item.name} name={item.name} value={item.value} />)
        ) : (
          <p className="text-center text-gray-500 py-4">No statistics yet.</p>
        )}
      </div>
    </div>
  );
};

export default WasteStatistics;