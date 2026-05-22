# 🎨 Thumblify AI — YouTube Thumbnail Generator

> Generate professional YouTube thumbnails in seconds using AI. Built with MERN stack + Stability AI.

![Thumblify Banner](https://via.placeholder.com/1280x400/08090d/5b7fe8?text=Thumblify+AI)

---

## ✨ Features

- 🤖 **AI Generation** — Stability AI XL generates stunning thumbnails from text prompts
- 🎨 **6 Styles** — Gaming, Tech, Education, Vlog, Podcast, Finance
- 💡 **AI Title Suggestions** — Auto-generates catchy YouTube titles
- 📁 **History** — All thumbnails saved to your personal library
- 🔐 **JWT Auth** — Secure login/register with protected routes
- 💳 **Credit System** — Free (10), Pro (100), Enterprise (500) credits/month
- 🖼️ **Cloudinary Storage** — Thumbnails stored in the cloud
- 📱 **Responsive** — Works on mobile, tablet, and desktop
- 🌙 **Dark/Light Mode** — Toggle between themes
- 🔄 **Drag & Drop Upload** — Reference image upload support

---

## 🗂️ Project Structure

```
thumblify/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── cloudinary.js       # Cloudinary + Multer config
│   ├── controllers/
│   │   ├── authController.js   # Auth logic (register, login, Google)
│   │   ├── thumbnailController.js  # AI generation + history
│   │   └── userController.js   # Profile + stats
│   ├── middleware/
│   │   ├── auth.js             # JWT middleware
│   │   └── errorHandler.js     # Global error handler
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Thumbnail.js        # Thumbnail schema
│   │   └── Plan.js             # Subscription plan schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── thumbnailRoutes.js
│   │   └── planRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js               # App entry point
│
└── frontend/                   # React.js + Tailwind CSS
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── common/
    │   │       ├── Navbar.js
    │   │       └── Footer.js
    │   ├── context/
    │   │   ├── AuthContext.js
    │   │   └── ThemeContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── Generator.js
    │   │   ├── History.js
    │   │   ├── Pricing.js
    │   │   ├── Profile.js
    │   │   ├── About.js
    │   │   └── Contact.js
    │   ├── styles/
    │   │   └── globals.css
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Cloudinary account (free tier works)
- Stability AI API key (optional — falls back to placeholder)

---

### 1. Clone & Install

```bash
# Clone the repo
git clone https://github.com/yourusername/thumblify.git
cd thumblify

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

### 2. Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/thumblify
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

STABILITY_API_KEY=sk-your-stability-ai-key

FRONTEND_URL=http://localhost:3000
```

---

### 3. Configure Frontend Environment

Create `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

### 4. Run the App

```bash
# Terminal 1 — start backend
cd backend
npm run dev

# Terminal 2 — start frontend
cd frontend
npm start
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🔑 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login user |
| GET | `/api/auth/me` | ✅ | Get current user |
| POST | `/api/auth/google` | ❌ | Google OAuth login |
| GET | `/api/user/profile` | ✅ | Get user profile |
| PUT | `/api/user/profile` | ✅ | Update profile |
| GET | `/api/user/stats` | ✅ | Dashboard stats |
| POST | `/api/thumbnail/generate` | ✅ | Generate thumbnail |
| GET | `/api/thumbnail/history` | ✅ | Get history (paginated) |
| DELETE | `/api/thumbnail/:id` | ✅ | Delete thumbnail |
| GET | `/api/plans` | ❌ | Get subscription plans |

---

## 🌐 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Push to GitHub, connect repo to Vercel
# Set REACT_APP_API_URL=https://your-api.onrender.com/api
```

### Backend → Render
1. Push to GitHub
2. Create new Web Service on Render
3. Set build command: `npm install`
4. Set start command: `node server.js`
5. Add all environment variables

### Database → MongoDB Atlas
1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Whitelist all IPs (0.0.0.0/0) for Render
3. Copy connection string to `MONGODB_URI`

---

## 🎨 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Storage | Cloudinary |
| AI | Stability AI (SDXL) |
| File Upload | Multer |
| HTTP Client | Axios |
| Routing | React Router DOM v6 |
| Notifications | React Hot Toast |
| Icons | React Icons |

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 💬 Support

- Email: hello@thumblify.ai
- Twitter: [@thumblifyai](https://twitter.com/thumblifyai)
- Issues: [GitHub Issues](https://github.com/yourusername/thumblify/issues)

---

Made with ❤️ by the Thumblify team
