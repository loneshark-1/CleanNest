import { useParams, useNavigate, Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useApp } from '../contexts/AppContext';
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Truck, 
  DollarSign,
  Calendar
} from 'lucide-react';

const mockReviews = [
  {
    id: '1',
    name: 'Sarah Johnson',
    rating: 5,
    date: '2024-01-15',
    comment: 'Excellent service! My clothes came back perfectly clean and pressed. The pickup and delivery was right on time.'
  },
  {
    id: '2',
    name: 'Mike Chen',
    rating: 4,
    date: '2024-01-10',
    comment: 'Good quality cleaning. Professional staff and reasonable prices. Will definitely use again.'
  },
  {
    id: '3',
    name: 'Emily Davis',
    rating: 5,
    date: '2024-01-08',
    comment: 'Amazing attention to detail! They handled my delicate items with such care. Highly recommend!'
  }
];

export const ProviderDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProviderById, setCurrentBooking } = useApp();
  
  const provider = getProviderById(id || '');

  if (!provider) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Provider not found</h1>
            <Link to="/providers">
              <Button className="mt-4">Back to Providers</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleBookNow = () => {
    const bookingData = {
      service: '',
      providerId: provider.id,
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
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/providers')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Provider Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-6">
                  <img
                    src={provider.image}
                    alt={provider.name}
                    className="w-32 h-32 rounded-lg object-cover"
                  />
                  
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">{provider.name}</h1>
                    
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="font-semibold">{provider.rating}</span>
                        <span className="text-muted-foreground ml-1">({provider.reviews} reviews)</span>
                      </div>
                      
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{provider.location}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">
                      {provider.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {provider.services.map((service) => (
                        <Badge key={service} variant="secondary">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="services" className="w-full">
              <TabsList>
                <TabsTrigger value="services">Services & Pricing</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="availability">Availability</TabsTrigger>
              </TabsList>

              <TabsContent value="services" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <DollarSign className="w-5 h-5 mr-2" />
                      Pricing
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold mb-2">Wash & Fold</h3>
                        <div className="text-2xl font-bold text-primary">
                          ${provider.pricing.washFold}
                        </div>
                        <div className="text-sm text-muted-foreground">per pound</div>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold mb-2">Dry Cleaning</h3>
                        <div className="text-2xl font-bold text-primary">
                          ${provider.pricing.dryCleaning}
                        </div>
                        <div className="text-sm text-muted-foreground">per item</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Truck className="w-5 h-5 text-green-600" />
                        <div>
                          <div className="font-medium">
                            {provider.pricing.pickup ? 'Free Pickup & Delivery' : 'Pickup & Delivery Available'}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {provider.pricing.pickup ? 'No additional charges' : 'Additional fees may apply'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <div>
                          <div className="font-medium">24-Hour Turnaround</div>
                          <div className="text-sm text-muted-foreground">
                            Express service available
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {mockReviews.map((review) => (
                        <div key={review.id}>
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{review.name}</h4>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.date).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-muted-foreground">{review.comment}</p>
                          {review.id !== mockReviews[mockReviews.length - 1].id && (
                            <Separator className="mt-4" />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="availability" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Operating Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                        <div key={day} className="flex justify-between items-center">
                          <span className="font-medium">{day}</span>
                          <span className="text-muted-foreground">
                            {provider.availability.includes(day) ? '8:00 AM - 8:00 PM' : 'Closed'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Contact & Book</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{provider.phone}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{provider.email}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{provider.location}</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Button onClick={handleBookNow} className="w-full" size="lg">
                    Book Service
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Why Choose Us?</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Professional cleaning</li>
                    <li>• On-time pickup & delivery</li>
                    <li>• Eco-friendly products</li>
                    <li>• Satisfaction guaranteed</li>
                  </ul>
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