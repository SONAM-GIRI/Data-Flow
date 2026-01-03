
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface ProfileProps {
  user: User;
  isAdmin: boolean;
  onUpdate: (updatedUser: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, isAdmin, onUpdate }) => {
  const [formData, setFormData] = useState<User>(user);
  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setIsEditing(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const isFieldDisabled = (fieldName: keyof User) => {
    if (isAdmin) return false;
    // Employees can only edit specific fields
    const editableFields: (keyof User)[] = ['address', 'phone', 'profilePic'];
    return !editableFields.includes(fieldName);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6 flex items-end justify-between">
            <div className="relative group">
              <img src={formData.profilePic} className="w-32 h-32 rounded-3xl border-4 border-white shadow-lg object-cover" alt="Profile" />
              {isEditing && (
                <div className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <span className="text-white text-xs font-bold">Edit Photo</span>
                </div>
              )}
            </div>
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all font-semibold"
              >
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-2">
                 <button 
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all font-semibold"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-green-600 text-white rounded-xl shadow-lg shadow-green-200 hover:bg-green-700 transition-all font-semibold"
                >
                  Save Changes
                </button>
              </div>
            )}
          </div>

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-2">
              <span>✅</span> Profile updated successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Full Name</label>
              <input
                type="text"
                disabled={isFieldDisabled('name')}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 disabled:text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Employee ID</label>
              <input
                type="text"
                disabled={isFieldDisabled('employeeId')}
                value={formData.employeeId}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 disabled:text-gray-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Email Address</label>
              <input
                type="email"
                disabled={isFieldDisabled('email')}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 disabled:text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Phone Number</label>
              <input
                type="tel"
                disabled={isFieldDisabled('phone')}
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 disabled:text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-gray-900">Address</label>
              <textarea
                disabled={isFieldDisabled('address')}
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 disabled:text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Department</label>
              <input
                type="text"
                disabled={isFieldDisabled('department')}
                value={formData.department}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 disabled:text-gray-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Join Date</label>
              <input
                type="date"
                disabled={isFieldDisabled('joinDate')}
                value={formData.joinDate}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 disabled:text-gray-900"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
