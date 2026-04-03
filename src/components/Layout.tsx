import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import ToastContainer from './ToastContainer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const { userRole, setUserRole, isDarkMode, setIsDarkMode } = useFinance();

  const roles = ['Admin', 'Manager', 'Analyst', 'Viewer'] as const;

  const bgClass = isDarkMode ? 'bg-gray-900' : 'bg-gray-50';
  const textClass = isDarkMode ? 'text-white' : 'text-gray-900';
  const cardBgClass = isDarkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = isDarkMode ? 'border-gray-700' : 'border-gray-200';
  const subTextClass = isDarkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className={`flex h-screen ${bgClass} transition-colors duration-300`}>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 shadow-lg transform transition-transform duration-300 ease-in-out lg:transform-none lg:static lg:inset-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${cardBgClass}`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-6 bg-gradient-to-r from-indigo-600 to-indigo-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-indigo-600">
              📊
            </div>
            <h1 className="text-white font-bold text-lg">FinDash</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white hover:bg-indigo-700 p-2 rounded transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="mt-6">
          <div className="px-4 space-y-2">
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 bg-indigo-600 text-white rounded-lg font-medium transition-colors hover:bg-indigo-700"
            >
              <span>📈</span>
              Dashboard
            </a>
            <a
              href="#"
              className={`flex items-center gap-3 px-4 py-3 ${textClass} hover:${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg font-medium transition-colors`}
            >
              <span>💳</span>
              Transactions
            </a>
            <a
              href="#"
              className={`flex items-center gap-3 px-4 py-3 ${textClass} hover:${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg font-medium transition-colors`}
            >
              <span>💡</span>
              Insights
            </a>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 border-t ${borderClass}`}>
          <div className="text-center py-3">
            <p className={`text-sm ${subTextClass}`}>Logged in as</p>
            <p className={`font-semibold ${textClass}`}>{userRole}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className={`flex items-center justify-between px-6 py-4 ${cardBgClass} shadow-sm border-b ${borderClass} transition-colors duration-300`}>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`lg:hidden ${subTextClass} hover:${textClass} p-2 hover:${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg transition-colors`}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <h2 className={`text-2xl font-bold ${textClass}`}>Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              title="Toggle dark mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className={`flex items-center gap-2 px-4 py-2 ${
                  isDarkMode
                    ? 'bg-indigo-700 text-indigo-100 hover:bg-indigo-600'
                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                } rounded-lg font-medium transition-colors`}
              >
                <span>👤</span>
                {userRole}
                <span className={`transition-transform ${roleDropdownOpen ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>

              {/* Dropdown Menu */}
              {roleDropdownOpen && (
                <div className={`absolute right-0 mt-2 w-48 ${cardBgClass} shadow-lg rounded-lg border ${borderClass} z-10 transition-colors duration-300`}>
                  {roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => {
                        setUserRole(role);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                        userRole === role
                          ? `${isDarkMode ? 'bg-indigo-900 text-indigo-100' : 'bg-indigo-50 text-indigo-700'} font-medium`
                          : `${textClass} hover:${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className={`flex-1 overflow-x-hidden overflow-y-auto ${bgClass} p-6 transition-colors duration-300`}>
          {children}
        </main>
      </div>

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default Layout;