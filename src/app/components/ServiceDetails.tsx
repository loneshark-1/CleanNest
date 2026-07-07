import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Clock, Star, CheckCircle, Shield, Truck } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServiceDetailsProps {
  serviceId?: string;
  onNavigate: (page: string, data?: any) => void;
}

const serviceData = {
  'wash-fold': {
    title: 'Wash & Fold Service',
    description: 'Professional washing, drying, and folding service for your everyday clothing needs.',
    price: 'Starting at $1.50/lb',
    image: 'https://images.unsplash.com/photo-1663068307522-1731d9c8fbc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGxhdW5kcm9tYXR8ZW58MXx8fHwxNzU2NTY0OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: [
      'Eco-friendly detergents',
      'Gentle cycle options',
      'Fabric softener included',
      'Professional folding',
      '24-48 hour turnaround'
    ],
    process: [
      'Sort clothes by fabric type and color',
      'Pre-treat any stains',
      'Wash with premium detergents',
      'Dry at optimal temperature',
      'Professionally fold and package'
    ],
    pricing: [
      { item: 'Regular clothes', price: '$1.50/lb' },
      { item: 'Delicate items', price: '$2.00/lb' },
      { item: 'Express service', price: '+$5.00' },
      { item: 'Pickup & delivery', price: 'Free on $35+' }
    ]
  },
  'dry-cleaning': {
    title: 'Dry Cleaning Service',
    description: 'Professional dry cleaning for delicate fabrics, formal wear, and garments requiring special care.',
    price: 'Starting at $8.99/item',
    image: 'https://images.unsplash.com/photo-1583955746149-71a61419d759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcnklMjBjbGVhbmluZyUyMHByb2Zlc3Npb25hbCUyMHNlcnZpY2V8ZW58MXx8fHwxNzU2NTY0OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: [
      'Professional stain removal',
      'Expert pressing and finishing',
      'Protective packaging',
      'Specialized solvents',
      '3-5 day turnaround'
    ],
    process: [
      'Inspect garments for damage',
      'Pre-treat stains and spots',
      'Clean with professional solvents',
      'Press and finish to perfection',
      'Package in protective covering'
    ],
    pricing: [
      { item: 'Shirt/blouse', price: '$8.99' },
      { item: 'Suit jacket', price: '$18.99' },
      { item: 'Dress', price: '$15.99' },
      { item: 'Coat/jacket', price: '$22.99' }
    ]
  },
  'pickup-delivery': {
    title: 'Pickup & Delivery Service',
    description: 'Convenient pickup and delivery service that fits your schedule. Never leave home for laundry again.',
    price: 'Free on orders $35+',
    image: 'https://images.unsplash.com/photo-1701637657912-9e23e32155d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHNlcnZpY2UlMjBwaWNrdXB8ZW58MXx8fHwxNzU2NTY0OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: [
      'Flexible scheduling',
      'Real-time tracking',
      'Contactless service',
      'Professional drivers',
      'Same-day pickup available'
    ],
    process: [
      'Schedule pickup online',
      'Driver collects your items',
      'Items processed at facility',
      'Quality check completed',
      'Items delivered back to you'
    ],
    pricing: [
      { item: 'Pickup & delivery', price: 'Free on $35+' },
      { item: 'Small orders (<$35)', price: '$4.99' },
      { item: 'Express pickup', price: '+$3.00' },
      { item: 'Weekend delivery', price: '+$2.00' }
    ]
  },
  'express-service': {
    title: 'Express Service',
    description: 'Same-day and next-day service for urgent laundry needs. Perfect for last-minute events.',
    price: '24-hour turnaround',
    image: 'https://images.unsplash.com/photo-1697251162315-f975b77eefc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwc2VydmljZSUyMGNsZWFuJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTY1NjQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: [
      'Priority processing',
      'Rush delivery',
      'Weekend availability',
      'Same-day pickup',
      '24-hour guarantee'
    ],
    process: [
      'Priority queue processing',
      'Express cleaning cycle',
      'Immediate quality check',
      'Rush packaging',
      'Priority delivery'
    ],
    pricing: [
      { item: 'Express wash & fold', price: '+$5.00' },
      { item: 'Express dry cleaning', price: '+$8.00' },
      { item: 'Same-day service', price: '+$10.00' },
      { item: 'Emergency pickup', price: '+$15.00' }
    ]
  }
};

export function ServiceDetails({ serviceId = 'wash-fold', onNavigate }: ServiceDetailsProps) {
  const service = serviceData[serviceId as keyof typeof serviceData] || serviceData['wash-fold'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{service.title}</h1>
            <p className="text-gray-600">{service.description}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <Card>
              <CardContent className="p-0">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>What's Included</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Process */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span>Our Process</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {service.process.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {service.pricing.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                      <span className="font-medium">{item.item}</span>
                      <Badge variant="secondary">{item.price}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <Card>
              <CardHeader>
                <CardTitle>Book This Service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{service.price}</div>
                  <p className="text-sm text-gray-600">Professional quality guaranteed</p>
                </div>
                <Button 
                  className="w-full"
                  onClick={() => onNavigate('booking')}
                >
                  Book Now
                </Button>
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>Quick turnaround</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Top rated</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-green-600" />
                    <div>
                      <div className="font-medium text-sm">Satisfaction Guaranteed</div>
                      <div className="text-xs text-gray-600">100% money-back guarantee</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="font-medium text-sm">Free Pickup & Delivery</div>
                      <div className="text-xs text-gray-600">On orders $35+</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-orange-600" />
                    <div>
                      <div className="font-medium text-sm">Fast Turnaround</div>
                      <div className="text-xs text-gray-600">Most orders ready in 24-48 hours</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}