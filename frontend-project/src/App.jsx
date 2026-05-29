import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import CustomerForm from './components/CustomerForm';
import ProductForm from './components/ProductForm';
import SaleForm from './components/SaleForm';
import Reports from './components/Reports';

function App() {
  const [user, setUser] = useState(localStorage.getItem('username') || null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    if (token && username) {
      setUser(username);
    }
  }, []);

  if (!user) {
    return <Login onLogin={(u) => setUser(u)} />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Navbar username={user} onLogout={() => setUser(null)} />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<CustomerForm />} />
            <Route path="/products" element={<ProductForm />} />
            <Route path="/sales" element={<SaleForm />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
