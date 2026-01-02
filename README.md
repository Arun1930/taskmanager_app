# Task Manager - Full Stack MERN Application

## Overview
This is a comprehensive Task Management System built with the MERN stack (MongoDB, Express.js, React, Node.js). The application features a real-time dashboard, task workflow management, and email notifications.

## 📋 Project Structure

```
Taskmanager/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection configuration
│   ├── models/
│   │   ├── Task.js              # Task schema and model
│   │   └── User.js              # User schema and model
│   ├── controllers/
│   │   └── taskController.js    # Task business logic
│   ├── routes/
│   │   └── taskRoutes.js        # API routes
│   ├── utils/
│   │   └── emailService.js      # Email notification service
│   ├── .env                     # Environment variables
│   ├── .gitignore               # Git ignore file
│   ├── package.json             # Backend dependencies
│   └── server.js                # Express server entry point
│
└── frontend/
    ├── public/
    │   └── index.html           # HTML entry point
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.js      # Dashboard component
    │   │   ├── TaskList.js       # Task list component
    │   │   └── CreateTask.js     # Create task modal
    │   ├── services/
    │   │   └── taskService.js    # API calls
    │   ├── styles/
    │   │   ├── Dashboard.css     # Dashboard styles
    │   │   ├── TaskList.css      # Task list styles
    │   │   ├── CreateTask.css    # Create task styles
    │   │   └── index.css         # Global styles
    │   ├── App.js                # Main App component
    │   ├── App.css               # App styles
    │   ├── index.js              # React entry point
    │   └── index.css             # Global styles
    ├── .gitignore
    ├── package.json              # Frontend dependencies
    └── .env (optional)           # Frontend environment variables
```

## 📦 MongoDB Collections

The application uses the following MongoDB collections:

### 1. **tasks** (Primary Collection)
Stores all task information with the following schema:

```json
{
  "_id": "ObjectId",
  "task_title": "string (required)",
  "task_description": "string",
  "assigned_to": "string",
  "priority": "enum[Low, Medium, High, Critical]",
  "due_date": "date",
  "client_name": "string",
  "project_name": "string",
  "created_by": "string (required)",
  "attachments": ["string"],
  "notes": "string",
  "status": "enum[Unassigned, Assigned, In Progress, Closed]",
  "created_at": "date",
  "updated_at": "date"
}
```

### 2. **users** (Optional Collection)
Stores user/team member information:

```json
{
  "_id": "ObjectId",
  "name": "string (required)",
  "email": "string (required, unique)",
  "phone": "string",
  "role": "enum[Admin, Manager, Developer, User]",
  "created_at": "date"
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Cloud or Local)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
The `.env` file is already configured with:
```
MONGODB_URI=mongodb+srv://sampleuser:MAwpUFzk08YjAtFB@cluster0.03lisnu.mongodb.net/taskmanager?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

4. **Start the backend server:**
```bash
npm start
```
or for development with auto-reload:
```bash
npm run dev
```

The backend will start on: `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the React application:**
```bash
npm start
```

The frontend will start on: `http://localhost:3000`

## 🔧 API Endpoints

### Task Management Endpoints

#### Create Task
- **POST** `/api/tasks`
- **Request Body:**
```json
{
  "task_title": "string (required)",
  "task_description": "string",
  "assigned_to": "string",
  "priority": "Low|Medium|High|Critical",
  "due_date": "2026-01-15",
  "client_name": "string",
  "project_name": "string",
  "created_by": "string (required)",
  "attachments": ["url1", "url2"],
  "notes": "string"
}
```

#### Get All Tasks
- **GET** `/api/tasks`
- **Response:** Array of all tasks

#### Get Dashboard Statistics
- **GET** `/api/tasks/dashboard/stats`
- **Response:**
```json
{
  "success": true,
  "data": {
    "unassigned": 5,
    "assigned": 3,
    "inProgress": 2,
    "closed": 10,
    "total": 20
  }
}
```

#### Get Tasks by Status
- **GET** `/api/tasks/status/:status`
- **Parameters:** `status` - One of: Unassigned, Assigned, In Progress, Closed

#### Get Task by ID
- **GET** `/api/tasks/:id`

#### Update Task Status
- **PATCH** `/api/tasks/:id/status`
- **Request Body:**
```json
{
  "status": "Assigned|In Progress|Closed"
}
```

#### Assign Task to User
- **PATCH** `/api/tasks/:id/assign`
- **Request Body:**
```json
{
  "assigned_to": "user name"
}
```
- **Note:** This endpoint also triggers an email notification

