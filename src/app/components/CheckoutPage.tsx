import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';
import { ArrowLeft, CreditCard, Calendar, MapPin, Clock, Package } from 'lucide-react';

export const CheckoutPage = () => {
  const { currentBooking, getProviderById, addOrder, setCurrentBooking } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });
  
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (!currentBooking) {
      navigate('/booking');
      return;
    }
  }, [user, currentBooking, navigate]);

  if (!user || !currentBooking) {
    return null;
  }

  const provider = getProviderById(currentBooking.providerId || '');
  
  if (!provider) {
    navigate('/booking');
    return null;
  }

  const estimatedWeight = currentBooking.items.length * 2; // 2 lbs per item estimate
  const serviceRate = currentBooking.service === 'wash-fold' ? provider.pricing.washFold : provider.pricing.dryCleaning;
  const subtotal = estimatedWeight * serviceRate;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!paymentData.cardNumber || !paymentData.expiryDate || !paymentData.cvv || !paymentData.nameOnCard) {
      toast.error('Please fill in all payment details');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Create order
    const order = {
      providerId: provider.id,
      providerName: provider.name,
      service: currentBooking.service,
      items: currentBooking.items,
      pickup: currentBooking.pickup,
      delivery: currentBooking.delivery,
      status: 'pending' as const,
      total: Math.round(total * 100) / 100
    };

    addOrder(order);
    setCurrentBooking(null);
    
    toast.success('Order placed successfully!');
    navigate('/orders');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/booking')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">Checkout</h1>
          <p className="text-muted-foreground">Review your order and complete payment</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePayment} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nameOnCard">Name on Card</Label>
                    <Input
                      id="nameOnCard"
                      value={paymentData.nameOnCard}
                      onChange={(e) => setPaymentData(prev => ({ ...prev, nameOnCard: e.target.value }))}
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      value={paymentData.cardNumber}
                      onChange={(e) => setPaymentData(prev => ({ ...prev, cardNumber: e.target.value }))}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        value={paymentData.expiryDate}
                        onChange={(e) => setPaymentData(prev => ({ ...prev, expiryDate: e.target.value }))}
                        placeholder="MM/YY"
                        maxLength={5}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        value={paymentData.cvv}
                        onChange={(e) => setPaymentData(prev => ({ ...prev, cvv: e.target.value }))}
                        placeholder="123"
                        maxLength={3}
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isProcessing}>
                    {isProcessing ? 'Processing Payment...' : `Pay $${total.toFixed(2)}`}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Your payment information is secure and encrypted
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Provider Info */}
                <div className="flex items-center space-x-3">
                  <img
                    src={provider.image}
                    alt={provider.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{provider.name}</h3>
                    <p className="text-sm text-muted-foreground">{provider.location}</p>
                  </div>
                </div>

                <Separator />

                {/* Service Details */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">
                      {currentBooking.service === 'wash-fold' ? 'Wash & Fold' : 
                       currentBooking.service === 'dry-cleaning' ? 'Dry Cleaning' : 'Express Service'}
                    </span>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <p><strong>Items:</strong> {currentBooking.items.join(', ')}</p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">Pickup</p>
                        <p className="text-muted-foreground">{currentBooking.pickup.address}</p>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>{currentBooking.pickup.date}</span>
                          <Clock className="w-3 h-3" />
                          <span>{currentBooking.pickup.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">Delivery</p>
                        <p className="text-muted-foreground">{currentBooking.delivery.address}</p>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>{currentBooking.delivery.date}</span>
                          <Clock className="w-3 h-3" />
                          <span>{currentBooking.delivery.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Pricing */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Estimated weight: {estimatedWeight} lbs</span>
                    <span>${serviceRate}/lb</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  {provider.pricing.pickup && (
                    <div className="flex justify-between text-sm">
                      <span>Pickup & Delivery</span>
                      <span className="text-green-600">Free</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground">
                  <p>Final cost will be based on actual weight of items</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};