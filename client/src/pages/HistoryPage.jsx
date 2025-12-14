import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../firebase/config';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WasteItem from '../components/WasteItem';
import Spinner from '../components/common/Spinner';

const HistoryPage = () => {
  const [wasteHistory, setWasteHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user] = useAuthState(auth);

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    // This query now points to the user-specific subcollection
    const logsCollectionRef = collection(db, 'users', user.uid, 'waste_logs');
    const q = query(logsCollectionRef, orderBy('timestamp', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const history = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setWasteHistory(history);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching waste history:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <main className="px-4 sm:px-6 lg:px-8 pb-24">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Disposal History</h2>
          
          {isLoading && <Spinner />}

          {!isLoading && wasteHistory.length === 0 && (
            <div className="text-center p-10 bg-white rounded-lg shadow">
              <p className="text-gray-500">You haven't logged any waste yet.</p>
            </div>
          )}

          {!isLoading && wasteHistory.length > 0 && (
            <ul className="space-y-4">
              {wasteHistory.map(item => <WasteItem key={item.id} item={item} />)}
            </ul>
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default HistoryPage;