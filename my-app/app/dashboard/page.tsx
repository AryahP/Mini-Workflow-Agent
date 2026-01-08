export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50" data-testid="dashboard-container">
      <header className="bg-white shadow" data-testid="dashboard-header">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900" data-testid="dashboard-title">
            Dashboard
          </h1>
          <div className="flex items-center gap-3" data-testid="user-account-section">
            <span className="text-sm text-gray-700">John Doe</span>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold" data-testid="user-avatar">
              JD
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white overflow-hidden shadow rounded-lg" data-testid="stats-card-users">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Users
                </dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">
                  1,234
                </dd>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg" data-testid="stats-card-revenue">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Revenue
                </dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">
                  $45,678
                </dd>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg" data-testid="stats-card-activity">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Active Sessions
                </dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">
                  89
                </dd>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white shadow rounded-lg" data-testid="recent-activity">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900" data-testid="activity-title">
                Recent Activity
              </h3>
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between" data-testid="activity-item-1">
                  <span className="text-sm text-gray-600">User login from New York</span>
                  <span className="text-xs text-gray-400">2 minutes ago</span>
                </div>
                <div className="flex items-center justify-between" data-testid="activity-item-2">
                  <span className="text-sm text-gray-600">New subscription created</span>
                  <span className="text-xs text-gray-400">15 minutes ago</span>
                </div>
                <div className="flex items-center justify-between" data-testid="activity-item-3">
                  <span className="text-sm text-gray-600">System backup completed</span>
                  <span className="text-xs text-gray-400">1 hour ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
