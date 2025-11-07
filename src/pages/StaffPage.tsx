import { useState, useEffect } from 'react';
import { useDataStore } from '../store/dataStore';
import { useAuthStore } from '../store/authStore';
import { Plus, UserCog, Edit2, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

export default function StaffPage() {
  const { staffs, addStaff, updateStaff, deleteStaff, loadData } = useDataStore();
  const currentUser = useAuthStore(state => state.currentUser);
  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    position: '',
    salary: '',
    joinedDate: format(new Date(), 'yyyy-MM-dd'),
  });

  const isManager = currentUser?.role === 'manager';

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingStaff) {
      updateStaff(editingStaff, {
        name: formData.name,
        mobile: formData.mobile,
        position: formData.position,
        salary: parseFloat(formData.salary),
        joinedDate: formData.joinedDate,
      });
    } else {
      addStaff({
        name: formData.name,
        mobile: formData.mobile,
        position: formData.position,
        salary: parseFloat(formData.salary),
        joinedDate: formData.joinedDate,
      });
    }
    
    setFormData({
      name: '',
      mobile: '',
      position: '',
      salary: '',
      joinedDate: format(new Date(), 'yyyy-MM-dd'),
    });
    setEditingStaff(null);
    setShowModal(false);
  };

  const handleEdit = (id: string) => {
    const staff = staffs.find(s => s.id === id);
    if (staff) {
      setFormData({
        name: staff.name,
        mobile: staff.mobile,
        position: staff.position,
        salary: staff.salary.toString(),
        joinedDate: staff.joinedDate,
      });
      setEditingStaff(id);
      setShowModal(true);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      deleteStaff(id);
    }
  };

  const totalSalary = staffs.reduce((sum, s) => sum + s.salary, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Staff</h1>
          <p className="text-gray-600 mt-1">Manage restaurant staff</p>
        </div>
        {!isManager && (
          <button
            onClick={() => {
              setFormData({
                name: '',
                mobile: '',
                position: '',
                salary: '',
                joinedDate: format(new Date(), 'yyyy-MM-dd'),
              });
              setEditingStaff(null);
              setShowModal(true);
            }}
            className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Staff
          </button>
        )}
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Total Monthly Salary</p>
            <p className="text-4xl font-bold mt-1">৳{totalSalary.toFixed(2)}</p>
            <p className="text-blue-100 text-sm mt-2">{staffs.length} Staff Members</p>
          </div>
          <UserCog className="w-16 h-16 opacity-30" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staffs.map((staff, index) => (
          <motion.div
            key={staff.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{staff.name}</h3>
                <p className="text-sm text-gray-500">{staff.mobile}</p>
                <p className="text-sm text-indigo-600 mt-1">{staff.position}</p>
              </div>
              {!isManager && (
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(staff.id)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(staff.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Salary:</span>
                <span className="font-semibold text-blue-600">৳{staff.salary.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Joined:</span>
                <span className="text-sm text-gray-700">
                  {format(new Date(staff.joinedDate), 'MMM dd, yyyy')}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {staffs.length === 0 && (
        <div className="text-center py-12">
          <UserCog className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No staff members added yet</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
          >
            <h2 className="text-2xl font-bold mb-6">
              {editingStaff ? 'Edit Staff' : 'Add New Staff'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mobile</label>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Salary (৳)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Joined Date</label>
                <input
                  type="date"
                  value={formData.joinedDate}
                  onChange={(e) => setFormData({ ...formData, joinedDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingStaff(null);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                >
                  {editingStaff ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
