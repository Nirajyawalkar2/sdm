import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScreenPopIntro from './components/ScreenPopIntro';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import AuthPage from './pages/AuthPage';
import OrdersPage from './pages/OrdersPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AdminPage from './pages/AdminPage';
import DealsPage from './pages/DealsPage';
import EsportsArenaPage from './pages/EsportsArenaPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <div className="relative min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-300 overflow-x-hidden">
              <ScreenPopIntro />
              {/* Futuristic Cyber-Grid & 4D Floating Plasma Background */}
              <div className="pointer-events-none fixed inset-0 z-0 bg-cyber-grid opacity-80 dark:opacity-100" />
              <div className="pointer-events-none fixed -top-32 -left-32 z-0 h-[480px] w-[480px] rounded-full bg-cyan-400/15 dark:bg-cyan-500/15 blur-[110px] animate-orb-slow" />
              <div className="pointer-events-none fixed top-1/3 -right-32 z-0 h-[520px] w-[520px] rounded-full bg-violet-500/15 dark:bg-violet-600/18 blur-[120px] animate-orb-reverse" />
              <div className="pointer-events-none fixed -bottom-32 left-1/3 z-0 h-[420px] w-[420px] rounded-full bg-indigo-500/10 dark:bg-indigo-600/15 blur-[110px] animate-orb-slow" />

              <div className="relative z-10 flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/shop" element={<ShopPage />} />
                    <Route path="/deals" element={<DealsPage />} />
                    <Route path="/esports" element={<EsportsArenaPage />} />
                    <Route path="/product/:slug" element={<ProductDetailPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/blogs" element={<BlogsPage />} />
                    <Route path="/blogs/:slug" element={<BlogDetailPage />} />
                    <Route path="/admin" element={<AdminPage />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </div>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
