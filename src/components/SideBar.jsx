import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaBox, FaUsers, FaSignOutAlt } from 'react-icons/fa';

const SideBar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('currentUser'));

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div className="w-64 h-screen fixed left-0 top-0 bg-gray-900 text-white p-6 flex flex-col">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">Ecom Admin</h1>
      </div>

      <div className="mb-8 p-4 bg-gray-800 rounded-lg">
        <p className="text-sm text-gray-300">Logged in as:</p>
        {user ? (
          <div>
            <div className="flex items-center gap-3">
              
              <div>
                
                <p className="text-gray-300 text-xs truncate" title={user.email}>
                  {user.email || 'User'}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <nav className="flex-1">
        <ul className="space-y-2">
          <li>
            <Link
              to="/home"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <FaHome className="text-gray-400" />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <FaBox className="text-gray-400" />
              <span>Products</span>
            </Link>
          </li>
          <li>
            <Link
              to="/users"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <FaUsers className="text-gray-400" />
              <span>Users</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-800">
        {user ? (
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-3 px-4 py-3 text-blue-400 hover:bg-blue-900/20 rounded-lg transition-colors"
          >
            <FaSignOutAlt />
            <span>Sign In</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default SideBar;