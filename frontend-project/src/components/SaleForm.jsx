import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function SaleForm() {
  const [form, setForm] = useState({
    invoiceNumber: '',
    salesDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash',
    totalAmountPaid: '',
    customerNumber: '',
    productCode: ''
  });
  const [sales, setSales] = useState([]);
  const [message, setMessage] = useState('');
  const [editing, setEditing] = useState(null);

  useEffect(() => { fetchSales(); }, []);

  const fetchSales = async () => {
    try {
      const res = await api.get('/sales');
      setSales(res.data);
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
      const payload = { ...form, totalAmountPaid: Number(form.totalAmountPaid), salesDate: new Date(form.salesDate) };
      if (editing) {
        await api.put(`/sales/${editing}`, payload);
        setMessage({ type: 'success', text: 'Sale updated successfully!' });
        setEditing(null);
      } else {
        await api.post('/sales', payload);
        setMessage({ type: 'success', text: 'Sale recorded successfully!' });
      }
      setForm({ invoiceNumber: '', salesDate: new Date().toISOString().split('T')[0], paymentMethod: 'Cash', totalAmountPaid: '', customerNumber: '', productCode: '' });
      fetchSales();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error processing sale' });
    }
  };

  const handleEdit = (sale) => {
    setForm({
      invoiceNumber: sale.invoiceNumber,
      salesDate: new Date(sale.salesDate).toISOString().split('T')[0],
      paymentMethod: sale.paymentMethod,
      totalAmountPaid: sale.totalAmountPaid,
      customerNumber: sale.customerNumber,
      productCode: sale.productCode
    });
    setEditing(sale.invoiceNumber);
  };

  const handleDelete = async (invoiceNumber) => {
    if (!window.confirm('Are you sure you want to delete this sale?')) return;
    try {
      await api.delete(`/sales/${invoiceNumber}`);
      setMessage({ type: 'success', text: 'Sale deleted successfully!' });
      fetchSales();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error deleting sale' });
    }
  };

  const handleCancelEdit = () => {
    setEditing(null);
    setForm({ invoiceNumber: '', salesDate: new Date().toISOString().split('T')[0], paymentMethod: 'Cash', totalAmountPaid: '', customerNumber: '', productCode: '' });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">{editing ? 'Update Sale' : 'Record Sale'}</h2>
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
            <label className="block text-sm font-medium text-gray-700">Invoice Number</label>
            <input type="text" name="invoiceNumber" value={form.invoiceNumber} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required disabled={!!editing} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Sales Date</label>
            <input type="date" name="salesDate" value={form.salesDate} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Payment Method</label>
            <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required>
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="Mobile Money">Mobile Money</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Total Amount Paid (RWF)</label>
            <input type="number" name="totalAmountPaid" value={form.totalAmountPaid} onChange={handleChange} min="0" step="0.01"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Customer Number</label>
            <input type="text" name="customerNumber" value={form.customerNumber} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Product Code</label>
            <input type="text" name="productCode" value={form.productCode} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
        </div>
        <div className="flex space-x-3">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
            {editing ? 'Update Sale' : 'Record Sale'}
          </button>
          {editing && (
            <button type="button" onClick={handleCancelEdit} className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition font-medium">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Sales Records</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sales.map((s) => (
                <tr key={s._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{s.invoiceNumber}</td>
                  <td className="px-4 py-3 text-sm">{new Date(s.salesDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-sm">{s.paymentMethod}</td>
                  <td className="px-4 py-3 text-sm">{s.totalAmountPaid.toLocaleString()} RWF</td>
                  <td className="px-4 py-3 text-sm">{s.customerNumber}</td>
                  <td className="px-4 py-3 text-sm">{s.productCode}</td>
                  <td className="px-4 py-3 text-sm space-x-2">
                    <button onClick={() => handleEdit(s)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600 transition">Edit</button>
                    <button onClick={() => handleDelete(s.invoiceNumber)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 transition">Delete</button>
                  </td>
                </tr>
              ))}
              {sales.length === 0 && (
                <tr><td colSpan="7" className="px-4 py-3 text-sm text-gray-500 text-center">No sales recorded</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
