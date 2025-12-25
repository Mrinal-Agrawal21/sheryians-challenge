// In User.jsx
import React, { useState, useMemo } from 'react';
import { users } from '../utils/data';
import { FaStar, FaRegStar, FaStarHalfAlt, FaEnvelope, FaPhone, FaCalendarAlt, FaBox } from 'react-icons/fa';
import SideBar from '../components/SideBar';

const User = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredUsers = useMemo(() => 
    users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRating = ratingFilter === 'all' || 
                          (ratingFilter === '4+' ? user.rating >= 4 : 
                          ratingFilter === '3+' ? user.rating >= 3 : true);
      return matchesSearch && matchesRating;
    }),
    [users, searchTerm, ratingFilter]
  );

  const sortedUsers = useMemo(() => 
    [...filteredUsers].sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.joinedDate) - new Date(a.joinedDate);
      if (sortBy === 'oldest') return new Date(a.joinedDate) - new Date(b.joinedDate);
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'orders') return (b.totalOrders || 0) - (a.totalOrders || 0);
      return 0;
    }),
    [filteredUsers, sortBy]
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = useMemo(() => 
    sortedUsers.slice(indexOfFirstItem, indexOfLastItem),
    [sortedUsers, indexOfFirstItem, indexOfLastItem]
  );
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0);
  };

  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-500" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-500" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-500" />);
      }
    }
    return stars;
  };

  return (
    <div className='flex min-h-screen bg-[#0f172a] text-white'>
      <SideBar />
      <div className="flex-1 lg:ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold mb-1">Users</h1>
          <p className="text-gray-400 text-sm">Manage and filter users ({filteredUsers ? filteredUsers.length : 0} users)</p>
        </div>

        <div className="bg-[#1e293b]/50 border border-slate-700 rounded-xl p-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div>
              <label className="block text-gray-400 text-sm mb-2">Rating</label>
              <select
                value={ratingFilter}
                onChange={(e) => {
                  setRatingFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="all">All Ratings</option>
                <option value="4+">4+ Stars</option>
                <option value="3+">3+ Stars</option>
              </select>
            </div>
            
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {currentItems.length > 0 ? (
            currentItems.map((user) => (
              <div key={user.id} className="bg-[#1e293b]/40 border border-slate-800 rounded-xl p-6 hover:bg-[#1e293b]/60 transition-all">
                <div className="flex items-start gap-4">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-16 w-16 rounded-full object-cover border-2 border-slate-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`;
                    }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">{user.name}</h3>
                      <div className="flex items-center gap-1">
                        {renderRating(user.rating)}
                        <span className="text-xs text-gray-400 ml-1">({user.rating})</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">ID: {user.id}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <FaEnvelope className="text-slate-500" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <FaPhone className="text-slate-500" />
                    <span>{user.phone || '9876543210'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <FaBox className="text-slate-500" />
                    <span>{user.totalOrders || '0'} orders</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <FaCalendarAlt className="text-slate-500" />
                    <span>Joined {user.joinedDate || '15/01/2023'}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-20 border-2 border-dashed border-slate-800 rounded-xl">
              <p className="text-gray-500 italic">No users found matching your criteria.</p>
            </div>
          )}
        </div>

        {filteredUsers.length > itemsPerPage && (
          <div className="mt-8 flex justify-center items-center gap-2">
            <button
              onClick={() => {
                setCurrentPage(prev => Math.max(prev - 1, 1));
                window.scrollTo(0, 0);
              }}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
            >
              Previous
            </button>
            
            {Array.from({ length: Math.min(5, totalPages) }).map((_, index) => {
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = index + 1;
              } else if (currentPage <= 3) {
                pageNumber = index + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + index;
              } else {
                pageNumber = currentPage - 2 + index;
              }

              if (pageNumber > totalPages) return null;

              return (
                <button
                  key={pageNumber}
                  onClick={() => {
                    paginate(pageNumber);
                  }}
                  className={`w-10 h-10 rounded-lg transition-colors ${
                    currentPage === pageNumber 
                      ? 'bg-blue-600 text-white' 
                      : 'border border-slate-700 hover:bg-slate-800'
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}
            
            <button
              onClick={() => {
                setCurrentPage(prev => {
                  const nextPage = Math.min(prev + 1, totalPages);
                  window.scrollTo(0, 0);
                  return nextPage;
                });
              }}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default User;