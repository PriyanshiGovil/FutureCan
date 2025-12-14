import React, { useState, useEffect } from 'react';
import { LucideBellDot, HandCoins } from 'lucide-react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import { useCollection } from 'react-firebase-hooks/firestore';
import { doc, collection, query, orderBy, writeBatch, updateDoc } from 'firebase/firestore'; // Import writeBatch & updateDoc
import { auth, db } from '../../firebase/config';
import NotificationModal from '../NotificationModal';

const Navbar = () => {
  const [user] = useAuthState(auth);
  
  const userDocRef = user ? doc(db, 'users', user.uid) : null;
  const [userData, loadingUser] = useDocumentData(userDocRef);

  const notificationsQuery = user ? query(collection(db, 'users', user.uid, 'notifications'), orderBy('timestamp', 'desc')) : null;
  const [notificationsSnapshot] = useCollection(notificationsQuery);
  
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (notificationsSnapshot) {
      const notifs = notificationsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotifications(notifs);
      const unread = notifs.filter(n => !n.isRead).length;
      setUnreadCount(unread);
    }
  }, [notificationsSnapshot]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- NEW: Logic to mark all unread notifications as read ---
  const handleOpenModal = async () => {
    setIsModalOpen(true);
    if (unreadCount === 0 || !user) return; // Do nothing if there are no unread notifications

    // Use a batched write for efficiency
    const batch = writeBatch(db);
    notifications.forEach(notif => {
      if (!notif.isRead) {
        const notifRef = doc(db, 'users', user.uid, 'notifications', notif.id);
        batch.update(notifRef, { isRead: true });
      }
    });
    
    try {
      await batch.commit();
      console.log("Notifications marked as read.");
    } catch (error) {
      console.error("Error marking notifications as read:", error);
    }
  };

  return (
    // ... JSX remains the same ...
    <div className='sticky top-0 z-10'>
      <header className="mb-8 flex justify-between items-center bg-[#2c3e50] p-1 px-8 rounded-b-2xl shadow-lg">
        <img src="/logo.png" alt="FutureCan Logo" className='h-8' />
        {user && (
          <div className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-full text-white">
            <HandCoins className='text-yellow-400' size={20} />
            <span className='font-bold text-lg'>{loadingUser ? '...' : userData?.totalPoints ?? 0}</span>
          </div>
        )}
        <div className="relative">
          <button onClick={handleOpenModal} className="text-white relative hover:bg-slate-700 p-2 rounded-full">
            <LucideBellDot />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex h-2 w-2 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white p-2">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>
      {isModalOpen && <NotificationModal user={user} notifications={notifications} onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}

export default Navbar;