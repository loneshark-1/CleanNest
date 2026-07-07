import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ArrowLeft, Star, MapPin, Clock, Phone, Mail, Check, Shield, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProviderDetailsProps {
  providerId?: string;
  onNavigate: (page: string, data?: unknown) => void;
}

const providerData = {
  'cleanco-express': {
    name: 'CleanCo Express',
    rating: 4.9,
    reviews: 324,
    description: 'Professional laundry service with eco-friendly practices and same-day delivery. Family-owned business serving the community for over 15 years.',
    image: 'https://images.unsplash.com/photo-1663068307522-1731d9c8fbc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGxhdW5kcm9tYXR8ZW58MXx8fHwxNzU2NTY0OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    address: '123 Main Street, Downtown',
    phone: '(555) 123-4567',
    email: 'info@cleancoexpress.com',
    distance: '0.8 miles',
    deliveryTime: '2-4 hours',
    specialties: ['Same-day service', 'Eco-friendly', 'Stain removal'],
    pricing: {
      'wash-fold': '$1.50/lb',
      'dry-cleaning': '$9.99/item',
      'pickup-delivery': 'Free on $35+'
    },
    features: [
      'Eco-friendly detergents',
      'Same-day pickup',
      'Professional pressing',
      'Stain removal specialist',
      'Contactless service',
      'Real-time tracking'
    ],
    hours: {
      'Monday': '7:00 AM - 8:00 PM',
      'Tuesday': '7:00 AM - 8:00 PM',
      'Wednesday': '7:00 AM - 8:00 PM',
      'Thursday': '7:00 AM - 8:00 PM',
      'Friday': '7:00 AM - 8:00 PM',
      'Saturday': '8:00 AM - 6:00 PM',
      'Sunday': '9:00 AM - 5:00 PM'
    }
  },
  'fresh-clean': {
    name: 'Fresh & Clean',
    rating: 4.8,
    reviews: 198,
    description: 'Family-owned business specializing in dry cleaning and clothing alterations. Known for exceptional attention to detail.',
    image: 'https://images.unsplash.com/photo-1583955746149-71a61419d759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcnklMjBjbGVhbmluZyUyMHByb2Zlc3Npb25hbCUyMHNlcnZpY2V8ZW58MXx8fHwxNzU2NTY0OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    address: '456 Oak Avenue, Midtown',
    phone: '(555) 234-5678',
    email: 'hello@freshclean.com',
    distance: '1.2 miles',
    deliveryTime: '3-5 hours',
    specialties: ['Dry cleaning', 'Alterations', 'Formal wear'],
    pricing: {
      'wash-fold': '$1.75/lb',
      'dry-cleaning': '$8.99/item',
      'alterations': '$15.99/item'
    },
    features: [
      'Expert alterations',
      'Formal wear specialist',
      'Premium care',
      'Insurance coverage',
      'Pick-up reminders',
      'Loyalty program'
    ],
    hours: {
      'Monday': '8:00 AM - 7:00 PM',
      'Tuesday': '8:00 AM - 7:00 PM',
      'Wednesday': '8:00 AM - 7:00 PM',
      'Thursday': '8:00 AM - 7:00 PM',
      'Friday': '8:00 AM - 7:00 PM',
      'Saturday': '9:00 AM - 5:00 PM',
      'Sunday': 'Closed'
    }
  },
  'quickwash-pro': {
    name: 'QuickWash Pro',
    rating: 4.7,
    reviews: 156,
    description: 'Automated laundry service with competitive pricing and 24/7 availability. Modern facility with latest equipment.',
    image: 'https://images.unsplash.com/photo-1697251162315-f975b77eefc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwc2VydmljZSUyMGNsZWFuJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTY1NjQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    address: '789 Pine Street, Westside',
    phone: '(555) 345-6789',
    email: 'service@quickwashpro.com',
    distance: '1.5 miles',
    deliveryTime: '4-6 hours',
    specialties: ['Bulk orders', '24/7 service', 'Express wash'],
    pricing: {
      'wash-fold': '$1.25/lb',
      'dry-cleaning': '$7.99/item',
      'express': '+$3.00'
    },
    features: [
      '24/7 availability',
      'Bulk order discounts',
      'Express service',
      'Mobile app',
      'Automated notifications',
      'Competitive pricing'
    ],
    hours: {
      'Monday': '24 hours',
      'Tuesday': '24 hours',
      'Wednesday': '24 hours',
      'Thursday': '24 hours',
      'Friday': '24 hours',
      'Saturday': '24 hours',
      'Sunday': '24 hours'
    }
  }
};

const reviews = [
  {
    name: 'Sarah Johnson',
    rating: 5,
    date: '2 days ago',
    comment: 'Excellent service! My clothes came back perfectly clean and on time. Will definitely use again.',
    avatar: '/api/placeholder/40/40'
  },
  {
    name: 'Michael Chen',
    rating: 5,
    date: '1 week ago',
    comment: 'Fast pickup and delivery. Great communication throughout the process. Highly recommended!',
    avatar: '/api/placeholder/40/40'
  },
  {
    name: 'Emily Rodriguez',
    rating: 4,
    date: '2 weeks ago',
    comment: 'Good quality service. The dry cleaning was done well and the staff was friendly.',
    avatar: '/api/placeholder/40/40'
  }
];

export function ProviderDetails({ providerId = 'cleanco-express', onNavigate }: ProviderDetailsProps) {
  const provider = providerData[providerId as keyof typeof providerData] || providerData['cleanco-express'];
  const [selectedTab, setSelectedTab] = useState('overview');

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
        </div>

        {/* Provider Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <ImageWithFallback
                src={provider.image}
                alt={provider.name}
                className="w-full md:w-48 h-48 object-cover rounded-lg"
              />
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-2xl font-bold">{provider.name}</h1>
                    <div className="bg-blue-100 rounded-full p-1">
                      <Check className="w-4 h-4 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{provider.rating}</span>
                      <span>({provider.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{provider.distance}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{provider.deliveryTime}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{provider.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {provider.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary">{specialty}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Button onClick={() => onNavigate('booking')} className="flex-1 md:flex-none">
                    Book Now
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>Call</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Message</span>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span>Features & Benefits</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {provider.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span>Business Hours</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(provider.hours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="font-medium">{day}</span>
                        <span className="text-gray-600">{hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Services & Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(provider.pricing).map(([service, price]) => (
                    <div key={service} className="flex justify-between items-center py-3 border-b last:border-b-0">
                      <div>
                        <div className="font-medium capitalize">{service.replace('-', ' & ')}</div>
                        <div className="text-sm text-gray-600">Professional quality guaranteed</div>
                      </div>
                      <Badge variant="secondary" className="text-lg">{price}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Customer Reviews</span>
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span>{provider.rating} ({provider.reviews} reviews)</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <div key={index} className="border-b last:border-b-0 pb-6 last:pb-0">
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={review.avatar} alt={review.name} />
                          <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium">{review.name}</span>
                            <div className="flex items-center space-x-1">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <p className="text-gray-600 text-sm">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <span className="text-sm">{provider.address}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span className="text-sm">{provider.phone}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span className="text-sm">{provider.email}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    onClick={() => onNavigate('booking')} 
                    className="w-full flex items-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Pickup</span>
                  </Button>
                  <Button variant="outline" className="w-full flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>Call Provider</span>
                  </Button>
                  <Button variant="outline" className="w-full flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>Get Directions</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}