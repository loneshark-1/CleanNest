import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

interface BookingFormProps {
  providerId: string;
}

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM'
];

const laundryItems = [
  'Shirts', 'Pants', 'Dresses', 'Suits', 'Jeans',
  'T-shirts', 'Sweaters', 'Bedding', 'Towels', 'Delicates'
];

export const BookingForm = ({ providerId }: BookingFormProps) => {
  const { getProviderById, currentBooking, setCurrentBooking } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const provider = getProviderById(providerId);
  
  const [formData, setFormData] = useState({
    service: currentBooking?.service || 'wash-fold',
    items: currentBooking?.items || [],
    pickupAddress: currentBooking?.pickup.address || user?.address || '',
    pickupDate: currentBooking?.pickup.date || '',
    pickupTime: currentBooking?.pickup.time || '',
    deliveryAddress: currentBooking?.delivery.address || user?.address || '',
    deliveryDate: currentBooking?.delivery.date || '',
    deliveryTime: currentBooking?.delivery.time || '',
    specialInstructions: currentBooking?.specialInstructions || ''
  });

  const handleItemToggle = (item: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.includes(item)
        ? prev.items.filter(i => i !== item)
        : [...prev.items, item]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.items.length) {
      toast.error('Please select at least one item');
      return;
    }

    if (!formData.pickupAddress || !formData.pickupDate || !formData.pickupTime) {
      toast.error('Please fill in all pickup details');
      return;
    }

    if (!formData.deliveryAddress || !formData.deliveryDate || !formData.deliveryTime) {
      toast.error('Please fill in all delivery details');
      return;
    }

    const bookingData = {
      service: formData.service,
      providerId,
      items: formData.items,
      pickup: {
        address: formData.pickupAddress,
        date: formData.pickupDate,
        time: formData.pickupTime
      },
      delivery: {
        address: formData.deliveryAddress,
        date: formData.deliveryDate,
        time: formData.deliveryTime
      },
      specialInstructions: formData.specialInstructions
    };

    setCurrentBooking(bookingData);
    navigate('/checkout');
  };

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  if (!provider) {
    return <div>Provider not found</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Service Type */}
      <div className="space-y-2">
        <Label>Service Type</Label>
        <Select value={formData.service} onValueChange={(value) => setFormData(prev => ({ ...prev, service: value }))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="wash-fold">Wash & Fold</SelectItem>
            <SelectItem value="dry-cleaning">Dry Cleaning</SelectItem>
            <SelectItem value="express">Express Service</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Items */}
      <div className="space-y-2">
        <Label>Items to Clean</Label>
        <div className="grid grid-cols-2 gap-2">
          {laundryItems.map((item) => (
            <div key={item} className="flex items-center space-x-2">
              <Checkbox
                id={item}
                checked={formData.items.includes(item)}
                onCheckedChange={() => handleItemToggle(item)}
              />
              <Label htmlFor={item} className="text-sm">{item}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Pickup Details */}
      <div className="space-y-4">
        <h3 className="font-semibold">Pickup Details</h3>
        
        <div className="space-y-2">
          <Label>Pickup Address</Label>
          <Textarea
            value={formData.pickupAddress}
            onChange={(e) => setFormData(prev => ({ ...prev, pickupAddress: e.target.value }))}
            placeholder="Enter your pickup address"
            rows={2}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label>Pickup Date</Label>
            <Input
              type="date"
              min={today}
              value={formData.pickupDate}
              onChange={(e) => setFormData(prev => ({ ...prev, pickupDate: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Pickup Time</Label>
            <Select value={formData.pickupTime} onValueChange={(value) => setFormData(prev => ({ ...prev, pickupTime: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((time) => (
                  <SelectItem key={time} value={time}>{time}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Delivery Details */}
      <div className="space-y-4">
        <h3 className="font-semibold">Delivery Details</h3>
        
        <div className="space-y-2">
          <Label>Delivery Address</Label>
          <Textarea
            value={formData.deliveryAddress}
            onChange={(e) => setFormData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
            placeholder="Enter your delivery address"
            rows={2}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label>Delivery Date</Label>
            <Input
              type="date"
              min={tomorrowStr}
              value={formData.deliveryDate}
              onChange={(e) => setFormData(prev => ({ ...prev, deliveryDate: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Delivery Time</Label>
            <Select value={formData.deliveryTime} onValueChange={(value) => setFormData(prev => ({ ...prev, deliveryTime: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((time) => (
                  <SelectItem key={time} value={time}>{time}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Special Instructions */}
      <div className="space-y-2">
        <Label>Special Instructions (Optional)</Label>
        <Textarea
          value={formData.specialInstructions}
          onChange={(e) => setFormData(prev => ({ ...prev, specialInstructions: e.target.value }))}
          placeholder="Any special instructions for the service provider"
          rows={3}
        />
      </div>

      {/* Pricing Preview */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-semibold mb-2">Estimated Cost</h4>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>{formData.service === 'wash-fold' ? 'Wash & Fold' : formData.service === 'dry-cleaning' ? 'Dry Cleaning' : 'Express Service'}</span>
            <span>${formData.service === 'wash-fold' ? provider.pricing.washFold : provider.pricing.dryCleaning}/lb</span>
          </div>
          {provider.pricing.pickup && (
            <div className="flex justify-between">
              <span>Pickup & Delivery</span>
              <span className="text-green-600">Free</span>
            </div>
          )}
          <div className="border-t pt-1 mt-2">
            <div className="flex justify-between font-semibold">
              <span>Estimated Total</span>
              <span>$15 - $30</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Final cost depends on actual weight
            </p>
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg">
        Continue to Checkout
      </Button>
    </form>
  );
};