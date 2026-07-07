import { Card, CardContent } from './ui/card';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'Downtown',
    rating: 5,
    review: 'Absolutely fantastic service! My clothes came back perfectly clean and pressed. The pickup and delivery was right on time.',
    avatar: '/api/placeholder/50/50',
    service: 'Wash & Fold'
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Midtown',
    rating: 5,
    review: 'Best dry cleaning service I\'ve used. They removed a stubborn stain that other places couldn\'t handle. Highly recommend!',
    avatar: '/api/placeholder/50/50',
    service: 'Dry Cleaning'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    location: 'Uptown',
    rating: 5,
    review: 'The convenience is unmatched. I can schedule pickup from my office and have clean clothes delivered to my home. Game changer!',
    avatar: '/api/placeholder/50/50',
    service: 'Pickup & Delivery'
  },
  {
    id: 4,
    name: 'David Thompson',
    location: 'Westside',
    rating: 5,
    review: 'Used their express service for a last-minute event. Got my suit back in 24 hours, perfectly cleaned and pressed. Saved the day!',
    avatar: '/api/placeholder/50/50',
    service: 'Express Service'
  },
  {
    id: 5,
    name: 'Lisa Park',
    location: 'Eastside',
    rating: 5,
    review: 'Eco-friendly detergents and great care for delicate fabrics. My silk blouses have never looked better. Professional and reliable.',
    avatar: '/api/placeholder/50/50',
    service: 'Eco Cleaning'
  },
  {
    id: 6,
    name: 'James Wilson',
    location: 'Southside',
    rating: 5,
    review: 'Great value for money and excellent customer service. The app makes it easy to track my orders and communicate with the cleaners.',
    avatar: '/api/placeholder/50/50',
    service: 'Regular Service'
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their laundry needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Review */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  "{testimonial.review}"
                </p>

                {/* Customer Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm">{testimonial.name}</div>
                      <div className="text-xs text-gray-500">{testimonial.location}</div>
                    </div>
                  </div>
                  <div className="text-xs text-primary font-medium bg-blue-50 px-2 py-1 rounded">
                    {testimonial.service}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-white rounded-lg shadow-sm px-6 py-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-sm">
              <span className="font-semibold">4.9/5</span>
              <span className="text-gray-600 ml-2">from 1,200+ reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}