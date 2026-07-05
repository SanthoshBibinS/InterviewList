# Interview Tracker

A full-stack Interview Tracker application for managing interview schedules, status, and history.

Users can create an account, login securely, and manage their personal interview records.

---

## Features

- User Signup and Login
- JWT Authentication
- Protected Pages
- Add Interview Details
- Update Interview Details
- Delete Interviews
- View Upcoming Interviews
- View Interview History
- Dashboard Statistics
- User Profile
- Private Data for Each User

---

## Tech Stack

### Frontend

- React.js
- React Router
- Context API
- Axios
- CSS Theme System

### Backend

- Python
- Flask
- Flask REST API
- JWT Authentication
- bcrypt

### Database

- MongoDB

---

## Project Structure

```text
interview-tracker/

├── backend/
│   ├── app.py
│   ├── database.py
│   ├── requirements.txt
│   ├── routes/
│   └── middleware/
│
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
```

---

# Setup

## 1. Clone Repository

```bash
git clone https://github.com/username/interview-tracker.git

cd interview-tracker
```

---

# Backend Setup

Go to backend folder:

```bash
cd backend
```

Create virtual environment:

```bash
python -m venv venv
```

Activate:

Linux / Mac:

```bash
source venv/bin/activate
```

Windows:

```bash
venv\Scripts\activate
```

Install packages:

```bash
pip install -r requirements.txt
```

Create `.env` file:

```env
MONGO_URI=mongodb://localhost:27017/

SECRET_KEY=your_secret_key
```

Run server:

```bash
python app.py
```

Backend runs on:

```text
http://localhost:5000
```

---

# Frontend Setup

Open another terminal.

Go to frontend:

```bash
cd frontend
```

Install packages:

```bash
npm install
```

Start React:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Database

Make sure MongoDB is running.

Linux:

```bash
sudo systemctl start mongod
```

---

## API Routes

Authentication:

```text
POST /api/auth/signup

POST /api/auth/login
```

Interviews:

```text
GET    /api/interviews/

POST   /api/interviews/add

PUT    /api/interviews/:id

DELETE /api/interviews/:id
```

---

## Environment Example

Create:

```text
backend/.env
```

Example:

```env
MONGO_URI=

SECRET_KEY=
```

---

## License

MIT License

Free to use and modify.
