import { useState } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [reportData, setReportData] = useState(null);
  const [activePeriod, setActivePeriod] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchReport = async (period) => {
    setLoading(true);
    setActivePeriod(period);
    try {
      const res = await api.get(`/reports/${period}`);
      setReportData(res.data);
    } catch (err) {
      console.error(err);
      setReportData(null);
    } finally {
      setLoading(false);
    }
  };

  const periodLabel = { daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly' };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Sales Reports</h2>

      <div className="flex flex-wrap gap-3">
        {['daily', 'weekly', 'monthly'].map((period) => (
          <button
            key={period}
            onClick={() => fetchReport(period)}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              activePeriod === period
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
            }`}
          >
            {periodLabel[period]} Report
          </button>
        ))}
      </div>

      {loading && <p className="text-gray-500">Loading report...</p>}

      {reportData && !loading && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <p className="text-sm text-gray-500 uppercase tracking-wide">{reportData.period} Revenue</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{reportData.totalRevenue.toLocaleString()} RWF</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <p className="text-sm text-gray-500 uppercase tracking-wide">Transactions</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{reportData.totalTransactions}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
              <p className="text-sm text-gray-500 uppercase tracking-wide">{reportData.period} Period</p>
              <p className="text-2xl font-bold text-gray-800 mt-1 capitalize">{reportData.period}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-800 mb-4">{reportData.period} Sales Transactions</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice#</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {reportData.sales.map((s) => (
                    <tr key={s._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{s.invoiceNumber}</td>
                      <td className="px-4 py-3 text-sm">{new Date(s.salesDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3 text-sm">{s.paymentMethod}</td>
                      <td className="px-4 py-3 text-sm">{s.totalAmountPaid.toLocaleString()} RWF</td>
                      <td className="px-4 py-3 text-sm">{s.customerNumber}</td>
                      <td className="px-4 py-3 text-sm">{s.productCode}</td>
                    </tr>
                  ))}
                  {reportData.sales.length === 0 && (
                    <tr><td colSpan="6" className="px-4 py-3 text-sm text-gray-500 text-center">No sales in this period</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {!reportData && !loading && (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-gray-500">Select a report period above to view sales data</p>
        </div>
      )}
    </div>
  );
}
