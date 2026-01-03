
import React from 'react';
import { Payroll, User } from '../types';

interface PayrollProps {
  user: User;
  payrolls: Payroll[];
}

const PayrollComp: React.FC<PayrollProps> = ({ user, payrolls }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Salary Structure</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-gray-500">Base Salary (Annual)</span>
              <span className="font-bold text-gray-900">${user.baseSalary.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-gray-500">Monthly Base</span>
              <span className="font-bold text-gray-900">${(user.baseSalary / 12).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-gray-500">Standard Allowances</span>
              <span className="font-bold text-green-600">+$500.00</span>
            </div>
            <div className="flex justify-between items-center pt-4">
              <span className="text-gray-900 font-bold">Estimated Monthly Net</span>
              <span className="text-2xl font-black text-indigo-600">${((user.baseSalary / 12) + 500 - 1500).toLocaleString()}</span>
            </div>
            <p className="text-[10px] text-gray-400 mt-4 italic">Note: Taxes and statutory deductions are estimated based on regional laws.</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-white p-8 rounded-2xl border border-indigo-100 shadow-sm flex flex-col justify-center text-center">
          <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center text-2xl mx-auto mb-4">💳</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Details</h3>
          <p className="text-sm text-gray-500 mb-6">Your primary bank account linked for salary disbursement.</p>
          <div className="bg-white p-4 rounded-xl border border-gray-100 inline-block mx-auto text-left shadow-sm">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Bank of Dayflow</p>
            <p className="text-gray-900 font-mono text-lg mt-1">**** **** 4291</p>
            <p className="text-[10px] text-gray-500 mt-2 uppercase">Account Holder: {user.name.toUpperCase()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Payslip History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Month/Year</th>
                <th className="px-6 py-4">Gross Pay</th>
                <th className="px-6 py-4">Deductions</th>
                <th className="px-6 py-4">Net Pay</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {payrolls.map((pay) => (
                <tr key={pay.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{pay.month} {pay.year}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">${pay.baseSalary.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-red-500">-${pay.deductions.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm font-bold text-indigo-700">${pay.netPay.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase">
                      {pay.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold flex items-center gap-1">
                      ⬇️ Download
                    </button>
                  </td>
                </tr>
              ))}
              {payrolls.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">No payroll records generated yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PayrollComp;
