# LaundryHub - Laundry Marketplace

A modern, fully-functional laundry marketplace built with React, TypeScript, and Tailwind CSS. This application connects customers with professional laundry service providers, featuring booking, user authentication, order management, and more.

## Features

### ✅ Completed Features
- **User Authentication** - Login/Signup with mock backend
- **Homepage** - Hero section, services overview, featured providers
- **Service Browsing** - View all providers with search and filtering
- **Provider Details** - Detailed provider profiles with reviews
- **Booking System** - Complete booking flow with date/time selection
- **Order Management** - Track order status and history
- **Checkout Process** - Mock payment processing
- **Responsive Design** - Works on all device sizes
- **Modern UI** - Built with Shadcn/UI components

### 🎯 Core User Flows
1. **Browse Services** → **Select Provider** → **Book Service** → **Checkout** → **Track Order**
2. **User Registration** → **Profile Management** → **Order History**
3. **Provider Search** → **Compare Options** → **View Details** → **Book Service**

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Shadcn/UI
- **Routing**: React Router v6
- **State Management**: React Context API
- **Icons**: Lucide React
- **Images**: Unsplash API integration
- **Notifications**: Sonner toast library

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and setup**
   ```bash
   git clone <your-repo>
   cd laundry-marketplace
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

### Demo Credentials
- **Email**: john@example.com
- **Password**: password123

## Project Structure

```
laundry-marketplace/
├── src/
│   └── main.tsx              # React entry point
├── components/               # Reusable components
│   ├── ui/                  # Shadcn/UI components
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Homepage hero section
│   ├── Services.tsx         # Services overview
│   ├── BookingForm.tsx      # Service booking form
│   ├── CheckoutPage.tsx     # Payment checkout
│   ├── OrdersPage.tsx       # Order management
│   └── ...
├── pages/                   # Page components
│   ├── HomePage.tsx         # Main landing page
│   ├── LoginPage.tsx        # User authentication
│   ├── BookingPage.tsx      # Service booking
│   ├── ProvidersPage.tsx    # Provider listings
│   └── ...
├── contexts/                # React Context providers
│   ├── AuthContext.tsx      # User authentication
│   └── AppContext.tsx       # Application state
├── styles/
│   └── globals.css          # Tailwind configuration
├── App.tsx                  # Main app component with routing
└── package.json            # Dependencies and scripts
```

## Key Components

### Authentication System
- **AuthContext**: Manages user login/logout state
- **Mock Backend**: Simulates user registration and authentication
- **Protected Routes**: Redirects to login when required

### Booking Flow
1. **Service Selection**: Choose from Wash & Fold, Dry Cleaning, etc.
2. **Provider Selection**: Browse and select service providers
3. **Booking Form**: Schedule pickup/delivery with item selection
4. **Checkout**: Mock payment processing with order confirmation
5. **Order Tracking**: View order status and history

### State Management
- **AuthContext**: User authentication and profile data
- **AppContext**: Providers, orders, and booking state
- **Local Storage**: Persists user sessions

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Mock Data

The application includes comprehensive mock data for:
- **Service Providers** (3 providers with different specialties)
- **User Accounts** (Demo user with credentials)
- **Order History** (Simulated order states)
- **Reviews & Ratings** (Customer feedback)

## Customization

### Adding New Providers
Edit `/contexts/AppContext.tsx` and add new provider objects to the `mockProviders` array.

### Modifying Services
Update the services array in `/components/Services.tsx` to add new service types.

### UI Customization
- Modify `/styles/globals.css` for global styling
- Update Tailwind classes throughout components
- Customize Shadcn/UI components in `/components/ui/`

## Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting provider:
   - Vercel, Netlify, GitHub Pages
   - Any static hosting service

3. **Environment Setup**
   - Configure proper backend APIs
   - Set up real payment processing
   - Implement actual user authentication

## Next Steps for Production

To make this production-ready, consider implementing:

- **Real Backend API** (Node.js, Python, etc.)
- **Database Integration** (PostgreSQL, MongoDB)
- **Payment Processing** (Stripe, PayPal)
- **Real-time Updates** (WebSockets, Server-Sent Events)
- **Image Upload** (AWS S3, Cloudinary)
- **Email Notifications** (SendGrid, Mailgun)
- **SMS Notifications** (Twilio)
- **Maps Integration** (Google Maps, Mapbox)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.