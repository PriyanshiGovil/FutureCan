import React from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import { doc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

// Define badge tiers here so the component knows about them.
// We've added an icon property for display purposes.
const badgeTiers = [
  { name: 'Eco-Beginner', points: 50, icon: '🌱' },
  { name: 'Recycling Pro', points: 250, icon: '♻️' },
  { name: 'Waste Warrior', points: 1000, icon: '🏆' },
    { name: 'Sustainability Star', points: 5000, icon: '🌟' }
];

const UserStats = () => {
  const [user] = useAuthState(auth);
  const userDocRef = user ? doc(db, 'users', user.uid) : null;
  const [userData, loading, error] = useDocumentData(userDocRef);

  // --- NEW: Dynamic "Next Reward In" Logic ---
  const getNextRewardInfo = () => {
    if (!userData) return { text: '...' };

    const earnedBadges = userData.badges || [];
    const currentPoints = userData.totalPoints || 0;

    // Find the first badge in the list that the user has NOT earned yet.
    const nextBadge = badgeTiers.find(tier => !earnedBadges.includes(tier.name));

    if (!nextBadge) {
      return { text: 'All badges earned!' };
    }

    const pointsNeeded = nextBadge.points - currentPoints;

    if (pointsNeeded <= 0) {
      return { text: 'Reward Unlocked!' };
    }

    return { text: `${pointsNeeded} Coins` };
  };
  
  // --- NEW: Enhanced Badge Display Logic ---
  const renderBadges = () => {
      if(!userData) return null;
      const earnedBadges = userData.badges || [];
      if(earnedBadges.length === 0) {
          return <p className="text-gray-500">Earn 50 points to get your first badge!</p>
      }

      // Create a list of earned badge objects (with icons and names)
      const earnedBadgeDetails = badgeTiers.filter(tier => earnedBadges.includes(tier.name));

      return (
          <div className="flex justify-center items-center gap-4 flex-wrap">
              {earnedBadgeDetails.map(badge => (
                  <div key={badge.name} className="flex flex-col items-center p-2 bg-gray-100 rounded-lg" title={`${badge.name} (Unlocked at ${badge.points} points)`}>
                      <span className="text-3xl">{badge.icon}</span>
                      <span className="text-xs font-semibold text-gray-700 mt-1">{badge.name}</span>
                  </div>
              ))}
          </div>
      )
  }


  if (loading) {
    return <div className="p-6 text-center">Loading stats...</div>;
  }
  if (error) {
    return <div className="p-6 text-center text-red-500">Could not load stats.</div>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 items-center text-center gap-6">
        <div>
          <p className="text-gray-500 text-sm">Your Coin Balance</p>
          <p className="text-4xl font-bold text-orange-500">{userData?.totalPoints || 0}</p>
        </div>
        
        {/* This middle section is now replaced with the detailed badge display */}
        <div className="border-l border-r border-gray-200 px-4">
            <p className="text-gray-500 text-sm mb-2">Badges Earned</p>
            {renderBadges()}
        </div>

        <div>
          <p className="text-gray-500 text-sm">Next Reward In</p>
          <p className="text-2xl font-bold text-gray-700">{getNextRewardInfo().text}</p>
        </div>
      </div>
    </div>
  );
};

export default UserStats;