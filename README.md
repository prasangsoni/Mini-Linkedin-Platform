# MiniLinkedIn - Community Platform with MongoDB

A Mini LinkedIn-like community platform built with modern web technologies, featuring user authentication, profile management, and a public post feed using MongoDB as the database.


## 📋 Features

### ✅ Core Features
- **User Authentication**: Register/Login with email & password using JWT
- **User Profiles**: Name, email, bio with profile pages
- **Public Post Feed**: Create and view text-only posts
- **Home Feed**: Display posts with author names and timestamps
- **Profile Pages**: View user profiles and their posts

### 🎯 Additional Features
- **Responsive Design**: Works on desktop and mobile
- **Real-time Updates**: Posts appear immediately after creation
- **User Navigation**: Easy navigation between home, profile, and post creation
- **Secure Authentication**: JWT-based authentication
- **Modern UI**: Clean, professional design with shadcn/ui components
- **MongoDB Integration**: Robust database with Mongoose ODM

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components

### Backend
- **Next.js API Routes**
- **MongoDB** (Database)
- **Mongoose** (ODM)
- **JWT** (Authentication)
- **bcryptjs** (Password hashing)

### Deployment
- **Vercel** (Frontend & API)
- **MongoDB Atlas** (Database)

## 🏗️ Setup Instructions

### Prerequisites
- Node.js 18+ installed
- MongoDB installed locally or MongoDB Atlas account
- Git

### 1. Clone the Repository
\`\`\`bash
git clone <your-repo-url>
cd mini-linkedin-mongodb
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB on your machine
2. Start MongoDB service
3. Create a database named "minilinkedin"

#### Option B: MongoDB Atlas (Recommended)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Replace `<password>` with your database password

### 4. Environment Variables

Create a \`.env.local\` file in the root directory:

\`\`\`env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/minilinkedin
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/minilinkedin

# JWT Secret (use a long, random string)
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
\`\`\`

### 5. Run the Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit [http://localhost:3000](http://localhost:3000) to see the application.

### 6. Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add the environment variables in Vercel dashboard
4. Deploy!

## 👥 Demo User Accounts

Create demo accounts through the registration form with these example credentials:

| Email | Password | Name |
|-------|----------|------|
| demo@example.com | demo123 | Demo User |
| john@example.com | john123 | John Doe |
| jane@example.com | jane123 | Jane Smith |

## 📁 Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts     # Login API
│   │   │   ├── register/route.ts  # Registration API
│   │   │   └── logout/route.ts    # Logout API
│   │   ├── posts/route.ts         # Posts CRUD API
│   │   ├── users/[id]/route.ts    # User profile API
│   │   └── me/route.ts            # Current user API
│   ├── page.tsx                   # Home feed
│   ├── login/page.tsx            # Login page
│   ├── register/page.tsx         # Registration page
│   ├── profile/[id]/page.tsx     # User profile pages
│   ├── create-post/page.tsx      # Post creation page
│   └── layout.tsx                # Root layout
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── navigation.tsx            # Navigation bar
│   ├── post-card.tsx            # Post display component
│   ├── create-post-button.tsx   # Post creation button
│   └── config-check.tsx         # Configuration checker
├── lib/
│   ├── mongodb.ts               # MongoDB connection
│   ├── auth.ts                  # JWT authentication utilities
│   ├── api-client.ts           # API client for frontend
│   └── models/
│       ├── User.ts              # User model
│       └── Post.ts              # Post model
└── README.md
\`\`\`

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs with salt for secure password storage
- **HTTP-Only Cookies**: Secure cookie storage for auth tokens
- **Input Validation**: Form validation and sanitization
- **HTTPS**: Secure connections in production
- **Environment Variables**: Sensitive data stored securely

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Loading States**: User feedback during operations
- **Error Handling**: Graceful error messages
- **Intuitive Navigation**: Easy-to-use interface
- **Professional Design**: LinkedIn-inspired clean design

## 🚀 Future Enhancements

- [ ] Like and comment system
- [ ] Image uploads for posts
- [ ] User connections/following
- [ ] Real-time notifications with Socket.io
- [ ] Search functionality
- [ ] Post categories/tags
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Data pagination
- [ ] Rate limiting

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Users
- `GET /api/me` - Get current user
- `GET /api/users/[id]` - Get user profile and posts

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/your-username/mini-linkedin-mongodb/issues) page
2. Create a new issue with detailed information
3. Contact: your-email@example.com

---

Built with ❤️ using Next.js, MongoDB, and modern web technologies.