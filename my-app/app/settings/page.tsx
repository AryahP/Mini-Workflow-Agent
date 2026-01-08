'use client';

import { useState } from 'react';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`} data-testid="settings-container">
      <header className={`shadow mb-8 ${darkMode ? 'bg-gray-800' : 'bg-white'}`} data-testid="settings-header">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-end items-center">
          <div className="flex items-center gap-3" data-testid="user-account-section">
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>John Doe</span>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold" data-testid="user-avatar">
              JD
            </div>
          </div>
        </div>
      </header>
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`} data-testid="settings-title">
          Settings
        </h1>

        <div className="space-y-6">
          {/* Profile Settings */}
          <div className={`shadow rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`} data-testid="profile-section">
            <div className="px-4 py-5 sm:p-6">
              <h2 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`} data-testid="profile-title">
                Profile Settings
              </h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="username" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    defaultValue="johndoe"
                    className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                    data-testid="username-input"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    defaultValue="john@example.com"
                    className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                    data-testid="email-input"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className={`shadow rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`} data-testid="notifications-section">
            <div className="px-4 py-5 sm:p-6">
              <h2 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`} data-testid="notifications-title">
                Notification Settings
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="notifications-toggle" className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email Notifications
                    </label>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Receive email notifications for updates</p>
                  </div>
                  <input
                    type="checkbox"
                    id="notifications-toggle"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                    className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    data-testid="notifications-toggle"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Appearance Settings */}
          <div className={`shadow rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`} data-testid="appearance-section">
            <div className="px-4 py-5 sm:p-6">
              <h2 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`} data-testid="appearance-title">
                Appearance
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="dark-mode-toggle" className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Dark Mode
                    </label>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Enable dark mode theme</p>
                  </div>
                  <input
                    type="checkbox"
                    id="dark-mode-toggle"
                    checked={darkMode}
                    onChange={(e) => setDarkMode(e.target.checked)}
                    className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    data-testid="dark-mode-toggle"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="button"
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              data-testid="save-settings-button"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
