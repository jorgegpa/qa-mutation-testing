import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ResetPassword } from './pages/ResetPassword';
import { Profile } from './pages/Profile';
import { Shop } from './pages/Shop';
import { Cart } from './pages/Cart';
import { Receipt } from './pages/Receipt';
import { ShoppingCart, User, LogOut } from 'lucide-react';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAppContext();
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const Navigation = () => {
  const { user, setUser, cart } = useAppContext();
  if (!user) return null;

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <div className="flex gap-4">
        <Link to="/profile" className="flex items-center gap-2"><User size={20}/> Profile</Link>
        <Link to="/shop" className="flex items-center gap-2">Shop</Link>
      </div>
      <div className="flex gap-4">
        <Link to="/cart" className="flex items-center gap-2">
          <ShoppingCart size={20} /> Cart ({cart.reduce((a, b) => a + b.quantity, 0)})
        </Link>
        <button onClick={() => setUser(null)} className="flex items-center gap-2"><LogOut size={20}/> Logout</button>
      </div>
    </nav>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navigation />
        <div className="p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/profile" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/receipt/:orderId" element={<ProtectedRoute><Receipt /></ProtectedRoute>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
