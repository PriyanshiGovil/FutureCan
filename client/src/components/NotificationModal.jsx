import React from 'react';
import { Award, Gift, Info } from 'lucide-react';
import { writeBatch, doc } from 'firebase/firestore'; // Import writeBatch and doc
import { db } from '../firebase/config'; // Import db
import ConfirmationModal from './common/ConfirmationModal'; // Import the confirmation modal
import { useState } from 'react';

// A small component for rendering a single notification item
const NotificationItem = ({ notification }) => {
  const icons = {
    reward: <Award className="text-yellow-500" />,
    offer: <Gift className="text-green-500" />,
    info: <Info className="text-blue-500" />,
  };

  return (
    <div className="flex items-start p-3 hover:bg-gray-100 rounded-lg">
      <div className="mr-3 mt-1">{icons[notification.type] || icons.info}</div>
      <div>
        <p className="font-semibold text-gray-800">{notification.title}</p>
        <p className="text-sm text-gray-600">{notification.message}</p>
        <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
      </div>
    </div>
  );
};


const NotificationModal = ({ user, notifications, onClose }) => {
  // --- NEW: State to control our confirmation modal ---
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleClearAll = async () => {
    if (!user || notifications.length === 0) return;

    const batch = writeBatch(db);
    notifications.forEach(notif => {
      const notifRef = doc(db, 'users', user.uid, 'notifications', notif.id);
      batch.delete(notifRef);
    });

    try {
      await batch.commit();
      onClose(); // Close the main notification modal
    } catch (error) {
      console.error("Error clearing notifications:", error);
    }
  };

  return (
    <>
      <div 
        className="fixed inset-0  bg-opacity-25 z-20 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div className="absolute top-20 right-8 w-80 bg-white rounded-lg shadow-2xl z-30 border border-gray-200 flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-bold text-lg text-gray-800">Notifications</h3>
        </div>
        <div className="flex-grow max-h-96 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map(notif => <NotificationItem key={notif.id} notification={notif} />)
          ) : (
            <p className="p-4 text-center text-gray-500">No new notifications.</p>
          )}
        </div>
        
        {notifications.length > 0 && (
          <div className="p-2 bg-gray-50 text-center border-t">
            {/* This button now opens the confirmation modal */}
            <button onClick={() => setIsConfirmOpen(true)} className="text-sm font-semibold text-red-600 hover:underline">
              Clear All
            </button>
          </div>
        )}
      </div>

      <ConfirmationModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleClearAll}
        title="Clear All Notifications"
        message="Are you sure you want to delete all notifications? This action cannot be undone."
        confirmText="Delete"
        confirmColor="red"
      />
    </>
  );
};

export default NotificationModal;