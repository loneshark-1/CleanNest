import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Shirt, Sparkles, Truck, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';

const services = [
  {
    icon: Shirt,
    title: 'Wash & Fold',
    description: 'Professional washing, drying, and folding of your everyday clothes.',
    price: 'Starting at $1.50/lb',
    image: 'https://images.unsplash.com/photo-1663068307522-1731d9c8fbc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGxhdW5kcm9tYXR8ZW58MXx8fHwxNzU2NTY0OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Eco-friendly detergents', 'Gentle cycle options', 'Fabric softener included']
  },
  {
    icon: Sparkles,
    title: 'Dry Cleaning',
    description: 'Specialized cleaning for delicate fabrics and formal wear.',
    price: 'Starting at $8.99/item',
    image: 'https://images.unsplash.com/photo-1583955746149-71a61419d759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcnklMjBjbGVhbmluZyUyMHByb2Zlc3Npb25hbCUyMHNlcnZpY2V8ZW58MXx8fHwxNzU2NTY0OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Stain removal', 'Professional pressing', 'Protective packaging']
  },
  {
    icon: Truck,
    title: 'Pickup & Delivery',
    description: 'Convenient pickup and delivery service at your preferred time.',
    price: 'Free on orders $35+',
    image: 'https://images.unsplash.com/photo-1701637657912-9e23e32155d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHNlcnZpY2UlMjBwaWNrdXB8ZW58MXx8fHwxNzU2NTY0OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Flexible scheduling', 'Real-time tracking', 'Contactless service']
  },
  {
    icon: Clock,
    title: 'Express Service',
    description: 'Same-day and next-day service for urgent laundry needs.',
    price: '24-hour turnaround',
    image: 'https://images.unsplash.com/photo-1697251162315-f975b77eefc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwc2VydmljZSUyMGNsZWFuJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTY1NjQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Priority processing', 'Rush delivery', 'Weekend availability']
  }
];

export function Services() {
  const navigate = useNavigate();
  const { setCurrentBooking } = useApp();

  const handleServiceClick = (serviceType: string) => {
    const bookingData = {
      service: serviceType.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
      items: [],
      pickup: {
        address: '',
        date: '',
        time: ''
      },
      delivery: {
        address: '',
        date: '',
        time: ''
      }
    };
    
    setCurrentBooking(bookingData);
    navigate('/booking');
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Laundry Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional cleaning services tailored to your needs. From everyday wash to specialized dry cleaning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white rounded-full p-2 shadow-md">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="mb-2">{service.title}</CardTitle>
                <p className="text-gray-600 text-sm mb-3">
                  {service.description}
                </p>
                <div className="text-primary font-semibold mb-4">
                  {service.price}
                </div>
                <ul className="space-y-1 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-xs text-gray-500 flex items-center">
                      <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full" 
                  size="sm"
                  onClick={() => handleServiceClick(service.title)}
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}