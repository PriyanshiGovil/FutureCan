import React, { useState } from 'react';
import { doc, updateDoc, increment, arrayUnion, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebase/config';
import { useAuthState } from 'react-firebase-hooks/auth';
import ConfirmationModal from './common/ConfirmationModal';
import InfoModal from './common/InfoModal'; // Import the new info modal

const RewardItem = ({ reward }) => {
  const [user] = useAuthState(auth);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [infoContent, setInfoContent] = useState({ title: '', message: '', success: false });

  const handleConfirm = async () => {
    if (!user) return;
    const userDocRef = doc(db, 'users', user.uid);
    
    try {
      const userSnap = await getDoc(userDocRef);
      if (!userSnap.exists()) throw new Error("User not found");
      
      const userData = userSnap.data();
      const currentPoints = userData.totalPoints || 0;

      if (currentPoints < reward.cost) {
        setInfoContent({ title: "Insufficient Points", message: `You need ${reward.cost - currentPoints} more coins to redeem this.`, success: false });
        setIsInfoOpen(true);
        return;
      }

      await updateDoc(userDocRef, {
        totalPoints: increment(-reward.cost),
        redeemedRewards: arrayUnion({
          rewardId: reward.id,
          name: reward.name,
          cost: reward.cost,
          redeemedAt: new Date(),
        }),
      });
      
      setInfoContent({ title: "Success!", message: `You have successfully redeemed the ${reward.name}!`, success: true });
      setIsInfoOpen(true);

    } catch (error) {
      console.error("Error redeeming reward:", error);
      setInfoContent({ title: "Error", message: "Something went wrong. Please try again.", success: false });
      setIsInfoOpen(true);
    }
  };

  return (
    <>
      <div className="bg-white p-5 rounded-xl shadow-md  flex flex-col justify-between">
        <div>
          <h4 className="text-lg font-bold text-gray-800">{reward.name}</h4>
          <p className="text-sm text-gray-500 mt-1">{reward.description}</p>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800">{reward.cost} coins</span>
            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">{reward.category}</span>
          </div>
          <button
            onClick={() => setIsConfirmOpen(true)}
            className="bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600"
          >
            Redeem
          </button>
        </div>
      </div>

      <ConfirmationModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirm}
        title="Confirm Redemption"
        message={`Are you sure you want to spend ${reward.cost} coins to redeem the ${reward.name}?`}
        confirmText="Redeem"
        confirmColor="blue"
      />

      <InfoModal
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
        title={infoContent.title}
        message={infoContent.message}
        success={infoContent.success}
      />
    </>
  );
};

export default RewardItem;