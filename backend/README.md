# Backend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
The `.env` file is already configured with the MongoDB connection string:
```
MONGODB_URI=mongodb+srv://sampleuser:MAwpUFzk08YjAtFB@cluster0.03lisnu.mongodb.net/taskmanager?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### 3. Start the Server
```bash
npm start
```

Or for development with auto-reload (requires nodemon):
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## Database Setup

The MongoDB database is already created with the connection string. The collections will be created automatically when you create the first document.

### To manually verify connection:
1. Check MongoDB Atlas: https://www.mongodb.com/cloud/atlas
2. Database: `taskmanager`
3. Collections will appear after first API call

## Project Structure

```
backend/
├── config/
│   └── database.js           # MongoDB connection
├── controllers/
│   └── taskController.js     # Request handlers
├── models/
│   ├── Task.js              # Task schema
│   └── User.js              # User schema
├── routes/
│   └── taskRoutes.js        # API routes
├── utils/
│   └── emailService.js      # Email notification
├── server.js                # Express app
├── package.json             # Dependencies
└── .env                     # Configuration
```

## Available API Endpoints

### Task Operations
- `POST /api/tasks` - Create new task
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `GET /api/tasks/status/:status` - Get tasks by status
- `GET /api/tasks/dashboard/stats` - Get dashboard statistics
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Change task status
- `PATCH /api/tasks/:id/assign` - Assign task and send notification
- `DELETE /api/tasks/:id` - Delete task

### Health Check
- `GET /api/health` - Server health status

## Task Workflow States

1. **Unassigned** - Initial state, no one assigned
2. **Assigned** - Task assigned to a person (triggers email notification)
3. **In Progress** - Currently being worked on
4. **Closed** - Task completed

## Email Notifications

When a task is assigned (status changes to "Assigned"), the email service logs:
```
╔════════════════════════════════════════════╗
║         EMAIL NOTIFICATION SENT            ║
╠════════════════════════════════════════════╣
║ To: [assigned_to]
║ Subject: New Task Assigned
║ Task: [task_title]
║ Description: [task_description]
╚════════════════════════════════════════════╝
```

## Testing with Postman

### Create a Task
```
POST http://localhost:5000/api/tasks
Content-Type: application/json

{
  "task_title": "Fix Login Bug",
  "task_description": "Users cannot login with Google OAuth",
  "assigned_to": "",
  "priority": "Critical",
  "due_date": "2026-01-10",
  "client_name": "TechCorp",
  "project_name": "Mobile App v2",
  "created_by": "Admin",
  "attachments": [],
  "notes": "Urgent - blocking users"
}
```

### Get Dashboard Stats
```
GET http://localhost:5000/api/tasks/dashboard/stats
```

### Get All Tasks
```
GET http://localhost:5000/api/tasks
```

### Get Tasks by Status
```
GET http://localhost:5000/api/tasks/status/Unassigned
GET http://localhost:5000/api/tasks/status/Assigned
GET http://localhost:5000/api/tasks/status/In%20Progress
GET http://localhost:5000/api/tasks/status/Closed
```

### Assign Task and Send Email
```
PATCH http://localhost:5000/api/tasks/{task_id}/assign
Content-Type: application/json

{
  "assigned_to": "John Doe"
}
```

## Error Handling

All endpoints return standard response format:
```json
{
  "success": true/false,
  "message": "Descriptive message",
  "data": {}
}
```

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ORM
- **cors** - Cross-origin support
- **dotenv** - Environment configuration
- **nodemailer** - Email service

## Troubleshooting

### MongoDB Connection Issues
- Verify connection string in .env
- Check MongoDB Atlas IP whitelist
- Ensure credentials are correct

### Port 5000 Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F
```

### Module Not Found
```bash
npm install
npm install --save-dev nodemon
```

## Next Steps

1. ✅ Backend is ready to use
2. Go to `/frontend` and follow frontend setup
3. Start both servers
4. Access application on `http://localhost:3000`