#### Update Task
- **PUT** `/api/tasks/:id`
- **Request Body:** Any task fields to update

#### Delete Task
- **DELETE** `/api/tasks/:id`

## 🎯 Core Features

### 1. Dashboard
- Real-time task count display in 4 categories
  - Unassigned: Tasks not yet assigned
  - Assigned: Tasks assigned to team members
  - In Progress: Tasks being actively worked on
  - Closed: Completed tasks
- Click on any metric to view task details
- Auto-refreshes every 5 seconds

### 2. Task Drill-Down
- Click on dashboard metrics to view all tasks in that category
- Display key task information (title, description, assigned to, priority, etc.)
- Change task status using dropdown
- Delete tasks
- Back button to return to dashboard

### 3. Task Creation
- Modal form to create new tasks
- All 10 required fields with validation
- Initial status: "Unassigned"
- Real-time feedback on creation

### 4. Task Workflow
Tasks flow through 4 stages:
1. **Unassigned** → Initial state when created
2. **Assigned** → Task assigned to a team member (triggers email)
3. **In Progress** → Task is being worked on
4. **Closed** → Task is completed

### 5. Email Notifications
- Triggered when task status changes from "Unassigned" to "Assigned"
- Currently logs to server console (easily extensible to actual email)
- Shows notification with task details and assigned person

## 🧪 Testing with Postman

### Create a Task:
1. Open Postman
2. Set request type to **POST**
3. URL: `http://localhost:5000/api/tasks`
4. Go to Body tab, select `raw` and `JSON`
5. Paste sample data:
```json
{
  "task_title": "Design Homepage",
  "task_description": "Create responsive homepage design",
  "assigned_to": "",
  "priority": "High",
  "due_date": "2026-02-15",
  "client_name": "Acme Corp",
  "project_name": "Website Redesign",
  "created_by": "John Doe",
  "attachments": [],
  "notes": "Include mobile mockups"
}
```
6. Click Send

### Get Dashboard Stats:
1. Set request to **GET**
2. URL: `http://localhost:5000/api/tasks/dashboard/stats`
3. Click Send

### Get Tasks by Status:
1. Set request to **GET**
2. URL: `http://localhost:5000/api/tasks/status/Unassigned`
3. Click Send

## 🎨 Frontend Features

### Responsive Design
- Mobile-friendly layout
- Tablet optimized
- Desktop optimized
- Smooth animations and transitions

### User Interface
- Clean, modern design with gradient backgrounds
- Color-coded status indicators
- Priority badges
- Intuitive task cards
- Modal dialogs for task creation

### Interactive Elements
- Clickable dashboard metrics
- Status dropdown for workflow management
- Delete functionality with confirmation
- Real-time dashboard updates
- Loading states

## 🔐 Data Validation

### Backend Validation
- Required fields: `task_title`, `created_by`
- Enum validation for status and priority
- Date validation for due_date
- Type checking for all fields

### Frontend Validation
- Form validation before submission
- User feedback for errors
- Success messages for operations

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://sampleuser:MAwpUFzk08YjAtFB@cluster0.03lisnu.mongodb.net/taskmanager?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

## 🐛 Error Handling

- Try-catch blocks in all async operations
- Meaningful error messages
- Proper HTTP status codes
- Client-side error feedback

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Heroku (Backend)
1. Create a Heroku account and app
2. Add MONGODB_URI config var
3. Deploy using Git

### Vercel (Frontend)
1. Push frontend to GitHub
2. Connect to Vercel
3. Deploy automatically

## 📚 Tech Stack Details

### Backend
- **Express.js**: Web framework
- **Mongoose**: MongoDB ODM
- **CORS**: Cross-origin requests
- **Nodemailer**: Email notifications
- **Dotenv**: Environment variables

### Frontend
- **React 18**: UI library
- **Axios**: HTTP client
- **React Router**: Navigation
- **CSS3**: Styling with animations

## 🎓 Learning Points

This project demonstrates:
- RESTful API design
- CRUD operations
- MongoDB document design
- React component architecture
- State management
- Form handling
- Error handling
- Responsive design
- Email integration concepts
- Development workflow

## 📞 Support

For issues or questions:
1. Check the API endpoint documentation
2. Review console logs for errors
3. Verify MongoDB connection
4. Ensure ports 5000 and 3000 are available

---

**Created:** January 2026
**Version:** 1.0.0
