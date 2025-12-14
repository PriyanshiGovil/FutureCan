import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment, getDoc, arrayUnion } from 'firebase/firestore';
import { db, auth } from '../firebase/config';
import { useAuthState } from 'react-firebase-hooks/auth';
import { createNotification } from '../utils/notificationManager'; // Import our new helper

// ... (pointsMapping, itemNames, badgeTiers remain the same)
const pointsMapping = { Organic: 10, Recyclable: 15, Hazardous: 20 };
const itemNames = { Organic: [ 'Banana Peel'], Recyclable: [ 'Paper'], Hazardous: ['Used Battery'] };
const badgeTiers = [{ name: 'Eco-Beginner', points: 50 }, { name: 'Recycling Pro', points: 250 }, { name: 'Waste Warrior', points: 1000 }];

const SimulateDisposal = () => {
  const [user] = useAuthState(auth);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Recyclable');

  const checkAndAwardBadges = async (userDocRef) => {
    // ... (logic remains the same)
    const userSnap = await getDoc(userDocRef);
    if (!userSnap.exists()) return;
    const userData = userSnap.data();
    const currentPoints = userData.totalPoints;
    const currentBadges = userData.badges || [];

    for (const tier of badgeTiers) {
      if (currentPoints >= tier.points && !currentBadges.includes(tier.name)) {
        await updateDoc(userDocRef, { badges: arrayUnion(tier.name) });
        
        // --- NEW: Create a notification for the new badge ---
        await createNotification(user.uid, {
          type: 'reward',
          title: 'New Badge Unlocked!',
          message: `You've earned the "${tier.name}" badge. Keep it up!`
        });
      }
    }
  };

  const handleDisposal = async () => {
    if (!user || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const items = itemNames[selectedCategory];
      const randomItemName = items[Math.floor(Math.random() * items.length)];
      
      const logsCollectionRef = collection(db, 'users', user.uid, 'waste_logs');
      await addDoc(logsCollectionRef, { item_name: randomItemName, primary_category: selectedCategory, timestamp: serverTimestamp() });

      const userDocRef = doc(db, 'users', user.uid);
      const pointsToAdd = pointsMapping[selectedCategory];
      await updateDoc(userDocRef, { totalPoints: increment(pointsToAdd) });

      // --- NEW: Create a notification for the disposal ---
      await createNotification(user.uid, {
        type: 'info',
        title: 'Item Disposed',
        message: `You earned ${pointsToAdd} points for disposing a ${randomItemName}.`
      });

      await checkAndAwardBadges(userDocRef);

    } catch (error) {
      console.error("Error simulating disposal:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
     // JSX remains the same
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Simulate Smart Bin Disposal</h3>
      <div className="flex items-center gap-4">
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="Recyclable">Recyclable</option>
          <option value="Organic">Organic</option>
          <option value="Hazardous">Hazardous</option>
        </select>
        <button onClick={handleDisposal} disabled={isSubmitting} className="px-6 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
          {isSubmitting ? 'Logging...' : 'Dispose'}
        </button>
      </div>
    </div>
  );
};

export default SimulateDisposal;