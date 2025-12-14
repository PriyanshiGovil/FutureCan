import React from 'react';
import { Ticket } from 'lucide-react';

const RedeemedItem = ({ item }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex items-center justify-between">
      <div className="flex items-center">
        <Ticket className="text-indigo-500 mr-4" />
        <div>
          <p className="font-bold text-gray-800">{item.name}</p>
          <p className="text-sm text-gray-500">
            Redeemed on: {new Date(item.redeemedAt?.toDate()).toLocaleDateString()}
          </p>
        </div>
      </div>
      <span className="font-semibold text-sm text-indigo-600">-{item.cost} coins</span>
    </div>
  );
};

export default RedeemedItem;