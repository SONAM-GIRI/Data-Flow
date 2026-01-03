
import React, { useState } from 'react';
import { User, OnboardingTask, OnboardingTaskStatus, UserRole } from '../types';

interface OnboardingProps {
  currentUser: User;
  users: User[];
  tasks: OnboardingTask[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (task: Partial<OnboardingTask>) => void;
  onDeleteTask: (taskId: string) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ currentUser, users, tasks, onToggleTask, onAddTask, onDeleteTask }) => {
  const isAdmin = currentUser.role === UserRole.ADMIN;
  const [selectedUserId, setSelectedUserId] = useState<string>(isAdmin ? users[0]?.id || '' : currentUser.id);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'TRAINING' as OnboardingTask['category'],
    dueDate: new Date().toISOString().split('T')[0]
  });

  const userTasks = tasks.filter(t => t.userId === (isAdmin ? selectedUserId : currentUser.id));
  const completedTasks = userTasks.filter(t => t.status === OnboardingTaskStatus.COMPLETED);
  const progress = userTasks.length > 0 ? (completedTasks.length / userTasks.length) * 100 : 0;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTask({ ...newTask, userId: selectedUserId });
    setNewTask({ title: '', description: '', category: 'TRAINING', dueDate: new Date().toISOString().split('T')[0] });
    setShowAddForm(false);
  };

  const handleDelete = (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDeleteTask(taskId);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Admin User Selector */}
      {isAdmin && (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Manage Onboarding</h3>
            <p className="text-sm text-gray-500">Track and assign tasks for new hires</p>
          </div>
          <select 
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none min-w-[200px]"
          >
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name} ({u.employeeId})</option>
            ))}
          </select>
        </div>
      )}

      {/* Progress Header */}
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {isAdmin ? `Progress for ${users.find(u => u.id === selectedUserId)?.name}` : 'My Onboarding Progress'}
            </h2>
            <p className="text-gray-500">{completedTasks.length} of {userTasks.length} tasks completed</p>
          </div>
          <div className="text-right">
             <span className="text-3xl font-black text-indigo-600">{Math.round(progress)}%</span>
          </div>
        </div>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">Onboarding Checklist</h3>
        {isAdmin && (
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all"
          >
            {showAddForm ? 'Cancel' : '+ Add Task'}
          </button>
        )}
      </div>

      {showAddForm && isAdmin && (
        <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-md animate-in fade-in slide-in-from-top-4">
          <form onSubmit={handleAddTask} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Task Title</label>
              <input 
                type="text" required
                value={newTask.title}
                onChange={e => setNewTask({...newTask, title: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
              <select 
                value={newTask.category}
                onChange={e => setNewTask({...newTask, category: e.target.value as OnboardingTask['category']})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="DOCUMENT">Document Submission</option>
                <option value="TRAINING">Training Module</option>
                <option value="SETUP">Workspace Setup</option>
              </select>
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
              <textarea 
                value={newTask.description}
                onChange={e => setNewTask({...newTask, description: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                rows={2}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Due Date</label>
              <input 
                type="date"
                value={newTask.dueDate}
                onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div className="md:col-span-2 flex justify-end pt-2">
              <button className="px-8 py-2 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100">
                Save Task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tasks List */}
      <div className="space-y-4">
        {userTasks.map(task => (
          <div 
            key={task.id} 
            className={`bg-white p-6 rounded-2xl border transition-all ${task.status === OnboardingTaskStatus.COMPLETED ? 'border-gray-100 opacity-75' : 'border-gray-200 shadow-sm'}`}
          >
            <div className="flex items-start gap-4">
              <div className="pt-1">
                <input 
                  type="checkbox"
                  disabled={isAdmin} // Admins can't complete employee tasks
                  checked={task.status === OnboardingTaskStatus.COMPLETED}
                  onChange={() => onToggleTask(task.id)}
                  className="w-6 h-6 rounded-lg border-2 border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer disabled:cursor-not-allowed"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <h4 className={`font-bold ${task.status === OnboardingTaskStatus.COMPLETED ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                      {task.title}
                    </h4>
                    {isAdmin && (
                      <button 
                        onClick={() => handleDelete(task.id)}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        title="Delete Task"
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                    task.category === 'DOCUMENT' ? 'bg-blue-50 text-blue-600' :
                    task.category === 'TRAINING' ? 'bg-orange-50 text-orange-600' :
                    'bg-purple-50 text-purple-600'
                  }`}>
                    {task.category}
                  </span>
                </div>
                <p className={`text-sm ${task.status === OnboardingTaskStatus.COMPLETED ? 'text-gray-300' : 'text-gray-500'}`}>
                  {task.description}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs font-medium text-gray-400">
                  <span className="flex items-center gap-1">📅 Due: {task.dueDate}</span>
                  {task.status === OnboardingTaskStatus.COMPLETED && (
                    <span className="text-green-500 flex items-center gap-1">✓ Completed</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        {userTasks.length === 0 && (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">No onboarding tasks assigned yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
