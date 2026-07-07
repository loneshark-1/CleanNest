import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MapPin, Calendar, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';

export function Hero() {
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();
  const { setCurrentBooking } = useApp();

  const handleQuickBook = () => {
    const bookingData = {
      service: '',
      items: [],
      pickup: {
        address: address || '',
        date: date || '',
        time: ''
      },
      delivery: {
        address: address || '',
        date: date || '',
        time: ''
      }
    };
    
    setCurrentBooking(bookingData);
    navigate('/booking');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Professional Laundry Services at Your Doorstep
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Connect with trusted laundry professionals in your area. From wash & fold to dry cleaning, 
                get your clothes cleaned with pickup and delivery service.
              </p>
            </div>

            {/* Quick Booking Form */}
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
              <h3 className="font-semibold text-gray-900">Quick Book</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Your address" 
                    className="pl-10"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    type="date"
                    placeholder="Pickup date" 
                    className="pl-10"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>
              <Button className="w-full" size="lg" onClick={handleQuickBook}>
                Find Services Near Me
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-gray-600">Service Providers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">99%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1697251162315-f975b77eefc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwc2VydmljZSUyMGNsZWFuJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTY1NjQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional laundry service"
                className="w-full h-96 object-cover"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3">
              <div className="bg-green-100 rounded-full p-2">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-semibold text-sm">Same-day pickup</div>
                <div className="text-xs text-gray-600">Available until 6 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}