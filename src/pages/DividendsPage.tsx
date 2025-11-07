import { useState, useEffect } from 'react';
import { useDataStore } from '../store/dataStore';
import { useAuthStore } from '../store/authStore';
import { Plus, Wallet, TrendingUp, Trash2 } from 'lucide-react';
import { format, parseISO, isWithinInterval } from 'date-fns';
import { motion } from 'framer-motion';
import DateRangeFilter from '../components/DateRangeFilter';

export default function DividendsPage() {
  const { dividends, partners, addDividend, addExpense, deleteDividendsByDate, loadData } = useDataStore();
  const currentUser = useAuthStore(state => state.currentUser);
  const [showModal, setShowModal] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    totalAmount: '',
  });
  const [distributionPreview, setDistributionPreview] = useState<Array<{
    partnerId: string;
    partnerName: string;
    percentage: number;
    amount: number;
  }>>([]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const getFilteredDividends = () => {
    if (!startDate || !endDate) {
      return dividends;
    }

    const start = parseISO(startDate);
    const end = parseISO(endDate);

    return dividends.filter(dividend => {
      const dividendDate = parseISO(dividend.date);
      return isWithinInterval(dividendDate, { start, end });
    });
  };

  const filteredDividends = getFilteredDividends();

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
  };

  useEffect(() => {
    // Calculate distribution preview when total amount changes
    if (formData.totalAmount && parseFloat(formData.totalAmount) > 0) {
      const total = parseFloat(formData.totalAmount);
      const preview = partners.map(partner => ({
        partnerId: partner.id,
        partnerName: partner.name,
        percentage: partner.sharePercentage,
        amount: (total * partner.sharePercentage) / 100,
      }));
      setDistributionPreview(preview);
    } else {
      setDistributionPreview([]);
    }
  }, [formData.totalAmount, partners]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const total = parseFloat(formData.totalAmount);
    if (total <= 0 || distributionPreview.length === 0) return;
    
    // Add dividend for each partner
    distributionPreview.forEach(dist => {
      addDividend({
        date: formData.date,
        partnerId: dist.partnerId,
        partnerName: dist.partnerName,
        amount: dist.amount,
        createdBy: currentUser?.name || '',
      });
    });

    // Add expense entry for the total dividend amount
    addExpense({
      date: formData.date,
      amount: total,
      description: `Dividend Distribution (${partners.length} partners)`,
      createdBy: currentUser?.name || '',
    });
    
    setFormData({
      date: format(new Date(), 'yyyy-MM-dd'),
      totalAmount: '',
    });
    setDistributionPreview([]);
    setShowModal(false);
  };

  const totalDividends = filteredDividends.reduce((sum, div) => sum + div.amount, 0);

  const handleDeleteByDate = (date: string) => {
    if (window.confirm('Delete all dividend entries for this date?')) {
      deleteDividendsByDate(date);
    }
  };

  // Group dividends by date to show distribution batches
  const dividendsByDate = filteredDividends.reduce((acc, dividend) => {
    if (!acc[dividend.date]) {
      acc[dividend.date] = [];
    }
    acc[dividend.date].push(dividend);
    return acc;
  }, {} as Record<string, typeof dividends>);

  const sortedDates = Object.keys(dividendsByDate).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dividend Distribution</h1>
          <p className="text-gray-600 mt-1">Distribute dividends to all partners automatically</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
        >
          <Plus className="w-5 h-5 mr-2" />
          Distribute Dividend
        </button>
      </div>

      <DateRangeFilter
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onReset={handleReset}
      />

      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-100 text-sm">Total Dividends Distributed</p>
            <p className="text-4xl font-bold mt-1">৳{totalDividends.toFixed(2)}</p>
          </div>
          <Wallet className="w-16 h-16 opacity-30" />
        </div>
      </div>

      {/* Distribution History */}
      <div className="space-y-4">
        {sortedDates.map((date, dateIndex) => {
          const dateDividends = dividendsByDate[date];
          const dateTotal = dateDividends.reduce((sum, div) => sum + div.amount, 0);
          
          return (
            <motion.div
              key={date}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dateIndex * 0.1 }}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-emerald-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Distribution Date</p>
                    <p className="text-lg font-semibold text-gray-800">
                      {format(new Date(date), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Distributed</p>
                      <p className="text-2xl font-bold text-emerald-600">৳{dateTotal.toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteByDate(date)}
                      className="flex items-center px-3 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Partner</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Share %</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Distributed By</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {dateDividends.map((dividend) => {
                      const partner = partners.find(p => p.id === dividend.partnerId);
                      return (
                        <tr key={dividend.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">{dividend.partnerName}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {partner?.sharePercentage || 0}%
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-emerald-600">
                            ৳{dividend.amount.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {dividend.createdBy}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredDividends.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Wallet className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">{startDate && endDate ? 'No dividend distributions in selected period' : 'No dividends distributed yet'}</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold mb-6">Distribute Dividend to All Partners</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total Amount (৳)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.totalAmount}
                    onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    placeholder="Enter total dividend amount"
                    required
                  />
                </div>
              </div>

              {/* Distribution Preview */}
              {distributionPreview.length > 0 && (
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-200">
                  <div className="flex items-center mb-3">
                    <TrendingUp className="w-5 h-5 text-emerald-600 mr-2" />
                    <h3 className="font-semibold text-gray-800">Distribution Preview</h3>
                  </div>
                  <div className="space-y-2">
                    {distributionPreview.map((dist) => (
                      <div key={dist.partnerId} className="flex items-center justify-between bg-white px-4 py-2 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                            <span className="text-emerald-700 font-semibold text-sm">
                              {dist.percentage}%
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{dist.partnerName}</p>
                            <p className="text-xs text-gray-500">{dist.percentage}% share</p>
                          </div>
                        </div>
                        <p className="text-lg font-bold text-emerald-600">
                          ৳{dist.amount.toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-emerald-200">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-700">Total Distribution:</span>
                      <span className="text-xl font-bold text-emerald-700">
                        ৳{parseFloat(formData.totalAmount).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      This amount will also be recorded as an expense
                    </p>
                  </div>
                </div>
              )}

              {partners.length === 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 text-sm">
                    No partners available. Please add partners first to distribute dividends.
                  </p>
                </div>
              )}
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setDistributionPreview([]);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={partners.length === 0 || !formData.totalAmount}
                  className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Distribute to All Partners
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
