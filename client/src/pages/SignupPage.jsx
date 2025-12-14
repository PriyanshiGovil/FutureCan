import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore'; // Import Firestore functions
import { auth, db } from '../firebase/config'; // Import db

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Step 1: Create the user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Step 2: Create a document for the user in the 'users' collection
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        totalPoints: 0, // Initialize points to 0
        // We can add more fields like name, address later
      });

      navigate('/home'); // Redirect to home on successful signup
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className='text-3xl font-bold'>
            <span className='text-[#3498DB]'>Future</span><span className='text-[#2ECC71]'>Can</span>
          </h1>
          <p className="mt-2 text-gray-600">Create your account</p>
        </div>
        <form className="space-y-6" onSubmit={handleSignup}>
          {error && <p className="text-sm text-center text-red-500">{error}</p>}
          <div>
            <label className="text-sm font-bold text-gray-600">Email Address</label>
            <input
              type="email"
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-sm font-bold text-gray-600">Password</label>
            <input
              type="password"
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <button type="submit" className="w-full py-3 font-bold text-white bg-green-500 rounded-lg hover:bg-green-600">
              Sign Up
            </button>
          </div>
        </form>
        <p className="text-sm text-center text-gray-600">
      Already have an account?{' '}
      <Link to="/" className="font-bold text-blue-500 hover:underline">
        Log In
      </Link>
    </p>
      </div>
    </div>
  );
};

export default SignupPage;