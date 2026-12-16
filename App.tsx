
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Plus, Minus, Trash2, ArrowRight, Instagram, Twitter, Youtube, MapPin, Building2, Mail, Phone, HelpCircle, ShieldCheck, FileText, Info, Truck, RotateCcw, CreditCard, Copyright, Lock, Hash, Copy, Check } from 'lucide-react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import FAQ from './pages/FAQ';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Contact from './pages/Contact';
import AboutUs from './pages/AboutUs';
import BillingTerms from './pages/BillingTerms';
import ContactInfo from './pages/ContactInfo';
import CopyrightPolicy from './pages/CopyrightPolicy';
import DoNotSell from './pages/DoNotSell';
import RefundPolicy from './pages/RefundPolicy';
import ShippingPolicy from './pages/ShippingPolicy';
import Checkout from './pages/Checkout';
import NumberGenerator from './pages/NumberGenerator';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Logo = ({ light = false }: { light?: boolean }) => (
  <span className={`text-xl font-medium tracking-[0.25em] uppercase ${light ? 'text-white' : 'text-slate-900'}`}>
    Planorum<sup className="text-[10px] ml-0.5 font-normal tracking-normal">®</sup>
  </span>
);

const Header = ({ cartCount, onOpenCart }: { cartCount: number, onOpenCart: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop All', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center transition-opacity hover:opacity-80">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.path ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-5">
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-slate-700 hover:text-indigo-600 transition-colors"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-indigo-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2 text-slate-700">
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
};

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQty, 
  onRemove 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[]; 
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}) => {
  const navigate = useNavigate();
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <aside className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Your Cart</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="bg-slate-50 p-6 rounded-full">
                  <ShoppingBag size={48} className="text-slate-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Your cart is empty</h3>
                  <p className="text-slate-500 text-sm mt-1">Explore our premium desk mats.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-all"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex space-x-4">
                  <div className="w-24 h-24 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="font-semibold text-slate-900">{item.name}</h4>
                      <p className="font-bold text-indigo-600">${item.price}</p>
                    </div>
                    <p className="text-sm text-slate-500 mb-3">{item.category}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg overflow-hidden">
                        <button 
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="p-1.5 hover:bg-slate-50 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="p-1.5 hover:bg-slate-50 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 border-t bg-slate-50 space-y-4">
              <div className="flex justify-between text-lg font-bold text-slate-900">
                <span>Subtotal</span>
                <span>${total}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all transform active:scale-[0.98] shadow-lg shadow-indigo-200"
              >
                Checkout Now
              </button>
              <p className="text-center text-xs text-slate-400">Shipping and taxes calculated at checkout</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header cartCount={cart.reduce((a, b) => a + b.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} />
        
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList onAddToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/billing-terms" element={<BillingTerms />} />
            <Route path="/contact-information" element={<ContactInfo />} />
            <Route path="/copyright-policy" element={<CopyrightPolicy />} />
            <Route path="/do-not-sell" element={<DoNotSell />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/checkout" element={<Checkout cartItems={cart} total={cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)} />} />
            <Route path="/number-generator" element={<NumberGenerator />} />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Column 1: Brand */}
            <div className="space-y-6">
              <Logo light />
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                Crafting the world's most sophisticated desk surfaces. Designed for professionals who value both performance and aesthetic excellence.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/planorum/" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-colors"><Instagram size={18} /></a>
                <a href="https://x.com/Planorum_" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-colors"><Twitter size={18} /></a>
                <a href="https://www.youtube.com/@Planorum" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-colors"><Youtube size={18} /></a>
              </div>
            </div>
            
            {/* Column 2: Company */}
            <div>
              <h3 className="font-bold mb-6 text-slate-100 uppercase text-xs tracking-widest">Company</h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><Link to="/about" className="hover:text-white transition-colors flex items-center space-x-2"><Info size={14} /><span>About Us</span></Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors flex items-center space-x-2"><ShoppingBag size={14} /><span>Shop Collection</span></Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors flex items-center space-x-2"><HelpCircle size={14} /><span>FAQ</span></Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors flex items-center space-x-2"><Mail size={14} /><span>Contact Us</span></Link></li>
              </ul>
            </div>

            {/* Column 3: Tools & Legal */}
            <div>
              <h3 className="font-bold mb-6 text-slate-100 uppercase text-xs tracking-widest">Tools & Legal</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link to="/terms" className="hover:text-white transition-colors flex items-center space-x-2"><FileText size={14} /><span>Terms of Service</span></Link></li>
                <li><Link to="/privacy" className="hover:text-white transition-colors flex items-center space-x-2"><ShieldCheck size={14} /><span>Privacy Policy</span></Link></li>
                <li><Link to="/shipping-policy" className="hover:text-white transition-colors flex items-center space-x-2"><Truck size={14} /><span>Shipping Policy</span></Link></li>
                <li><Link to="/refund-policy" className="hover:text-white transition-colors flex items-center space-x-2"><RotateCcw size={14} /><span>Refund Policy</span></Link></li>
              </ul>
            </div>

            {/* Column 4: Contact Information */}
            <div>
              <h3 className="font-bold mb-6 text-slate-100 uppercase text-xs tracking-widest">Connect</h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start space-x-3">
                  <MapPin size={16} className="text-indigo-400 mt-1 flex-shrink-0" />
                  <span>7777 FOREST LN STE C-A94<br/>DALLAS, TX 75230</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail size={16} className="text-indigo-400 flex-shrink-0" />
                  <a href="mailto:contact@planorum.com" className="hover:text-white transition-colors">contact@planorum.com</a>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone size={16} className="text-indigo-400 flex-shrink-0" />
                  <a href="tel:+15056449212" className="hover:text-white transition-colors">+1 (505) 644-9212</a>
                </li>
                <li>
                  <Link to="/contact-information" className="text-indigo-400 hover:text-indigo-300 font-medium text-xs underline underline-offset-4">
                    Full Contact Information
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest">
            <p>© 2026 PLANORUM LLC. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/do-not-sell" className="hover:text-white transition-colors">Cookie Prefs</Link>
            </div>
          </div>
        </footer>

        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cart}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
        />
      </div>
    </Router>
  );
};

export default App;
