import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BookingForm } from '../components/BookingForm';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, Star, MapPin, Clock, Truck } from 'lucide-react';

export const BookingPage = () => {
  const { providers, currentBooking } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">Book Laundry Service</h1>
          <p className="text-muted-foreground">Choose a provider and schedule your pickup</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Provider Selection */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Choose a Service Provider</h2>
              <div className="space-y-4">
                {providers.map((provider) => (
                  <Card 
                    key={provider.id}
                    className={`cursor-pointer transition-all ${
                      selectedProvider === provider.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedProvider(provider.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-4">
                        <img
                          src={provider.image}
                          alt={provider.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold">{provider.name}</h3>
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                                  <span>{provider.rating}</span>
                                </div>
                                <span>•</span>
                                <span>{provider.reviews} reviews</span>
                              </div>
                              <div className="flex items-center text-sm text-muted-foreground mt-1">
                                <MapPin className="w-4 h-4 mr-1" />
                                <span>{provider.location}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-semibold">
                                ${provider.pricing.washFold}/lb
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Wash & Fold
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-3">
                            <div className="flex flex-wrap gap-2">
                              {provider.services.map((service) => (
                                <Badge key={service} variant="secondary" className="text-xs">
                                  {service}
                                </Badge>
                              ))}
                            </div>
                            
                            <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                              {provider.pricing.pickup && (
                                <div className="flex items-center">
                                  <Truck className="w-4 h-4 mr-1" />
                                  <span>Free Pickup & Delivery</span>
                                </div>
                              )}
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                <span>24-hour turnaround</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Booking Details</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedProvider ? (
                  <BookingForm providerId={selectedProvider} />
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Please select a service provider to continue</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};