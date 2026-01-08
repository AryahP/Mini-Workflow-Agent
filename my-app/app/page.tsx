'use client';

import Link from "next/link";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const name = localStorage.getItem('userName') || 'John Doe';
    setIsLoggedIn(loggedIn);
    setUserName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="home-container">
      {isLoggedIn && (
        <header className="bg-white shadow" data-testid="home-header">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Welcome back, {userName}!</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3" data-testid="user-account-section">
                <span className="text-sm text-gray-700">{userName}</span>
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold" data-testid="user-avatar">
                  {userName.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50"
                data-testid="logout-button"
              >
                Logout
              </button>
            </div>
          </div>
        </header>
      )}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="home-title">
            {isLoggedIn ? 'Your Dashboard' : 'Welcome to the Application'}
          </h1>
          <p className="text-lg text-gray-600" data-testid="home-description">
            {isLoggedIn ? 'Navigate to any page using the links below' : 'Please log in to access your account'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          {!isLoggedIn && (
            <Link
              href="/login"
              className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
              data-testid="nav-link-login"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Login</h2>
              <p className="text-gray-600">Access your account</p>
            </Link>
          )}

          {isLoggedIn && (
            <>
              <Link
                href="/dashboard"
                className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
                data-testid="nav-link-dashboard"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Dashboard</h2>
                <p className="text-gray-600">View your statistics</p>
              </Link>

              <Link
                href="/search"
                className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
                data-testid="nav-link-search"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Search</h2>
                <p className="text-gray-600">Find what you need</p>
              </Link>

              <Link
                href="/settings"
                className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
                data-testid="nav-link-settings"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Settings</h2>
                <p className="text-gray-600">Customize your preferences</p>
              </Link>

              <Link
                href="/feedback"
                className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
                data-testid="nav-link-feedback"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Feedback</h2>
                <p className="text-gray-600">Share your thoughts</p>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
