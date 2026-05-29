import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function CustomerForm() {
  const [form, setForm] = useState({
    customerNumber: '',
    firstName: '',
    lastName: '',
    telephone: '',
    address: ''
  });
  const [customers, setCustomers] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/customers');
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/customers', form);
      setMessage({ type: 'success', text: 'Customer added successfully!' });
      setForm({ customerNumber: '', firstName: '', lastName: '', telephone: '', address: '' });
      fetchCustomers();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error adding customer' });
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Register Customer</h2>
      {message && (
        <div className={`px-4 py-3 rounded ${
          message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-400' : 'bg-red-100 text-red-700 border border-red-400'
        }`}>
          {message.text}
        </div>
      )}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Customer Number</label>
            <input type="text" name="customerNumber" value={form.customerNumber} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">First Name</label>
            <input type="text" name="firstName" value={form.firstName} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Last Name</label>
            <input type="text" name="lastName" value={form.lastName} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Telephone</label>
            <input type="text" name="telephone" value={form.telephone} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <textarea name="address" value={form.address} onChange={handleChange} rows="2"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
          Add Customer
        </button>
      </form>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Registered Customers</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Number</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telephone</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customers.map((c) => (
                <tr key={c._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{c.customerNumber}</td>
                  <td className="px-4 py-3 text-sm">{c.firstName} {c.lastName}</td>
                  <td className="px-4 py-3 text-sm">{c.telephone}</td>
                  <td className="px-4 py-3 text-sm">{c.address}</td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr><td colSpan="4" className="px-4 py-3 text-sm text-gray-500 text-center">No customers registered</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
