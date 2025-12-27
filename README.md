# 💬 Chat App - Real-Time Messaging Platform

A modern, full-stack real-time chat application with **Two-Factor Authentication (2FA)** using OTP, built with the MERN stack, Socket.IO, and beautiful UI components.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-ISC-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-19.1.1-61dafb.svg)

---

## ✨ Features

### 🔐 Security & Authentication
- **Two-Factor Authentication (2FA)** with OTP for both login and signup
- Email verification via beautiful HTML templates
- JWT-based authentication
- Secure password hashing with bcrypt
- 5-minute OTP expiry with auto-cleanup

### 💬 Real-Time Messaging
- Instant messaging with Socket.IO
- Online/Offline user status
- Real-time message delivery
- Image sharing in chats
- Message history

### 🎨 Modern UI/UX
- Beautiful, responsive design with TailwindCSS & DaisyUI
- Smooth animations and transitions
- Mobile-friendly interface
- Dark/Light theme support
- Professional OTP input component
- Toast notifications for user feedback

### 📸 Media Management
- Profile picture upload
- Image sharing in conversations
- Cloudinary integration with organized folder structure
- Optimized image delivery

---

## 🚀 Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **TailwindCSS 4** - Styling
- **DaisyUI** - UI components
- **Zustand** - State management
- **React Router** - Navigation
- **Socket.IO Client** - Real-time communication
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express 5** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.IO** - Real-time engine
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email service
- **OTP Generator** - OTP creation
- **Cloudinary** - Image storage
- **Cookie Parser** - Cookie handling
- **CORS** - Cross-origin support

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **MongoDB** (local or Atlas)
- **npm** or **yarn**
- **Gmail account** (for OTP emails)
- **Cloudinary account** (for image uploads)

---

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd CHAT_APP
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/chat-app
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chat-app

# JWT
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (Gmail)
MAIL_HOST=smtp.gmail.com
MAIL_USER=your-email@gmail.com
MAIL_PASS=your-gmail-app-password

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Client URL
CLIENT_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📧 Email Setup (Gmail)

To enable OTP emails, you need a Gmail App Password:

