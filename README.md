# Tablya Mobile App 🍽️

A React Native mobile application for a homemade food delivery platform connecting customers with home cooks and delivery personnel.

## 📱 Overview

Tablya is a complete food delivery ecosystem with three user roles:
- **Customers**: Browse homemade meals, place orders, and track deliveries
- **Delivery Personnel**: Accept and manage delivery orders with real-time support
- **Cookers**: (Web platform) Manage menus and orders

## ✨ Features

### For Customers
- 🔍 Browse homemade meals from local cooks
- 🛒 Shopping cart with real-time updates
- 📍 Address management with map integration
- 💳 Multiple payment methods
- 📦 Order tracking and history
- 🌓 Light/Dark theme support
- 👤 Profile management with avatar upload

### For Delivery Personnel
- 📋 Real-time order management
- 🗺️ Integrated maps for navigation
- 📊 Delivery statistics dashboard
- 🆘 **Support Button**: Quick WhatsApp access for reporting issues:
  - Road problems
  - Heavy traffic
  - Vehicle issues
  - Accidents
  - Customer unreachable
  - Other delivery issues
- 🔔 Order status updates

## 🛠️ Tech Stack

### Core
- **Framework**: React Native with Expo
- **Language**: JavaScript (React 19.1.0)
- **Navigation**: React Navigation (Native Stack & Bottom Tabs)
- **State Management**: Redux Toolkit with RTK Query
- **Backend**: Supabase (Authentication, Database, Storage)

### Key Libraries
- **UI/Icons**: Phosphor React Native
- **Forms**: React Hook Form + Yup validation
- **Maps**: Expo Location
- **Images**: Expo Image with caching
- **Storage**: AsyncStorage
- **Notifications**: React Native Toast Message
- **Animations**: React Native Reanimated

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for macOS) or Android Emulator
- Supabase account and project

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tablya-mobile-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on a platform**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## 📁 Project Structure

```
tablya-mobile-app/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── customer/   # Customer-specific components
│   │   ├── delivery/   # Delivery-specific components (SupportButton)
│   │   ├── forms/      # Form input components
│   │   └── settings/   # Settings components
│   ├── screens/        # Screen components
│   │   ├── customer/   # Customer screens
│   │   ├── delivery/   # Delivery screens
│   │   └── auth/       # Authentication screens
│   ├── layouts/        # Layout components (Navbar, etc.)
│   └── shared/         # Shared utilities and components
├── router/             # Navigation configuration
│   ├── customer/       # Customer navigation
│   └── delivery/       # Delivery navigation
├── lib/
│   ├── redux/         # Redux store and slices
│   │   ├── features/  # Redux slices (auth, theme, location)
│   │   └── APIs/      # RTK Query API endpoints
│   ├── service/       # Supabase service
│   └── validation/    # Yup validation schemas
├── assets/            # Images, fonts, styles
│   ├── fonts/        # Custom fonts
│   ├── images/       # App images
│   └── styles/       # StyleSheet definitions
└── App.jsx           # Entry point
```

## 🎨 Theming

The app supports both light and dark themes with a comprehensive color system:
- Theme state managed via Redux
- Persistent theme selection using AsyncStorage
- Theme colors accessible throughout the app via Redux selectors

## 🔐 Authentication

- Email/Password authentication via Supabase
- User roles: Customer, Delivery, Cooker
- Session management with AsyncStorage
- Active status verification for delivery personnel
- Automatic session refresh

## 🗺️ Key Features Implementation

### Support Button (Delivery Personnel)
Located in `src/components/delivery/SupportButton.jsx`:
- Floating action button with pulse animation
- Modal menu with issue categories
- WhatsApp integration with pre-filled messages
- User info automatically included in reports
- Support number: +20 102 145 9497

### Order Management
- Real-time order updates via Supabase subscriptions
- Order status tracking
- Filter orders by status
- Order history

### Location Services
- Address selection with map integration
- Current location detection
- Address storage and management

## 🔌 API Integration

The app uses RTK Query for efficient data fetching:
- `authSlice`: User authentication and session management
- `personalInfoSlice`: User profile operations
- `deliveryAPI`: Delivery-related endpoints
- `deliveryOrderAPI`: Order management for delivery personnel

## 📱 Platform Support

- **iOS**: Full support with tab bars and native navigation
- **Android**: Full support with material design components
- **Expo Go**: Development and testing

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web
```

### Code Style
- Functional React components with hooks
- Redux Toolkit for state management
- Component-level StyleSheet definitions
- Consistent file naming (PascalCase for components)

## 🔄 State Management

### Redux Store Structure
```javascript
{
  auth: {
    userData,
    isInitialized,
    loading,
    error
  },
  theme: {
    colors,
    mode,
    isLoading
  },
  location: {
    currentLocation,
    selectedAddress
  }
}
```

## 🌐 Backend (Supabase)

### Database Tables
- `users`: User profiles and authentication
- `orders`: Order data
- `delivery_orders`: Delivery assignments
- `meals`: Meal listings
- `addresses`: User addresses

### Storage Buckets
- `avatars`: User profile pictures
- `meals`: Meal images

## 🎯 Future Enhancements

- [ ] Push notifications for order updates
- [ ] Real-time chat between customer and delivery
- [ ] In-app payment gateway integration
- [ ] Rating and review system
- [ ] Promotional codes and discounts
- [ ] Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is part of an ITI Graduation Project.

## 👥 Team

Developed as part of the ITI Graduation Project

## 📞 Support

For issues or questions:
- Create an issue in the repository
- Contact support via WhatsApp: +20 102 145 9497 (for delivery personnel)

## 🙏 Acknowledgments

- Expo team for the excellent development platform
- Supabase for backend infrastructure
- React Native community for awesome libraries
- Phosphor Icons for beautiful icon set
