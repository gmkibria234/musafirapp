import { useState, useEffect } from 'react';
import { useDataStore } from '../store/dataStore';
import { Plus, Users, Edit2, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PartnersPage() {
  const { partners, addPartner, updatePartner, deletePartner, loadData } = useDataStore();
  const [showModal, setShowModal] = useState(false);
  const [editingPartner, setEditingPartner] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    investmentAmount: '',
    sharePercentage: '',
  });

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingPartner) {
      updatePartner(editingPartner, {
        name: formData.name,
        mobile: formData.mobile,
        investmentAmount: parseFloat(formData.investmentAmount),
        sharePercentage: parseFloat(formData.sharePercentage),
      });
    } else {
      addPartner({
        name: formData.name,
        mobile: formData.mobile,
        investmentAmount: parseFloat(formData.investmentAmount),
        sharePercentage: parseFloat(formData.sharePercentage),
      });
    }
    
    setFormData({ name: '', mobile: '', investmentAmount: '', sharePercentage: '' });
    setEditingPartner(null);
    setShowModal(false);
  };

  const handleEdit = (id: string) => {
    const partner = partners.find(p => p.id === id);
    if (partner) {
      setFormData({
        name: partner.name,
        mobile: partner.mobile,
        investmentAmount: partner.investmentAmount.toString(),
        sharePercentage: partner.sharePercentage.toString(),
      });
      setEditingPartner(id);
      setShowModal(true);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this partner?')) {
      deletePartner(id);
    }
  };

  const totalInvestment = partners.reduce((sum, p) => sum + p.investmentAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Partners</h1>
          <p className="text-gray-600 mt-1">Manage business partners</p>
        </div>
        <button
          onClick={() => {
            setFormData({ name: '', mobile: '', investmentAmount: '', sharePercentage: '' });
            setEditingPartner(null);
            setShowModal(true);
          }}
          className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Partner
        </button>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm">Total Investment</p>
            <p className="text-4xl font-bold mt-1">৳{totalInvestment.toFixed(2)}</p>
            <p className="text-purple-100 text-sm mt-2">{partners.length} Active Partners</p>
          </div>
          <Users className="w-16 h-16 opacity-30" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {partners.map((partner, index) => (
          <motion.div
            key={partner.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{partner.name}</h3>
                <p className="text-sm text-gray-500">{partner.mobile}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(partner.id)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(partner.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Investment:</span>
                <span className="font-semibold text-indigo-600">৳{partner.investmentAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Share:</span>
                <span className="font-semibold text-green-600">{partner.sharePercentage}%</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {partners.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No partners added yet</p>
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
              {editingPartner ? 'Edit Partner' : 'Add New Partner'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mobile</label>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Investment Amount (৳)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.investmentAmount}
                  onChange={(e) => setFormData({ ...formData, investmentAmount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Share Percentage (%)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.sharePercentage}
                  onChange={(e) => setFormData({ ...formData, sharePercentage: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingPartner(null);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
                >
                  {editingPartner ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
