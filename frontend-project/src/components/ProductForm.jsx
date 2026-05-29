import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function ProductForm() {
  const [form, setForm] = useState({
    productCode: '',
    productName: '',
    quantitySold: '',
    unitPrice: ''
  });
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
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
      await api.post('/products', {
        ...form,
        quantitySold: Number(form.quantitySold),
        unitPrice: Number(form.unitPrice)
      });
      setMessage({ type: 'success', text: 'Product added successfully!' });
      setForm({ productCode: '', productName: '', quantitySold: '', unitPrice: '' });
      fetchProducts();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error adding product' });
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Register Product</h2>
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
            <label className="block text-sm font-medium text-gray-700">Product Code</label>
            <input type="text" name="productCode" value={form.productCode} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Product Name</label>
            <input type="text" name="productName" value={form.productName} onChange={handleChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Quantity Sold</label>
            <input type="number" name="quantitySold" value={form.quantitySold} onChange={handleChange} min="0"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Unit Price (RWF)</label>
            <input type="number" name="unitPrice" value={form.unitPrice} onChange={handleChange} min="0" step="0.01"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
          </div>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
          Add Product
        </button>
      </form>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Registered Products</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qty Sold</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{p.productCode}</td>
                  <td className="px-4 py-3 text-sm">{p.productName}</td>
                  <td className="px-4 py-3 text-sm">{p.quantitySold}</td>
                  <td className="px-4 py-3 text-sm">{p.unitPrice.toLocaleString()} RWF</td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan="4" className="px-4 py-3 text-sm text-gray-500 text-center">No products registered</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
