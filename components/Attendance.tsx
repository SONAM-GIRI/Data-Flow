
import React, { useState } from 'react';
import { Attendance, AttendanceStatus, User } from '../types';

interface AttendanceProps {
  user: User;
  records: Attendance[];
  onCheckIn: () => void;
  onCheckOut: () => void;
}

const AttendanceComp: React.FC<AttendanceProps> = ({ user, records, onCheckIn, onCheckOut }) => {
  const today = new Date().toISOString().split('T')[0];
  const todayRecord = records.find(r => r.date === today);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Mark Attendance</h3>
          <p className="text-gray-500">Current Time: {new Date().toLocaleTimeString()}</p>
        </div>
        
        <div className="flex gap-4">
          {!todayRecord ? (
            <button 
              onClick={onCheckIn}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all font-bold text-lg"
            >
              Check In
            </button>
          ) : !todayRecord.checkOut ? (
            <button 
              onClick={onCheckOut}
              className="px-8 py-3 bg-red-600 text-white rounded-xl shadow-lg shadow-red-100 hover:bg-red-700 transition-all font-bold text-lg"
            >
              Check Out
            </button>
          ) : (
            <div className="px-8 py-3 bg-gray-100 text-gray-500 rounded-xl font-bold text-lg">
              Day Completed ✅
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Attendance History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Check In</th>
                <th className="px-6 py-4">Check Out</th>
                <th className="px-6 py-4">Total Hours</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">{rec.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{rec.checkIn}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{rec.checkOut || '--:--'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {rec.checkOut ? '8h 0m' : '--'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                      rec.status === AttendanceStatus.PRESENT ? 'bg-green-100 text-green-700' :
                      rec.status === AttendanceStatus.ABSENT ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {rec.status}
                    </span>
                  </td>
                </tr>
              ))}
              {records.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">No attendance history found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceComp;
