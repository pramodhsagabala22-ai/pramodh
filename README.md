
# 🎓 CampusEvents – College Event Registration System

CampusEvents is a web-based College Event Registration System developed using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

The application allows students to explore upcoming college events and register online. It also provides a foundation for administrators to manage events and student registrations.

## 🚀 Features

### Student Features
- View upcoming college events.
- Explore event dates and venues.
- Register for college events.
- Submit student details.
- Prevent duplicate registrations for the same event.
- Receive registration confirmation.

### Admin Features (Planned)
- Admin dashboard.
- Add, edit, and delete events.
- View registered students.
- Search and manage registrations.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Website styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database management |

## 📁 Project Structure

```text
CampusEvents/
│
├── models/
│   └── Registration.js
│
├── routes/
│   └── registrations.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd CampusEvents
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MongoDB

Create a MongoDB Atlas database.

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Replace the connection string with your actual MongoDB connection string.

### 5. Start the application

```bash
node server.js
```

### 6. Open the website

Visit:

http://localhost:3000

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/test` | Test backend connection |
| POST | `/api/registrations` | Register a student |

### Registration API Example

Request:

```json
{
  "name": "Rahul",
  "rollNumber": "23CS101",
  "email": "rahul@example.com",
  "department": "Computer Science",
  "eventName": "Technical Hackathon"
}
```

## 🗄️ Database

Database: MongoDB

Collection: registrations

Student registration details include:

- Student name
- Roll number
- Email address
- Department
- Event name
- Registration date

## 🔒 Security

- Environment variables are stored in `.env`.
- `.env` is excluded from GitHub using `.gitignore`.
- Backend validation is used for registration requests.
- Duplicate registrations are restricted.

## 🎯 Project Objective

The main objective of CampusEvents is to simplify the college event registration process by providing a centralized platform for students and administrators.

## 👨‍💻 Developed By

Student Name: Sagabala Venkata Pramodh

Department: CSE

College: Takshashila University

Project: College Event Registration System

## 📜 License

This project was developed for educational purposes.
