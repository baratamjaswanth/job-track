JobTrack - Job Application Management System
============================================

A MERN stack web application that helps students and fresh graduates keep track of the companies they have applied to, the status of each application and their interview progress.

Project Overview
----------------

JobTrack lets a user save every job or internship application in one place. The user can add an application, update its status as the hiring process moves forward, search and filter the list, and see a dashboard with the number of applications in each stage. All data is stored in MongoDB.

Problem Statement
-----------------

While applying to many companies, students usually keep details in notes, screenshots or emails. It becomes hard to remember where they applied, which company asked for an assessment, and when an interview is due. JobTrack solves this by keeping all the details in one simple system.

Project Objectives
------------------

- Build a full stack application with React, Express, Node.js and MongoDB.
- Provide complete CRUD operations for job applications.
- Show live statistics on a dashboard.
- Validate input on both the frontend and the backend.
- Handle errors properly and show useful messages to the user.

Main Features
-------------

- Dashboard with total, applied, assessment, interview, selected and rejected counts
- Recent applications table on the dashboard
- Add, view, edit and delete applications (delete asks for confirmation)
- Search by company name or job role
- Filter by status and sort by application date
- Colored status labels
- Application details page with notes and company website
- Form validation with error messages
- Loading and error messages on every page
- Responsive layout with a sidebar that collapses on mobile

Technologies Used
-----------------

- Frontend: React.js (Vite), JavaScript, CSS3, Axios, React Router DOM, React Icons
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Tools: VS Code, npm, Git and GitHub, Postman

Project Folder Structure
------------------------

    JobTrack/
      backend/
        config/db.js
        controllers/applicationController.js
        middleware/errorMiddleware.js
        middleware/validateId.js
        models/Application.js
        routes/applicationRoutes.js
        server.js
        .env.example
        package.json
      frontend/
        src/
          components/   Sidebar, StatusBadge, Message, ApplicationForm
          pages/        Dashboard, Applications, AddApplication, EditApplication, ApplicationDetails, NotFound
          services/api.js
          styles/style.css
          App.jsx
          main.jsx
        index.html
        package.json
      screenshots/
      README.md
      .gitignore

Application Architecture
------------------------

The project has three layers.

1. React frontend: pages and components. It never talks to MongoDB directly. All requests go through services/api.js which uses Axios.
2. Express backend: routes receive the request, validateId checks the id format, the controller does the work, and the error middleware sends a proper JSON error.
3. MongoDB: the Mongoose model Application defines the fields, types and validation rules.

Flow of one request (adding an application):

    ApplicationForm -> api.js (POST /api/applications) -> route -> controller -> Mongoose model -> MongoDB
    MongoDB -> controller -> JSON response (201) -> React updates the list

Database model (Application):

| Field | Type | Notes |
|-------|------|-------|
| companyName | String | required, max 100 |
| jobRole | String | required, max 100 |
| location | String | required |
| applicationDate | Date | required |
| jobType | String | Internship or Full-time |
| status | String | Applied, Assessment, Interview, Selected, Rejected (default Applied) |
| notes | String | optional, max 1000 |
| companyWebsite | String | optional, must start with http:// or https:// |
| createdAt, updatedAt | Date | added automatically by Mongoose |

Installation Instructions
-------------------------

Requirements: Node.js 18 or above, npm, and MongoDB (local installation or a MongoDB Atlas account).

1. Clone the repository

        git clone <your-repository-link>
        cd JobTrack

2. Install backend packages

        cd backend
        npm install

3. Install frontend packages

        cd ../frontend
        npm install

MongoDB Configuration
---------------------

Inside the backend folder copy .env.example to a new file named .env

    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
    CLIENT_URL=http://localhost:5173

- For local MongoDB keep the MONGO_URI above and make sure the MongoDB service is running.
- For MongoDB Atlas, paste your own connection string in MONGO_URI. Never upload the .env file to GitHub (it is already in .gitignore).

The frontend has its own .env file (copy from .env.example) with the API address:

    VITE_API_URL=http://localhost:5000/api

How to Run
----------

Start the backend (terminal 1):

    cd backend
    npm run dev

You should see "MongoDB connected" and "Server running on port 5000".

Start the frontend (terminal 2):

    cd frontend
    npm run dev

Open http://localhost:5173 in the browser.

API Endpoints
-------------

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/applications | Get all applications. Query options: search, status, sort (newest or oldest), limit |
| GET | /api/applications/stats | Get count of applications by status |
| GET | /api/applications/:id | Get one application |
| POST | /api/applications | Create an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

Status codes used: 200 OK, 201 Created, 400 Bad Request (validation error or invalid id), 404 Not Found, 500 Server Error.

Example error response:

    { "message": "Validation failed", "errors": ["Company name is required"] }

Screenshots
-----------

Add your own screenshots to the screenshots folder after running the project and list them here.

    screenshots/dashboard.png
    screenshots/applications.png
    screenshots/add-application.png
    screenshots/details.png

Testing Performed
-----------------

Run each test on your own machine and write the real result in the last column before submitting.

| Test | How to test | Result |
|------|-------------|--------|
| Add an application | Fill the form and save | |
| Display saved applications | Open the Applications page, refresh the browser | |
| Edit an application | Change the status, save, check the details page | |
| Delete an application | Click delete, cancel once, then confirm | |
| Search | Type part of a company name or role | |
| Filter by status | Select Interview | |
| Sort by date | Switch Newest first and Oldest first | |
| Dashboard statistics | Compare counts with the table | |
| Invalid form input | Submit an empty form, wrong website link | |
| Invalid id | Open /api/applications/123 (expect 400) | |
| Missing record | Use a valid but unused id (expect 404) | |
| MongoDB failure | Stop MongoDB or use a wrong MONGO_URI and start the backend (expect error message and exit) | |
| Backend stopped | Stop the backend and refresh the frontend (expect error message on screen) | |

Known Limitations
-----------------

- There is no login system, so all users share the same data.
- No pagination, the full list is loaded at once.
- Deleting uses the browser confirm box instead of a custom popup.
- No automated test cases, testing was done manually.
- Interview date and time are not stored separately, they can only be written in the notes.

Code0 Usage Experience
----------------------

Write this section yourself with your real experience of using the Code0 VS Code extension. Describe 3 to 5 activities. For each one write:

- What you asked Code0 to do
- How it helped
- What you checked or tested yourself
- The final result

Activity 1:

Activity 2:

Activity 3:

Future Improvements
-------------------

- User login with JWT
- Interview date and reminders
- Pagination and export to CSV
