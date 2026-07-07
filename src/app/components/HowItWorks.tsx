import { Card, CardContent } from './ui/card';
import { Search, Calendar, Truck, Sparkles } from 'lucide-react';

const steps = [
  {
    step: 1,
    icon: Search,
    title: 'Find a Provider',
    description: 'Search for laundry services in your area and compare prices, ratings, and services.'
  },
  {
    step: 2,
    icon: Calendar,
    title: 'Schedule Pickup',
    description: 'Choose your preferred pickup time and add any special instructions for your order.'
  },
  {
    step: 3,
    icon: Sparkles,
    title: 'Professional Cleaning',
    description: 'Your clothes are professionally cleaned using premium detergents and equipment.'
  },
  {
    step: 4,
    icon: Truck,
    title: 'Delivery',
    description: 'Get your clean, fresh clothes delivered back to your door at your convenience.'
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Getting your laundry done has never been easier. Follow these simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <Card key={step.step} className="relative text-center group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold text-sm">
                  {step.step}
                </div>
                
                {/* Icon */}
                <div className="mb-6 mt-4">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-lg mb-3 text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Connection Lines for Desktop */}
        <div className="hidden lg:block relative -mt-20 mb-8">
          <div className="absolute top-10 left-1/4 w-1/4 h-0.5 bg-gray-300"></div>
          <div className="absolute top-10 left-2/4 w-1/4 h-0.5 bg-gray-300"></div>
          <div className="absolute top-10 left-3/4 w-1/4 h-0.5 bg-gray-300"></div>
        </div>
      </div>
    </section>
  );
}