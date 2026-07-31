// src/pages/edgelinks/EdgeLinksUnlimited.tsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  isVoucherAvailable, 
  getAvailableVoucher,
  assignVoucherToUser
} from '@/features/edgelinks/services/voucherService';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Wifi, 
  Battery, 
  Sun, 
  Sparkles,
  CheckCircle,
  Clock,
  Calendar,
  TrendingUp,
  Home,
  Users,
  Crown,
  AlertCircle,
  Package,
  Truck,
  X,
  Loader2,
  ShoppingCart
} from 'lucide-react';

const FLUTTERWAVE_PUBLIC_KEY = 'FLWPUBK_TEST-87e13d6992202eb0b5f37230ae46a4e9-X';

// Monthly Subscription Plans
const SUBSCRIPTION_PLANS = [
  { id: 'ultra', name: 'ULTRA', speed: '20–100 Mbps', price: 20000, durationDays: 30, devices: 4 },
  { id: 'premium', name: 'PREMIUM', speed: '10–20 Mbps', price: 15000, durationDays: 30, devices: 3 },
  { id: 'standard', name: 'STANDARD', speed: '5–10 Mbps', price: 12000, durationDays: 30, devices: 2 },
  { id: 'basic', name: 'BASIC', speed: '1–5 Mbps', price: 10000, durationDays: 30, devices: 1 }
];

// Duration-based Voucher Plans
const DURATION_PLANS = [
  { id: 'weekly', name: 'Weekly Plan', duration: '7 days', price: 5000, devices: 3 },
  { id: 'monthly', name: 'Monthly Plan', duration: '30 days', price: 15000, devices: 5 }
];

// Hourly Plans
const HOURLY_PLANS = [
  { id: '10hour', name: '10 Hours', hours: 10, price: 1000 },
  { id: '20hour', name: '20 Hours', hours: 20, price: 2000 },
  { id: '30hour', name: '30 Hours', hours: 30, price: 3000 },
  { id: '40hour', name: '40 Hours', hours: 40, price: 4000 },
  { id: '50hour', name: '50 Hours', hours: 50, price: 5000 },
  { id: '60hour', name: '60 Hours', hours: 60, price: 6000 },
  { id: '70hour', name: '70 Hours', hours: 70, price: 7000 },
  { id: '80hour', name: '80 Hours', hours: 80, price: 8000 },
  { id: '90hour', name: '90 Hours', hours: 90, price: 9000 },
  { id: '100hour', name: '100 Hours', hours: 100, price: 10000 },
  { id: '120hour', name: '120 Hours', hours: 120, price: 12000 },
  { id: '140hour', name: '140 Hours', hours: 140, price: 14000 },
  { id: '160hour', name: '160 Hours', hours: 160, price: 16000 },
  { id: '180hour', name: '180 Hours', hours: 180, price: 18000 },
  { id: '200hour', name: '200 Hours', hours: 200, price: 20000 }
];

// Power Bank Inventory
const POWER_BANKS = [
  { id: '5000mah', name: '5,000 mAh', price: 300, deposit: 2000, available: true },
  { id: '10000mah', name: '10,000 mAh', price: 500, deposit: 3000, available: true },
  { id: '20000mah', name: '20,000 mAh', price: 1000, deposit: 5000, available: true }
];

// Solar Generator Inventory
const SOLAR_GENERATORS = [
  { id: '1000wh', name: '1,000 Wh', dailyPrice: 3000, weeklyPrice: 15000, deposit: 50000, available: true },
  { id: '2000wh', name: '2,000 Wh', dailyPrice: 5000, weeklyPrice: 25000, deposit: 80000, available: true }
];

type CartItemType = 'subscription' | 'duration_voucher' | 'hourly_voucher' | 'powerbank' | 'solar';
interface CartItem { type: CartItemType; id: string; name: string; price: number; details: any; }

