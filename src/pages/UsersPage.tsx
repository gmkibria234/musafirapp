import { useState, useEffect } from 'react';
import { Plus, Users, Shield, Pencil, Trash2 } from 'lucide-react';
import { User } from '../types';
import { motion } from 'framer-motion';
import {
  getDefaultAllowedPages,
  normalizeAllowedPages,
  resolveUsersAccess,
} from '../utils/permissions';
import { useAuthStore } from '../store/authStore';

const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

type UserFormState = {
  name: string;
  mobile: string;
  password: string;
  role: 'manager' | 'partner';
};

const emptyForm: UserFormState = {
  name: '',
  mobile: '',
  password: '',
  role: 'manager',
};

export default function UsersPage() {
  const { currentUser, logout } = useAuthStore((state) => ({
    currentUser: state.currentUser,
    logout: state.logout,
  }));

  const [users, setUsers] = useState<User[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<UserFormState>(emptyForm);
  const [formError, setFormError] = useState('');
  const [editingUserId, setEditingUserId] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const normalizedUsers = resolveUsersAccess(storedUsers);
    setUsers(normalizedUsers);
  };

  const openCreateModal = () => {
    setFormData(emptyForm);
    setFormError('');
    setEditingUserId(null);
    setShowModal(true);
  };

  const openEditModal = (user: User) => {
    setFormData({
      name: user.name,
      mobile: user.mobile,
      password: user.password,
      role: user.role,
    });
    setFormError('');
    setEditingUserId(user.id);
    setShowModal(true);
  };

  const validatePassword = (password: string) => passwordPattern.test(password);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormError('');

    if (!validatePassword(formData.password)) {
      setFormError('Password must be at least 8 characters long and include both letters and numbers.');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]') as User[];
    const normalizedExisting = resolveUsersAccess(storedUsers);

    if (!editingUserId) {
      if (normalizedExisting.some((user) => user.mobile === formData.mobile)) {
        setFormError('This mobile number is already registered.');
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        name: formData.name,
        mobile: formData.mobile,
        password: formData.password,
        role: formData.role,
        createdAt: new Date().toISOString(),
        allowedPages: getDefaultAllowedPages(formData.role),
      };

      const updatedUsers = resolveUsersAccess([...normalizedExisting, newUser]);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
      setShowModal(false);
      setFormData(emptyForm);
      alert('User created successfully.');
    } else {
      if (
        normalizedExisting.some(
          (user) => user.mobile === formData.mobile && user.id !== editingUserId,
        )
      ) {
        setFormError('This mobile number is already registered to another user.');
        return;
      }

      const updatedUsers = resolveUsersAccess(
        normalizedExisting.map((user) => {
          if (user.id !== editingUserId) {
            return user;
          }

          return {
            ...user,
            name: formData.name,
            mobile: formData.mobile,
            password: formData.password,
            role: formData.role,
            allowedPages: normalizeAllowedPages(formData.role, user.allowedPages),
          };
        }),
      );

      localStorage.setItem('users', JSON.stringify(updatedUsers));
      setUsers(updatedUsers);

      const updatedCurrentUser = updatedUsers.find((user) => user.id === editingUserId);
      if (currentUser && currentUser.id === editingUserId && updatedCurrentUser) {
        localStorage.setItem('currentUser', JSON.stringify(updatedCurrentUser));
        useAuthStore.setState({
          currentUser: updatedCurrentUser,
          isAuthenticated: true,
        });
      }

      setShowModal(false);
      setEditingUserId(null);
      setFormData(emptyForm);
      alert('User updated successfully.');
    }
  };

  const handleDelete = (userId: string) => {
    const targetUser = users.find((user) => user.id === userId);
    if (!targetUser) return;

    const confirmed = window.confirm(
      `Delete ${targetUser.name}? This action cannot be undone.`,
    );
    if (!confirmed) return;

    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]') as User[];
    const filteredUsers = storedUsers.filter((user) => user.id !== userId);
    const normalizedUsers = resolveUsersAccess(filteredUsers);

    localStorage.setItem('users', JSON.stringify(normalizedUsers));
    setUsers(normalizedUsers);

    if (currentUser && currentUser.id === userId) {
      alert('You deleted your own account. Logging out.');
      logout();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Users</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Manage user accounts</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white dark:bg-gray-900/60 rounded-xl shadow-sm hover:shadow-md transition p-6 border border-gray-100 dark:border-gray-800"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 ${
                  user.role === 'partner' ? 'bg-purple-100 dark:bg-purple-900' : 'bg-blue-100 dark:bg-blue-900'
                }`}>
                  {user.role === 'partner' ? (
                    <Shield className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                  ) : (
                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">{user.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user.mobile}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openEditModal(user)}
                  className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                  aria-label={`Edit ${user.name}`}
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="p-2 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition"
                  aria-label={`Delete ${user.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                user.role === 'partner'
                  ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                  : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
              }`}>
                {user.role === 'partner' ? 'Partner' : 'Manager'}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Joined {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {users.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No users created yet</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-gray-100 dark:border-gray-800"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {editingUserId ? 'Edit User' : 'Create User Account'}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {editingUserId
                    ? 'Update user details and access role'
                    : 'Provide credentials for the new user'}
                </p>
              </div>
            </div>

            {formError && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-900/40 dark:text-red-200">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Mobile Number
                </label>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={(event) => setFormData({ ...formData, mobile: event.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100"
                  placeholder="01XXXXXXXXX"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(event) => setFormData({ ...formData, password: event.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100"
                  minLength={8}
                  pattern="(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}"
                  placeholder="At least 8 characters"
                  required
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Must be at least 8 characters and include letters and numbers.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  User Role
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, role: 'manager' })}
                    className={`px-4 py-3 rounded-lg border-2 transition ${
                      formData.role === 'manager'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-200'
                        : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <Users className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-sm font-medium">Manager</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, role: 'partner' })}
                    className={`px-4 py-3 rounded-lg border-2 transition ${
                      formData.role === 'partner'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-200'
                        : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <Shield className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-sm font-medium">Partner</span>
                  </button>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingUserId(null);
                    setFormError('');
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
                >
                  {editingUserId ? 'Save Changes' : 'Create User'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
