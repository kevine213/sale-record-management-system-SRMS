import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/reports/all');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <p className="text-sm text-gray-500 uppercase tracking-wide">Total Customers</p>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalCustomers}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <p className="text-sm text-gray-500 uppercase tracking-wide">Total Products</p>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalProducts}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
            <p className="text-sm text-gray-500 uppercase tracking-wide">Total Sales</p>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalSales}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
            <p className="text-sm text-gray-500 uppercase tracking-wide">Total Revenue</p>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalRevenue.toLocaleString()} RWF</p>
          </div>
        </div>
      )}
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Welcome to SalesPro Ltd SRMS</h3>
        <p className="text-gray-600">
          Use the navigation menu to manage customers, products, and sales records.
          Generate daily, weekly, and monthly reports from the Reports section.
        </p>
      </div>
    </div>
  );
}
