import { School, Calendar, Users, Shield, Bell, Globe, Save } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('school');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage system configurations</p>
      </div>

      <div className="flex border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setActiveTab('school')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 'school' ? 'border-indigo-600 text-indigo-600' : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          School Info
        </button>
        <button
          onClick={() => setActiveTab('academic')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 'academic' ? 'border-indigo-600 text-indigo-600' : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          Academic Sessions
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 'users' ? 'border-indigo-600 text-indigo-600' : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          Users
        </button>
      </div>

      <Card>
        {activeTab === 'school' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">School Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">School Name</label>
                <input defaultValue="Greenwood High School" className="form-input" />
              </div>
              <div>
                <label className="form-label">Contact Email</label>
                <input defaultValue="admin@greenwood.edu" className="form-input" />
              </div>
              <div>
                <label className="form-label">Phone</label>
                <input defaultValue="+1 (555) 123-4567" className="form-input" />
              </div>
              <div>
                <label className="form-label">Address</label>
                <input defaultValue="123 Education Lane, Springfield" className="form-input" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'academic' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Academic Sessions</h3>
            <div className="space-y-2">
              {['2024-2025', '2025-2026', '2026-2027'].map((session) => (
                <div key={session} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                  <span className="font-medium text-gray-900 dark:text-white">{session}</span>
                  <span className="px-2.5 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full">Active</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">User Management</h3>
            <p className="text-gray-600 dark:text-gray-400">Manage user accounts and roles.</p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button>
            <Save className="w-4 h-4 mr-2" />
            Save Settings
          </Button>
        </div>
      </Card>
    </div>
  );
}