NIE Summit is a centralized MERN stack platform developed for managing college clubs, events, and recruitment activities at NIE Mysuru.

Features
- User Authentication
- Role Based Access (Student / Club Lead / Admin)
- Club Event Management
- Recruitment Management
- Event Dashboard
- Responsive UI
- MongoDB Database Integration

Tech Stack
Frontend
- React.js
- Tailwind CSS
- Axios
- React Router DOM
Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

Frontend Setup
cd frontend
npm install
npm run dev

Backend Setup
cd backend
npm install
npm start

Environment Variables
Create a `.env` file inside backend folder:
```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Future Enhancements
- Email Notifications
- Event Registration System
- Admin Dashboard
- Club Analytics
- Image Uploads