export default function EdgeLinksUnlimited() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [availability, setAvailability] = useState<Record<string, { available: boolean; count: number }>>({});
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedRental, setSelectedRental] = useState<any>(null);
  const [bookingDetails, setBookingDetails] = useState({ deliveryAddress: '', deliveryDate: '', rentalPeriod: 'daily' as 'daily' | 'weekly' });
  const [addedMessage, setAddedMessage] = useState<{ show: boolean; text: string }>({ show: false, text: '' });
  
  // Fallback: Check localStorage for user data
  const [localUser, setLocalUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('edgeLinksUser');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setLocalUser(parsed);
        console.log('📦 Retrieved user from localStorage:', parsed.email);
      } catch (e) {}
    }
  }, []);

  // Use either auth user or localStorage user
  const effectiveUser = user || localUser;
  const isLoggedIn = !!effectiveUser;
  const userEmail = effectiveUser?.email || effectiveUser?.userData?.email;
  const userId = effectiveUser?.uid || effectiveUser?.userData?.uid;

  console.log('🔐 Auth State - loading:', authLoading, 'user:', user?.email, 'localUser:', localUser?.email, 'isLoggedIn:', isLoggedIn);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('edgelinks_cart');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch (e) {}
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('edgelinks_cart', JSON.stringify(cart));
  }, [cart]);

  // Check voucher availability
  useEffect(() => {
    const checkAvailability = async () => {
      const results: Record<string, { available: boolean; count: number }> = {};
      for (const plan of DURATION_PLANS) {
        results[plan.id] = await isVoucherAvailable(plan.id);
      }
      for (const plan of HOURLY_PLANS) {
        results[plan.id] = await isVoucherAvailable(plan.id);
      }
      setAvailability(results);
    };
    checkAvailability();
  }, []);

  const showAddedNotification = (itemName: string) => {
    setAddedMessage({ show: true, text: `✓ Added: ${itemName}` });
    setTimeout(() => setAddedMessage({ show: false, text: '' }), 2000);
  };

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
    setShowCart(true);
    showAddedNotification(item.name);
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSubscription = (plan: typeof SUBSCRIPTION_PLANS[0]) => {
    if (!isLoggedIn) { 
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/login'); 
      return; 
    }
    addToCart({
      type: 'subscription',
      id: plan.id,
      name: `${plan.name} - ${plan.speed} (Monthly)`,
      price: plan.price,
      details: plan
    });
  };

  const handleDurationVoucher = (plan: typeof DURATION_PLANS[0]) => {
    if (!isLoggedIn) { 
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/login'); 
      return; 
    }
    if (!availability[plan.id]?.available) { 
      alert(`No ${plan.name} vouchers available.`);
      return; 
    }
    addToCart({
      type: 'duration_voucher',
      id: plan.id,
      name: `${plan.name} (${plan.duration})`,
      price: plan.price,
      details: plan
    });
  };

  const handleHourlyVoucher = (plan: typeof HOURLY_PLANS[0]) => {
    if (!isLoggedIn) { 
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/login'); 
      return; 
    }
    if (!availability[plan.id]?.available) { 
      alert(`No ${plan.name} vouchers available.`);
      return; 
    }
    addToCart({
      type: 'hourly_voucher',
      id: plan.id,
      name: `${plan.name}`,
      price: plan.price,
      details: plan
    });
  };

  const handlePowerBankRental = (bank: typeof POWER_BANKS[0]) => {
    if (!isLoggedIn) { 
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/login'); 
      return; 
    }
    if (!bank.available) { alert('Power bank currently unavailable.'); return; }
    setSelectedRental({ type: 'powerbank', item: bank });
    setShowBookingForm(true);
  };

  const handleSolarRental = (solar: typeof SOLAR_GENERATORS[0]) => {
    if (!isLoggedIn) { 
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/login'); 
      return; 
    }
    if (!solar.available) { alert('Solar generator currently unavailable.'); return; }
    setSelectedRental({ type: 'solar', item: solar });
    setShowBookingForm(true);
  };

  const confirmRentalBooking = () => {
    if (!bookingDetails.deliveryAddress || !bookingDetails.deliveryDate) { 
      alert('Please fill in delivery address and date'); 
      return; 
    }
    let price = 0, itemName = '';
    if (selectedRental?.type === 'powerbank') {
      price = selectedRental.item.price;
      itemName = `${selectedRental.item.name} Power Bank (+₦${selectedRental.item.deposit} deposit)`;
    } else {
      price = bookingDetails.rentalPeriod === 'daily' ? selectedRental.item.dailyPrice : selectedRental.item.weeklyPrice;
      itemName = `${selectedRental.item.name} Solar Generator (${bookingDetails.rentalPeriod}) (+₦${selectedRental.item.deposit} deposit)`;
    }
    addToCart({ type: selectedRental.type, id: selectedRental.item.id, name: itemName, price, details: { ...selectedRental.item, ...bookingDetails } });
    setShowBookingForm(false);
    setSelectedRental(null);
    setBookingDetails({ deliveryAddress: '', deliveryDate: '', rentalPeriod: 'daily' });
  };

  // Direct Flutterwave payment without the hook
  const processPayment = () => {
    if (cart.length === 0) { 
      alert('Your cart is empty.'); 
      return; 
    }
    
    if (!isLoggedIn || !userId) { 
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/login'); 
      return; 
    }

    setLoading(true);

    const currentUserEmail = userEmail || 'customer@edgelinks.com';
    const currentUserName = currentUserEmail.split('@')[0];

    // Store pending cart for after payment
    localStorage.setItem('pendingCart', JSON.stringify(cart));
    localStorage.setItem('pendingUserId', userId);
    localStorage.setItem('pendingUserEmail', currentUserEmail);
    localStorage.setItem('pendingUserName', currentUserName);

    const config = {
      public_key: FLUTTERWAVE_PUBLIC_KEY,
      tx_ref: `EL-${Date.now()}`,
      amount: cartTotal,
      currency: 'NGN',
      payment_options: 'card,ussd,banktransfer',
      customer: { 
        email: currentUserEmail, 
        phone_number: '08000000000', 
        name: currentUserName 
      },
      customizations: { 
        title: 'EdgeLinks Unlimited', 
        description: `Payment for ${cart.length} item(s) - ₦${cartTotal.toLocaleString()}`, 
        logo: '' 
      },
      callback: async (response: any) => {
        console.log('Payment callback:', response);
        if (response.status === 'successful') {
          // Process vouchers after successful payment
          const storedCart = JSON.parse(localStorage.getItem('pendingCart') || '[]');
          for (const item of storedCart) {
            if (item.type === 'duration_voucher' || item.type === 'hourly_voucher') {
              const voucher = await getAvailableVoucher(item.id);
              if (voucher) {
                await assignVoucherToUser(
                  voucher.id,
                  userId,
                  currentUserEmail,
                  currentUserName,
                  'user',
                  response.transaction_id
                );
              }
            }
          }
          localStorage.removeItem('pendingCart');
          localStorage.removeItem('edgelinks_cart');
          setCart([]);
          setShowCart(false);
          alert('✅ Payment successful! Vouchers have been sent to your email.');
          navigate('/dashboard/user');
        } else {
          alert('Payment failed or was cancelled.');
        }
        setLoading(false);
      },
      onclose: () => {
        console.log('Payment modal closed');
        setLoading(false);
      },
    };

    // Check if Flutterwave is loaded
    if (typeof window.FlutterwaveCheckout !== 'undefined') {
      window.FlutterwaveCheckout(config);
    } else {
      // Load Flutterwave script dynamically
      const script = document.createElement('script');
      script.src = 'https://checkout.flutterwave.com/v3.js';
      script.onload = () => {
        window.FlutterwaveCheckout(config);
      };
      script.onerror = () => {
        alert('Failed to load payment gateway. Please try again.');
        setLoading(false);
      };
      document.body.appendChild(script);
    }
  };

  // Add TypeScript declaration for window
  declare global {
    interface Window {
      FlutterwaveCheckout: any;
    }
  }

  // Show loading while auth initializes
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white flex items-center justify-center">
        <div className="text-center"><Loader2 className="w-12 h-12 animate-spin text-gold-500 mx-auto mb-4" /><p>Loading...</p></div>
      </div>
    );
  }

  // Show login prompt if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
        <Navbar />
        <div className="pt-40 text-center">
          <div className="max-w-md mx-auto bg-slate-900 rounded-2xl p-8 border border-slate-800">
            <Wifi className="w-16 h-16 text-gold-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Login Required</h1>
            <p className="text-gray-400 mb-6">Please login to purchase EdgeLinks vouchers.</p>
            <Button onClick={() => navigate('/login')} className="bg-gold-500 text-slate-900 font-bold px-8 py-3">Login Now</Button>
          </div>
        </div>
      </div>
    );
  }

  const getIconColor = (index: number) => {
    const colors = ['from-gold-500 to-amber-600', 'from-blue-500 to-blue-600', 'from-emerald-500 to-emerald-600', 'from-purple-500 to-purple-600'];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />
      
      {/* Debug info */}
      <div className="fixed bottom-2 left-2 z-50 bg-black/80 text-white text-xs px-2 py-1 rounded">
        User: {userEmail || 'Unknown'} | Cart: {cart.length}
      </div>
      
      {addedMessage.show && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-500 text-white px-4 py-2 rounded-lg shadow-lg">{addedMessage.text}</div>
      )}

      <div className="relative pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gold-500/20 rounded-full px-4 py-1.5 mb-6 border border-gold-500/30">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span className="text-gold-500 text-sm font-medium">Service with Aura</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">EdgeLinks <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">Unlimited</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Affordable. Unlimited. Reliable. Accessible.</p>
        </div>
      </div>

      {/* Floating Cart Button */}
      <div className="fixed top-20 right-4 z-50">
        <button onClick={() => setShowCart(true)} className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          Cart
          {cart.length > 0 && <span className="bg-slate-900 text-gold-500 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">{cart.length}</span>}
        </button>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl max-w-md w-full max-h-[80vh] overflow-auto border border-slate-800">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center sticky top-0 bg-slate-900">
              <h2 className="text-xl font-bold text-white">Your Cart ({cart.length})</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-8"><Package className="w-12 h-12 text-gray-600 mx-auto mb-3" /><p className="text-gray-400">Your cart is empty</p></div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-slate-800 rounded-lg">
                    <div className="flex-1"><p className="text-white font-medium text-sm">{item.name}</p><p className="text-sm text-gold-500">₦{item.price.toLocaleString()}</p></div>
                    <button onClick={() => removeFromCart(idx)} className="text-red-500 hover:text-red-400 text-sm ml-2">Remove</button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-4 border-t border-slate-800 sticky bottom-0 bg-slate-900">
                <div className="flex justify-between mb-4"><span className="text-white font-bold">Total:</span><span className="text-gold-500 font-bold text-xl">₦{cartTotal.toLocaleString()}</span></div>
                <button onClick={processPayment} disabled={loading} className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold py-3 rounded-lg disabled:opacity-50">
                  {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : `Proceed to Payment - ₦${cartTotal.toLocaleString()}`}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <Tabs defaultValue="subscriptions" className="w-full">
          <TabsList className="bg-slate-900/50 border border-slate-800 p-1 rounded-xl flex flex-wrap h-auto gap-1 justify-center mb-8">
            <TabsTrigger value="subscriptions" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2"><Wifi className="w-4 h-4 mr-2" /> Monthly Plans</TabsTrigger>
            <TabsTrigger value="vouchers" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2"><Calendar className="w-4 h-4 mr-2" /> Weekly/Monthly</TabsTrigger>
            <TabsTrigger value="hourly" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2"><Clock className="w-4 h-4 mr-2" /> Hourly Plans</TabsTrigger>
            <TabsTrigger value="powerbank" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2"><Battery className="w-4 h-4 mr-2" /> Power Banks</TabsTrigger>
            <TabsTrigger value="solar" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2"><Sun className="w-4 h-4 mr-2" /> Solar Rentals</TabsTrigger>
          </TabsList>

          {/* Monthly Subscriptions */}
          <TabsContent value="subscriptions" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SUBSCRIPTION_PLANS.map((plan, idx) => (
                <Card key={plan.id} className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 hover:border-gold-500/50 transition-all">
                  <CardContent className="p-6">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${getIconColor(idx)}/20 w-fit mb-4`}>
                      {idx === 0 ? <Crown className="w-8 h-8 text-gold-500" /> : idx === 1 ? <TrendingUp className="w-8 h-8 text-blue-500" /> : idx === 2 ? <Users className="w-8 h-8 text-emerald-500" /> : <Home className="w-8 h-8 text-purple-500" />}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-gold-500 text-sm mb-2">{plan.speed}</p>
                    <p className="text-3xl font-bold text-white mb-2">₦{plan.price.toLocaleString()}<span className="text-sm text-gray-400">/month</span></p>
                    <Button onClick={() => handleSubscription(plan)} className="w-full bg-gold-500 text-slate-900 font-bold hover:bg-gold-600">Add to Cart</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Weekly/Monthly Vouchers */}
          <TabsContent value="vouchers" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {DURATION_PLANS.map((plan) => {
                const isAvailable = availability[plan.id]?.available ?? false;
                return (
                  <Card key={plan.id} className={`bg-gradient-to-br from-slate-900/50 to-slate-950/50 border ${isAvailable ? 'border-slate-800 hover:border-gold-500/50' : 'border-red-800/50 opacity-60'} transition-all`}>
                    <CardContent className="p-6 text-center">
                      <div className="p-4 rounded-full bg-gold-500/20 w-20 h-20 mx-auto mb-4"><Calendar className="w-10 h-10 text-gold-500" /></div>
                      <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                      <p className="text-gray-400 text-sm mb-2">{plan.duration}</p>
                      <p className="text-3xl font-bold text-gold-500 mb-4">₦{plan.price.toLocaleString()}</p>
                      {!isAvailable && <p className="text-red-500 text-sm mb-3"><AlertCircle className="w-4 h-4 inline mr-1" /> Currently Unavailable</p>}
                      <Button onClick={() => handleDurationVoucher(plan)} disabled={!isAvailable} className={`w-full ${isAvailable ? 'bg-gold-500 text-slate-900 hover:bg-gold-600' : 'bg-gray-700 text-gray-400 cursor-not-allowed'} font-bold`}>{isAvailable ? 'Add to Cart' : 'Out of Stock'}</Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Hourly Plans */}
          <TabsContent value="hourly" className="mt-6">
            <div className="text-center mb-6"><p className="text-amber-400 text-sm">⚠️ Hours are shared across ALL connected devices. Example: 2 devices for 1 hour = 2 hours used.</p></div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {HOURLY_PLANS.map((plan) => {
                const isAvailable = availability[plan.id]?.available ?? false;
                return (
                  <Card key={plan.id} className={`bg-gradient-to-br from-slate-900/50 to-slate-950/50 border ${isAvailable ? 'border-slate-800 hover:border-gold-500/50' : 'border-red-800/50 opacity-60'} transition-all`}>
                    <CardContent className="p-4 text-center">
                      <Clock className="w-8 h-8 text-gold-500 mx-auto mb-2" />
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                      <p className="text-xl font-bold text-gold-500">₦{plan.price.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">₦100/hour</p>
                      {!isAvailable && <p className="text-red-500 text-xs mb-2">Out of Stock</p>}
                      <Button onClick={() => handleHourlyVoucher(plan)} disabled={!isAvailable} size="sm" className={`w-full ${isAvailable ? 'bg-gold-500 text-slate-900 hover:bg-gold-600' : 'bg-gray-700 text-gray-400 cursor-not-allowed'} text-sm py-1`}>{isAvailable ? 'Add' : 'Sold Out'}</Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Power Banks */}
          <TabsContent value="powerbank" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {POWER_BANKS.map((bank) => (
                <Card key={bank.id} className={`bg-gradient-to-br from-slate-900/50 to-slate-950/50 border ${bank.available ? 'border-slate-800 hover:border-gold-500/50' : 'border-red-800/50 opacity-60'} transition-all`}>
                  <CardContent className="p-6 text-center">
                    <div className="p-4 rounded-full bg-gold-500/20 w-20 h-20 mx-auto mb-4"><Battery className="w-10 h-10 text-gold-500 mx-auto" /></div>
                    <h3 className="text-xl font-bold text-white mb-1">{bank.name}</h3>
                    <p className="text-2xl font-bold text-gold-500 mb-1">₦{bank.price.toLocaleString()}<span className="text-sm text-gray-400">/day</span></p>
                    <p className="text-sm text-gray-400 mb-4">Deposit: ₦{bank.deposit.toLocaleString()}</p>
                    {!bank.available && <p className="text-red-500 text-sm mb-3">Currently Unavailable</p>}
                    <Button onClick={() => handlePowerBankRental(bank)} disabled={!bank.available} className={`w-full ${bank.available ? 'bg-gold-500 text-slate-900 hover:bg-gold-600' : 'bg-gray-700 text-gray-400 cursor-not-allowed'} font-bold`}>{bank.available ? 'Rent Now' : 'Unavailable'}</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Solar Rentals */}
          <TabsContent value="solar" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SOLAR_GENERATORS.map((solar) => (
                <Card key={solar.id} className={`bg-gradient-to-br from-slate-900/50 to-slate-950/50 border ${solar.available ? 'border-slate-800 hover:border-gold-500/50' : 'border-red-800/50 opacity-60'} transition-all`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-full bg-amber-500/20"><Sun className="w-8 h-8 text-amber-500" /></div>
                      <div><h3 className="text-xl font-bold text-white">{solar.name}</h3><p className="text-gray-400 text-sm">Deposit: ₦{solar.deposit.toLocaleString()}</p></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-slate-800/50 rounded-lg p-3 text-center"><p className="text-xs text-gray-400">Daily</p><p className="text-lg font-bold text-gold-500">₦{solar.dailyPrice.toLocaleString()}</p></div>
                      <div className="bg-slate-800/50 rounded-lg p-3 text-center"><p className="text-xs text-gray-400">Weekly</p><p className="text-lg font-bold text-gold-500">₦{solar.weeklyPrice.toLocaleString()}</p></div>
                    </div>
                    {!solar.available && <p className="text-red-500 text-sm mb-3">Currently Unavailable</p>}
                    <Button onClick={() => handleSolarRental(solar)} disabled={!solar.available} className={`w-full ${solar.available ? 'bg-gold-500 text-slate-900 hover:bg-gold-600' : 'bg-gray-700 text-gray-400 cursor-not-allowed'} font-bold`}>{solar.available ? 'Rent Now' : 'Unavailable'}</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Features */}
        <div className="bg-slate-800/50 rounded-2xl p-8 mt-12">
          <h3 className="text-xl font-bold text-white text-center mb-6">Why Choose Us</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div><div className="text-3xl mb-2">📜</div><p className="text-white font-semibold">No Contracts</p></div>
            <div><div className="text-3xl mb-2">♾️</div><p className="text-white font-semibold">Unlimited Data</p></div>
            <div><div className="text-3xl mb-2">☀️</div><p className="text-white font-semibold">Solar Backup</p></div>
            <div><div className="text-3xl mb-2">🔄</div><p className="text-white font-semibold">24/7 Support</p></div>
          </div>
        </div>

        <div className="text-center mt-8 pt-6 border-t border-slate-800">
          <p className="text-gray-400 text-sm">Need help? Contact us on WhatsApp: <a href="https://wa.me/2348103141322" target="_blank" className="text-emerald-500 hover:text-emerald-400">+234 810 314 1322</a></p>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingForm && selectedRental && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">{selectedRental.type === 'powerbank' ? 'Rent Power Bank' : 'Rent Solar Generator'}</h3>
              <button onClick={() => { setShowBookingForm(false); setSelectedRental(null); }} className="text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="mb-4 p-3 bg-slate-800 rounded-lg">
              <p className="text-white font-medium">{selectedRental.item.name}</p>
              <p className="text-gold-500 text-sm">{selectedRental.type === 'powerbank' ? `₦${selectedRental.item.price}/day + ₦${selectedRental.item.deposit} deposit` : `Daily: ₦${selectedRental.item.dailyPrice} | Weekly: ₦${selectedRental.item.weeklyPrice}`}</p>
            </div>
            {selectedRental.type === 'solar' && (
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-1">Rental Period</label>
                <div className="flex gap-3">
                  <label className="flex items-center gap-2"><input type="radio" value="daily" checked={bookingDetails.rentalPeriod === 'daily'} onChange={(e) => setBookingDetails({ ...bookingDetails, rentalPeriod: e.target.value as 'daily' })} className="w-4 h-4" /><span className="text-white">Daily</span></label>
                  <label className="flex items-center gap-2"><input type="radio" value="weekly" checked={bookingDetails.rentalPeriod === 'weekly'} onChange={(e) => setBookingDetails({ ...bookingDetails, rentalPeriod: e.target.value as 'weekly' })} className="w-4 h-4" /><span className="text-white">Weekly</span></label>
                </div>
              </div>
            )}
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-1">Delivery Address</label>
              <textarea value={bookingDetails.deliveryAddress} onChange={(e) => setBookingDetails({ ...bookingDetails, deliveryAddress: e.target.value })} rows={2} className="w-full px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:outline-none focus:border-gold-500" placeholder="Enter your delivery address" />
            </div>
            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-1">Preferred Delivery Date</label>
              <input type="date" value={bookingDetails.deliveryDate} onChange={(e) => setBookingDetails({ ...bookingDetails, deliveryDate: e.target.value })} className="w-full px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:outline-none focus:border-gold-500" />
            </div>
            <div className="flex gap-3">
              <Button onClick={() => { setShowBookingForm(false); setSelectedRental(null); }} variant="outline" className="flex-1 border-slate-700 text-gray-400">Cancel</Button>
              <Button onClick={confirmRentalBooking} className="flex-1 bg-gold-500 text-slate-900 font-bold">Add to Cart</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}