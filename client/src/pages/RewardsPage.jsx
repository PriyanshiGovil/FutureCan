import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc } from 'firebase/firestore';
import { db, auth } from '../firebase/config';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import RewardItem from '../components/RewardItem';
import RedeemedItem from '../components/RedeemedItem'; // Import the new component
import Spinner from '../components/common/Spinner';
import UserStats from '../components/UserStats';

const RewardsPage = () => {
  const [user] = useAuthState(auth);
  const [activeTab, setActiveTab] = useState('available');
  const [rewards, setRewards] = useState([]);
  const [isLoadingRewards, setIsLoadingRewards] = useState(true);

  // Hook to get the current user's document data in real-time
  const userDocRef = user ? doc(db, 'users', user.uid) : null;
  const [userData, isLoadingUser] = useDocumentData(userDocRef);
  const redeemedRewards = userData?.redeemedRewards || [];

  useEffect(() => {
    const fetchRewards = async () => {
      setIsLoadingRewards(true);
      try {
        const rewardsCollectionRef = collection(db, 'rewards');
        const snapshot = await getDocs(rewardsCollectionRef);
        const rewardsList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setRewards(rewardsList);
      } catch (error) {
        console.error("Error fetching rewards:", error);
      } finally {
        setIsLoadingRewards(false);
      }
    };
    fetchRewards();
  }, []);

  const isLoading = isLoadingRewards || isLoadingUser;

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <main className="px-4 sm:px-6 lg:px-8 pb-24">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Rewards & Incentives</h2>
          <p className="text-gray-600 mb-8">Earn coins by properly disposing of waste, then redeem them for exciting rewards!</p>
          
          <UserStats />
          
          <div className="bg-white p-2 rounded-lg shadow-md mb-6">
            <div className="flex ">
              <button onClick={() => setActiveTab('available')} className={`flex-1 py-3 font-semibold ${activeTab === 'available' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-500'}`}>Available Rewards</button>
              <button onClick={() => setActiveTab('redeemed')} className={`flex-1 py-3 font-semibold ${activeTab === 'redeemed' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-500'}`}>My Redeemed Items</button>
            </div>
          </div>
          
          {isLoading && <Spinner />}

          {activeTab === 'available' && !isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rewards.map(reward => <RewardItem key={reward.id} reward={reward} />)}
            </div>
          )}

          {activeTab === 'redeemed' && !isLoading && (
            <div className="space-y-4">
              {redeemedRewards.length > 0 ? (
                redeemedRewards.map((item, index) => <RedeemedItem key={index} item={item} />)
              ) : (
                <div className="text-center p-10 bg-white rounded-lg">
                  <p className="text-gray-500">You haven't redeemed any rewards yet.</p>
                </div>
              )}
            </div>
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default RewardsPage;