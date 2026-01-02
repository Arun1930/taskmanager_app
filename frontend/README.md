# Frontend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm start
```

The application will open on `http://localhost:3000`

## Features

### Dashboard
- Real-time task counters for 4 status categories
- Click any metric to view tasks in that category
- Auto-refreshes every 5 seconds

### Task Management
- View tasks filtered by status
- Create new tasks with comprehensive details
- Update task status
- Delete tasks
- Change task assignment

### Task Creation Form
Fields:
- Task Title (required)
- Task Description
- Assigned To
- Priority (Low, Medium, High, Critical)
- Due Date
- Project Name
- Client Name
- Created By (required)
- Notes

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js       # Dashboard component
│   │   ├── TaskList.js        # Task list component
│   │   └── CreateTask.js      # Task creation form
│   ├── services/
│   │   └── taskService.js     # API communication
│   ├── styles/
│   │   ├── index.css          # Global styles
│   │   ├── App.css            # App styles
│   │   ├── Dashboard.css      # Dashboard styles
│   │   ├── TaskList.css       # Task list styles
│   │   └── CreateTask.css     # Form styles
│   ├── App.js                 # Main component
│   ├── App.css                # App styles
│   ├── index.js               # Entry point
│   └── index.css              # Global styles
├── package.json
└── .gitignore
```

## Component Overview

### Dashboard Component
- Displays 4 metric cards (Unassigned, Assigned, In Progress, Closed)
- Shows real-time task counts
- Clickable cards to drill-down into tasks
- Auto-refresh every 5 seconds

### TaskList Component
- Displays tasks for selected status
- Task cards with full details
- Status dropdown to change workflow
- Delete functionality
- Back button to dashboard

### CreateTask Component
- Modal form for new task creation
- All required fields with validation
- Error and success messages
- Auto-closes on success

## API Communication

The `taskService.js` module handles all API calls:
```javascript
- getDashboardStats()          // Get task counts
- getAllTasks()                // Get all tasks
- getTasksByStatus(status)     // Filter by status
- createTask(data)             // Create new task
- updateTaskStatus(id, status) // Update status
- assignTask(id, name)         // Assign to user
- deleteTask(id)               // Delete task
```

## Styling

### Design Features
- Modern gradient background
- Responsive grid layout
- Smooth animations
- Color-coded status indicators
- Mobile-first design

### Breakpoints
- Desktop: > 768px
- Tablet: 768px
- Mobile: < 480px

## Connecting to Backend

The frontend connects to backend on:
```
http://localhost:5000/api
```

Ensure backend is running before starting frontend.

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject configuration (not recommended)
npm eject
```

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend Connection Error
- Verify backend is running on port 5000
- Check CORS configuration in backend
- Review browser console for errors

### Styles Not Loading
- Clear browser cache: Ctrl+Shift+Delete
- Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

### npm install Issues
```bash
# Clear cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## Environment Variables

Optional `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Production Build

To create optimized production build:
```bash
npm run build
```

Output will be in `build/` folder, ready for deployment.

## Deployment Options

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Set API URL in environment
4. Deploy

### Netlify
1. Push to GitHub
2. Connect to Netlify
3. Set build command: `npm build`
4. Set publish directory: `build/`

### Traditional Hosting
1. Build: `npm run build`
2. Upload `build/` folder contents
3. Configure server for SPA routing

## Next Steps

1. ✅ Frontend is ready
2. Ensure backend is running on port 5000
3. Start frontend: `npm start`
4. Access on `http://localhost:3000`
5. Test all features
