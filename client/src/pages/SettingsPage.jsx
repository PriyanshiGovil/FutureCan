import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import { doc, updateDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase/config';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Spinner from '../components/common/Spinner';
import { LogOut } from 'lucide-react';
import SimulateDisposal from '../components/SimulateDisposal';


const SettingsPage = () => {
  const [user, loadingAuth] = useAuthState(auth);
  const userDocRef = user ? doc(db, 'users', user.uid) : null;
  const [userData, loadingDoc] = useDocumentData(userDocRef);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  // When userData is loaded from Firestore, update the form fields
  useEffect(() => {
    if (userData) {
      setName(userData.name || '');
      setAddress(userData.address || '');
    }
  }, [userData]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!userDocRef) return;
    try {
      await updateDoc(userDocRef, {
        name: name,
        address: address,
      });
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000); // Clear message after 3 seconds
    } catch (error) {
      setMessage('Failed to update profile.');
      console.error(error);
    }
  };

  const handleSignOut = () => {
    signOut(auth).then(() => navigate('/login'));
  };
  
  if (loadingAuth || loadingDoc) {
      return <div className="flex items-center justify-center min-h-screen"><Spinner/></div>
  }

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <main className="px-4 sm:px-6 lg:px-8 pb-24">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Settings</h2>
          
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" value={user?.email || ''} disabled className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Bin ID</label>
                <input type="text" value={user?.uid || ''} disabled className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm" />
              </div>
               <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
              </div>
               <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                <input id="address" type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
              </div>

              {message && <p className="text-sm text-green-600">{message}</p>}
              
              <div className="flex items-center justify-between pt-4">
                 <button type="submit" className="px-6 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700">Save Changes</button>
                 <button onClick={handleSignOut} type="button" className="flex items-center gap-2 px-4 py-2 font-semibold text-red-600 bg-red-100 rounded-lg hover:bg-red-200">
                    <LogOut size={18} />
                    Sign Out
                 </button>
              </div>
            </form>
            
          </div>
          <div className="mt-8 mx-auto max-w-2xl">
            <SimulateDisposal />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default SettingsPage;