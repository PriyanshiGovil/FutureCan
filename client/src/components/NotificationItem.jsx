import React from 'react';
import { Award, Gift, Info } from 'lucide-react';

const NotificationItem = ({ notification }) => {
  const icons = {
    reward: <Award className="text-yellow-500" />,
    offer: <Gift className="text-green-500" />,
    info: <Info className="text-blue-500" />,
  };
  
  // Conditionally apply a background color if the notification is unread
  const background = notification.isRead ? 'hover:bg-gray-100' : 'bg-blue-50 hover:bg-blue-100';

  return (
    <div className={`flex items-start p-3 rounded-lg transition-colors duration-200 ${background}`}>
      <div className="mr-3 mt-1">{icons[notification.type] || icons.info}</div>
      <div className="flex-grow">
        <p className="font-semibold text-gray-800">{notification.title}</p>
        <p className="text-sm text-gray-600">{notification.message}</p>
        {/* We can format the timestamp nicely later if needed */}
        <p className="text-xs text-gray-400 mt-1">{new Date(notification.timestamp?.toDate()).toLocaleString()}</p>
      </div>
      {/* Show a blue dot for unread messages */}
      {!notification.isRead && (
        <div className="w-2.5 h-2.5 bg-blue-500 rounded-full ml-3 mt-1.5"></div>
      )}
    </div>
  );
};

export default NotificationItem;