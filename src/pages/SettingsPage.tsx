import { useEffect, useState } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import { Sun, Moon, Type, Shield, Users, Search, Lock, CheckSquare } from 'lucide-react';
import { User } from '../types';
import { motion } from 'framer-motion';
import {
  PAGE_OPTIONS,
  resolveUsersAccess,
  getDefaultAllowedPages,
  normalizeAllowedPages,
} from '../utils/permissions';

export default function SettingsPage() {
  const { theme, fontSize, toggleTheme, setFontSize } = useSettingsStore();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadUsers = () => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const normalizedUsers = resolveUsersAccess(storedUsers);
    setUsers(normalizedUsers);

    if (normalizedUsers.length === 0) {
      setSelectedUserId('');
      setSelectedPages([]);
      return;
    }

    const hasExistingSelection = normalizedUsers.some((user) => user.id === selectedUserId);
    if (!hasExistingSelection) {
      setSelectedUserId(normalizedUsers[0].id);
    }
  };

  useEffect(() => {
    if (!selectedUserId) return;
    const targetUser = users.find((user) => user.id === selectedUserId);
    if (!targetUser) return;
    setSelectedPages(normalizeAllowedPages(targetUser.role, targetUser.allowedPages));
  }, [selectedUserId, users]);

  const handleApplyRoleDefaults = () => {
    if (!selectedUserId) return;
    const targetUser = users.find((user) => user.id === selectedUserId);
    if (!targetUser) return;
    const defaults = getDefaultAllowedPages(targetUser.role);
    setSelectedPages(defaults);
    alert('Permissions reset to role defaults.');
  };

  const handleSavePermissions = () => {
    if (!selectedUserId) return;
    const updatedUsers = users.map((user) =>
      user.id === selectedUserId
        ? { ...user, allowedPages: normalizeAllowedPages(user.role, selectedPages) }
        : user
    );

    localStorage.setItem('users', JSON.stringify(updatedUsers));
    setUsers(updatedUsers);

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (currentUser && currentUser.id === selectedUserId) {
      const updatedCurrentUser = {
        ...currentUser,
        allowedPages: normalizeAllowedPages(currentUser.role, selectedPages),
      };
      localStorage.setItem('currentUser', JSON.stringify(updatedCurrentUser));
    }

    alert('Access permissions updated successfully');
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-1">Manage application preferences and user roles</p>
      </div>

      {/* Appearance Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center">
          <Sun className="w-5 h-5 mr-2" />
          Appearance
        </h2>

        <div className="space-y-6">
          {/* Theme Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-800 dark:text-white">Theme Mode</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Switch between light and dark mode</p>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative inline-flex h-12 w-24 items-center rounded-full transition-colors ${
                theme === 'dark' ? 'bg-indigo-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transform transition-transform ${
                  theme === 'dark' ? 'translate-x-12' : 'translate-x-1'
                }`}
              >
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-indigo-600" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-600" />
                )}
              </span>
            </button>
          </div>

          {/* Font Size */}
          <div>
            <div className="flex items-center mb-3">
              <Type className="w-5 h-5 mr-2 text-gray-700 dark:text-gray-300" />
              <h3 className="font-medium text-gray-800 dark:text-white">Font Size</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={`px-4 py-3 rounded-lg border-2 transition ${
                    fontSize === size
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span className={size === 'small' ? 'text-sm' : size === 'large' ? 'text-lg' : ''}>
                    {size.charAt(0).toUpperCase() + size.slice(1)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Role Management */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              User Access Management
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Select a user and manage their page access permissions
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleApplyRoleDefaults}
              disabled={!selectedUserId}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/60 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Reset to Role Default
            </button>
            <button
              onClick={handleSavePermissions}
              disabled={!selectedUserId}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Access Changes
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search user by name or mobile"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/60 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div className="bg-gray-50 dark:bg-gray-900/40 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="max-h-72 overflow-y-auto divide-y divide-gray-200 dark:divide-gray-700">
                {users
                  .filter((user) =>
                    `${user.name} ${user.mobile}`
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase())
                  )
                  .map((user, index) => {
                    const isActive = selectedUserId === user.id;
                    return (
                      <motion.button
                        key={user.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04 }}
                        onClick={() => setSelectedUserId(user.id)}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between transition-colors ${
                          isActive
                            ? 'bg-indigo-600/10 border-l-4 border-indigo-500'
                            : 'hover:bg-white dark:hover:bg-gray-800/60'
                        }`}
                      >
                        <div className="flex items-center gap-3 text-left">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              user.role === 'partner'
                                ? 'bg-purple-100 dark:bg-purple-900'
                                : 'bg-blue-100 dark:bg-blue-900'
                            }`}
                          >
                            {user.role === 'partner' ? (
                              <Shield className="w-5 h-5 text-purple-600 dark:text-purple-300" />
                            ) : (
                              <Users className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800 dark:text-gray-100">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {user.mobile}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            user.role === 'partner'
                              ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                              : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                          }`}
                        >
                          {user.role === 'partner' ? 'Partner' : 'Manager'}
                        </span>
                      </motion.button>
                    );
                  })}

                {users.length === 0 && (
                  <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
                    <Users className="w-10 h-10 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
                    No users found
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-700 rounded-xl p-5 min-h-[20rem] flex flex-col">
            {selectedUserId ? (
              <>
                <div className="flex items-center gap-3 mb-5">
                  <Lock className="w-5 h-5 text-indigo-500" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                      Page Access Permissions
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Toggle the sections this user can view and manage
                    </p>
                  </div>
                </div>

                <div className="space-y-3 flex-1">
                  {PAGE_OPTIONS.map((option, index) => {
                    const assigned = selectedPages.includes(option.key);
                    return (
                      <motion.label
                        key={option.key}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04 }}
                        className={`flex items-start gap-3 p-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                          assigned
                            ? 'border-indigo-500 bg-white dark:bg-gray-800'
                            : 'border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={assigned}
                          onChange={(event) => {
                            const nextPages = event.target.checked
                              ? [...selectedPages, option.key]
                              : selectedPages.filter((key) => key !== option.key);
                            setSelectedPages(nextPages);
                          }}
                          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-800 dark:text-gray-100">
                              {option.label}
                            </p>
                            {assigned && (
                              <CheckSquare className="w-4 h-4 text-indigo-500" />
                            )}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {option.description}
                          </p>
                        </div>
                      </motion.label>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center flex-1 text-center text-sm text-gray-500 dark:text-gray-400">
                <Lock className="w-10 h-10 mb-3 text-gray-300 dark:text-gray-600" />
                Select a user to edit their access permissions
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="mt-10 bg-white/80 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-700 rounded-xl p-6 text-sm text-gray-600 dark:text-gray-300 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="font-semibold text-gray-800 dark:text-gray-100">Musafir Hotel &amp; Restaurant</p>
            <p>Crafted with care to keep your operations running smoothly.</p>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            &copy; {currentYear} Musafir Hotel &amp; Restaurant. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
