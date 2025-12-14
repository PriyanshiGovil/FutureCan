import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/home'); // <-- CHANGE THIS LINE
    } catch (err) {
      setError('Failed to log in. Please check your email and password.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <div className="text-center">
            <h1 className='text-3xl font-bold'>
                <span className='text-[#3498DB]'>Future</span><span className='text-[#2ECC71]'>Can</span>
            </h1>
            <p className="mt-2 text-gray-600">Welcome back!</p>
        </div>
        <form className="space-y-6" onSubmit={handleLogin}>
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
            <button type="submit" className="w-full py-3 font-bold text-white bg-blue-500 rounded-lg hover:bg-blue-600">
              Log In
            </button>
          </div>
        </form>
         <p className="text-sm text-center text-gray-600">
      Don't have an account?{' '}
      <Link to="/signup" className="font-bold text-green-500 hover:underline">
        Sign Up
      </Link>
    </p>
      </div>
    </div>
  );
};

export default LoginPage;