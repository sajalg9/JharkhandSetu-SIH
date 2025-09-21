# Jharkhand Setu - Tourism Platform

![Jharkhand Setu](frontend/src/assets/jharkhand-hero.jpg)

A comprehensive tourism platform for exploring the beautiful state of Jharkhand, India. Built for Smart India Hackathon (SIH) to promote tourism and showcase the rich cultural heritage, natural beauty, and hidden gems of Jharkhand.

## 🌟 Features

### Authentication System
- **Email/Password Authentication**: Secure user registration and login
- **Google OAuth Integration**: One-click sign-in with Google using Firebase
- **JWT-based Sessions**: Secure session management
- **Protected Routes**: Private areas accessible only to authenticated users

### Tourism Categories
- **Nature Tourism**: Explore waterfalls, forests, and natural landscapes
- **Cultural Tourism**: Discover tribal culture, arts, and traditions
- **Heritage Tourism**: Visit historical sites and monuments
- **Religious Tourism**: Sacred places and spiritual destinations
- **Adventure Tourism**: Trekking, camping, and outdoor activities
- **Hidden Gems**: Lesser-known beautiful locations

### User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean interface built with Tailwind CSS and shadcn/ui
- **Interactive Components**: Engaging user interface elements
- **Local Marketplace**: Platform for local artisans and businesses
- **Cultural Experiences**: Immersive content about Jharkhand's heritage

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

3. Create a `.env` file in the backend directory:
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

3. Create Firebase configuration file at `src/config/firebase.ts`:
```typescript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
```

4. Start the frontend development server:
```bash
npm run dev
```

## 🚀 Usage

1. **Access the Application**: Open your browser and navigate to `http://localhost:5173`

2. **Explore Tourism Categories**: Browse different types of tourism offerings in Jharkhand

3. **User Authentication**: 
   - Sign up with email/password or Google OAuth
   - Access personalized features and protected content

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

### Frontend
Configure Firebase in `src/config/firebase.ts` with your Firebase project credentials.

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/google` - Google OAuth authentication

### User Management
- `GET /api/user/profile` - Get user profile (protected)
- `PUT /api/user/profile` - Update user profile (protected)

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
