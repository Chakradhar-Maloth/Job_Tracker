import { useState } from 'react';

export default function Account() {
  const [profile, setProfile] = useState({
    firstName: 'Chakradhar',
    lastName: 'M',
    email: 'chakradhar@example.com'
  });

  const handleChange = (field, val) => {
    setProfile({ ...profile, [field]: val });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6 bg-gray-50 min-h-screen text-gray-800">
      <div>
        <h1 className="text-3xl font-extrabold text-teal-800">Your Account</h1>
        <p className="text-gray-500 mt-1 text-sm">View and update your personal credentials.</p>
      </div>

      <hr className="border-gray-200" />

      <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm space-y-5">
        <h2 className="text-lg font-bold text-gray-900">Personal Information</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">First Name</label>
            <input 
              type="text" 
              value={profile.firstName} 
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700 transition-all text-gray-900 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">Last Name</label>
            <input 
              type="text" 
              value={profile.lastName} 
              onChange={(e) => handleChange('lastName', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700 transition-all text-gray-900 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">Email Address</label>
            <input 
              type="email" 
              value={profile.email} 
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700 transition-all text-gray-900 bg-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
