# Jharkhand Setu - Tourism Platform

![Jharkhand Setu](frontend/src/assets/jharkhand-hero.jpg)

A comprehensive tourism platform for exploring the beautiful state of Jharkhand, India. Built for Smart India Hackathon (SIH) to promote tourism and showcase the rich cultural heritage, natural beauty, and hidden gems of Jharkhand.

## 🌟 Features

### Authentication System
- **Role-Based Authentication**: Three user types - Tourist, Guide, and Admin
- **Email/Password Authentication**: Secure user registration and login
- **Google OAuth Integration**: One-click sign-in with Google using Firebase
- **JWT-based Sessions**: Secure session management with role validation
- **Admin Authorization**: Secure admin access with authorization codes
- **Protected Routes**: Role-based access control for different user types
- **User Profile Management**: LeetCode-style profile dropdown with role-specific features

### Tourism Categories
- **Nature Tourism**: Explore waterfalls, forests, and natural landscapes
- **Cultural Tourism**: Discover tribal culture, arts, and traditions
- **Heritage Tourism**: Visit historical sites and monuments
- **Religious Tourism**: Sacred places and spiritual destinations
- **Adventure Tourism**: Trekking, camping, and outdoor activities
- **Hidden Gems**: Lesser-known beautiful locations

### User Experience
- **Role-Based Dashboards**: Customized experiences for Tourists, Guides, and Admins
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean interface built with Tailwind CSS and shadcn/ui
- **Interactive Components**: Engaging user interface elements
- **Local Marketplace**: Platform for local artisans and businesses
- **Cultural Experiences**: Immersive content about Jharkhand's heritage
- **Admin Panel**: Administrative controls for platform management

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Hook Form** with Zod validation
- **Firebase SDK** for authentication
- **Axios** for API communication

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** enabled for cross-origin requests
- **Express middleware** for error handling

### Development Tools
- **ESLint** for code linting
- **TypeScript** for type safety
- **Git** for version control
- **Environment variables** for configuration

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account
- Firebase project for authentication

### Clone the Repository
```bash
git clone https://github.com/divamkant16/JharkhandSetu-SIH.git
cd JharkhandSetu-SIH
```

### Backend Setup
1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory using the example:
```bash
cp .env.example .env
```

Then edit the `.env` file with your actual values:
```env
MONGO=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

4. Start the backend server:
```bash
npm start
```

### Frontend Setup
1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory using the example:
```bash
cp .env.example .env
```

Then edit the `.env` file with your actual Firebase configuration values:
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

4. Start the frontend development server:
```bash
npm run dev
```

## 🚀 Usage

1. **Access the Application**: Open your browser and navigate to `http://localhost:5173`

2. **Explore Tourism Categories**: Browse different types of tourism offerings in Jharkhand

3. **User Authentication & Roles**: 
   - Sign up with email/password or Google OAuth
   - Choose your role: Tourist, Guide, or Admin (admin requires authorization code)
   - Access role-based dashboard and features
   - Manage profile through LeetCode-style dropdown

4. **Discover Destinations**: 
   - View detailed information about tourist spots
   - Learn about cultural experiences and local traditions
   - Find hidden gems and lesser-known locations

## 📁 Project Structure

```
JharkhandSetu-SIH/
├── backend/
│   ├── controllers/          # Route controllers
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── utils/               # Utility functions
│   ├── index.js             # Main server file
│   └── package.json
├── frontend/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── assets/          # Images and media
│   │   ├── components/      # React components
│   │   ├── contexts/        # React contexts
│   │   ├── data/            # Static data
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utility libraries
│   │   ├── pages/           # Page components
│   │   └── services/        # API services
│   │   ├── index.html
│   │   ├── package.json
│   │   └── vite.config.ts
├── package.json
└── README.md
```

## 🔧 Environment Variables

### Backend (.env)
```env
MONGO=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your-secure-jwt-secret
PORT=3000
```

### Frontend (.env)
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### Firebase Configuration
The Firebase configuration is automatically loaded from environment variables. No need to modify `firebase.ts` directly.

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration with role selection
- `POST /api/auth/signin` - User login with role validation
- `POST /api/auth/google` - Google OAuth authentication

### User Management
- `GET /api/user/profile` - Get user profile (protected)
- `PUT /api/user/profile` - Update user profile (protected)

### Role-Based Features
- Tourist Dashboard: Personalized travel recommendations
- Guide Dashboard: Booking management and profile showcase
- Admin Dashboard: Platform management and analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is created for Smart India Hackathon (SIH) and is open for educational and development purposes.

## 👥 Team

- **Developer**: Divam Kant
- **Project**: Smart India Hackathon 2025
- **Theme**: Tourism and Cultural Heritage

## 🙏 Acknowledgments

- **Smart India Hackathon** for the opportunity
- **Government of Jharkhand** for tourism data and support
- **Open Source Libraries** and their maintainers
- **Firebase** for authentication services
- **MongoDB Atlas** for database hosting

## 📞 Contact

For questions or support, please open an issue on GitHub or contact the development team.

---

**Explore Jharkhand with Jharkhand Setu - Where tradition meets technology!** 🏞️✨