1. Go to your [Google Account](https://myaccount.google.com/)
2. Navigate to **Security** → **2-Step Verification**
3. Enable 2-Step Verification if not already enabled
4. Go to **App passwords**
5. Generate a new app password for "Mail"
6. Copy the 16-character password
7. Use this password in `MAIL_PASS` in your `.env` file

**Important:** Never use your actual Gmail password!

---

## ☁️ Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Go to your Dashboard
3. Copy your:
   - Cloud Name
   - API Key
   - API Secret
4. Add these to your `.env` file

All uploads will be stored in the `chatAPP/` folder automatically.

---

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Client runs on `http://localhost:5173`

### Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

---

## 📱 How to Use

### 1. **Sign Up**
- Navigate to the signup page
- Enter your full name, email, and password
- Click "Create Account"
- Check your email for a 6-digit OTP
- Enter the OTP to complete registration
- You're now logged in! 🎉

### 2. **Login**
- Enter your email and password
- Click "Sign in"
- Check your email for a 6-digit OTP
- Enter the OTP to complete login
- Access your chats! 💬

### 3. **Chat**
- Select a user from the sidebar
- Type your message
- Send images by clicking the image icon
- See real-time online/offline status
- Enjoy instant messaging! ⚡

### 4. **Profile**
- Click on your profile
- Upload a profile picture
- Update your information
- Changes are saved automatically

---

## 🔒 Security Features

### Two-Factor Authentication
- ✅ OTP sent via email for both login and signup
- ✅ 6-digit unique OTP generation
- ✅ 5-minute expiry with automatic cleanup
- ✅ One-time use only (deleted after verification)
- ✅ Resend OTP functionality
- ✅ Beautiful HTML email templates

### Password Security
- ✅ Bcrypt hashing with salt rounds
- ✅ Minimum 6 characters required
- ✅ Secure password storage

### Authentication
- ✅ JWT tokens with HTTP-only cookies
- ✅ Protected routes
- ✅ Session management
- ✅ Automatic token refresh

---

## 📂 Project Structure

```
CHAT_APP/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.js      # Authentication logic
│   │   │   └── message.controller.js   # Messaging logic
│   │   ├── models/
│   │   │   ├── user.model.js           # User schema
│   │   │   ├── message.model.js        # Message schema
│   │   │   └── otp.model.js            # OTP schema
│   │   ├── routes/
│   │   │   ├── auth.route.js           # Auth routes
│   │   │   └── message.route.js        # Message routes
│   │   ├── middleware/
│   │   │   └── auth.middleware.js      # JWT verification
│   │   ├── lib/
│   │   │   ├── db.js                   # Database connection
│   │   │   ├── socket.js               # Socket.IO setup
│   │   │   ├── cloudinary.js           # Cloudinary config
│   │   │   └── utils.js                # Utility functions
│   │   ├── utils/
│   │   │   ├── mailSender.js           # Email utility
│   │   │   └── emailTemplate.js        # HTML email template
│   │   └── index.js                    # Entry point
│   ├── .env                            # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── OTPInput.jsx            # OTP input component
│   │   │   ├── AuthImagePattern.jsx    # Auth page pattern
│   │   │   ├── ChatContainer.jsx       # Chat interface
│   │   │   ├── Sidebar.jsx             # User list
│   │   │   └── ...
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx           # Login with OTP
│   │   │   ├── SignUpPage.jsx          # Signup with OTP
│   │   │   └── HomePage.jsx            # Main chat page
│   │   ├── store/
│   │   │   ├── useAuthStore.js         # Auth state
│   │   │   └── useChatStore.js         # Chat state
│   │   ├── lib/
│   │   │   └── axios.js                # Axios config
│   │   ├── App.jsx                     # Main app component
│   │   └── main.jsx                    # Entry point
│   ├── .env                            # Environment variables
│   └── package.json
│
├── README.md                           # This file
├── OTP_IMPLEMENTATION.md               # OTP backend docs
├── FRONTEND_OTP_IMPLEMENTATION.md      # OTP frontend docs
├── QUICK_START_OTP.md                  # Quick start guide
└── UPDATES_SUMMARY.md                  # Recent updates
```

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Send OTP for signup | No |
| POST | `/api/auth/verify-signup-otp` | Verify OTP & create account | No |
| POST | `/api/auth/login` | Send OTP for login | No |
| POST | `/api/auth/verify-otp` | Verify OTP & login | No |
| POST | `/api/auth/send-otp` | Resend OTP | No |
| POST | `/api/auth/logout` | Logout user | Yes |
| GET | `/api/auth/check` | Check auth status | Yes |
| PUT | `/api/auth/updateProfile` | Update profile | Yes |

### Messages

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/messages/users` | Get all users | Yes |
| GET | `/api/messages/:id` | Get messages with user | Yes |
| POST | `/api/messages/send/:id` | Send message | Yes |

---

## 🎨 UI Components

### OTP Input Component
- 6 individual input boxes
- Auto-focus on next input
- Paste support (6-digit code)
- Backspace navigation
- Auto-submit when complete
- 5-minute countdown timer
- Resend OTP button
- Loading states
- Error handling

### Features:
- **Beautiful Design** - Gradient headers, icons, animations
- **Responsive** - Works on all screen sizes
- **Accessible** - Keyboard navigation support
- **User-Friendly** - Clear instructions and feedback

---

## 🧪 Testing

### Manual Testing Checklist

**Authentication:**
- [ ] Signup with OTP
- [ ] Login with OTP
- [ ] Resend OTP
- [ ] OTP expiry (wait 5 minutes)
- [ ] Invalid OTP handling
- [ ] Logout

**Messaging:**
- [ ] Send text message
- [ ] Send image
- [ ] Real-time message delivery
- [ ] Online/Offline status
- [ ] Message history

**Profile:**
- [ ] Upload profile picture
- [ ] Update profile
- [ ] View profile

---

## 🐛 Troubleshooting

### Common Issues

**OTP Email Not Received:**
- Check MAIL_HOST, MAIL_USER, MAIL_PASS in `.env`
- Verify Gmail App Password is correct
- Check spam folder
- Ensure 2-Step Verification is enabled

**Database Connection Error:**
- Verify MongoDB is running
- Check MONGODB_URI in `.env`
- Ensure network access (for Atlas)

**Cloudinary Upload Failed:**
- Verify Cloudinary credentials
- Check API key and secret
- Ensure folder permissions

**Socket Connection Failed:**
- Check if backend is running
- Verify CORS settings
- Check CLIENT_URL in backend `.env`

---

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🚀 Deployment

### Backend (Node.js)
- Deploy to: Heroku, Railway, Render, DigitalOcean
- Set environment variables
- Ensure MongoDB connection
- Configure CORS for production domain

### Frontend (React)
- Deploy to: Vercel, Netlify, Cloudflare Pages
- Build: `npm run build`
- Set VITE_API_URL to production backend URL

### Important:
- Use HTTPS in production
- Update CORS settings
- Set secure JWT_SECRET
- Configure production MongoDB
- Update CLIENT_URL in backend

---

## 📚 Documentation

Additional documentation available:
- **[OTP_IMPLEMENTATION.md](./OTP_IMPLEMENTATION.md)** - Backend OTP implementation details
- **[FRONTEND_OTP_IMPLEMENTATION.md](./FRONTEND_OTP_IMPLEMENTATION.md)** - Frontend OTP implementation details
- **[QUICK_START_OTP.md](./QUICK_START_OTP.md)** - Quick start guide for OTP features
- **[UPDATES_SUMMARY.md](./UPDATES_SUMMARY.md)** - Recent updates and changes

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- **Socket.IO** - Real-time communication
- **Cloudinary** - Image hosting
- **Nodemailer** - Email service
- **DaisyUI** - Beautiful UI components
- **TailwindCSS** - Utility-first CSS
- **MongoDB** - Database
- **React** - UI library

---

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the documentation files
3. Open an issue on GitHub
4. Contact the author

---

## 🎯 Future Enhancements

- [ ] Group chat functionality
- [ ] Voice/Video calls
- [ ] Message reactions
- [ ] File sharing (documents, videos)
- [ ] Message search
- [ ] User blocking
- [ ] Read receipts
- [ ] Typing indicators
- [ ] Push notifications
- [ ] SMS OTP as alternative
- [ ] Social media login
- [ ] End-to-end encryption

---

## ⭐ Star History

If you find this project useful, please consider giving it a star! ⭐

---

**Made with ❤️ and ☕**

**Status:** ✅ Production Ready | 🔒 Secure | 🚀 Fast | 📱 Responsive
