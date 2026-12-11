# DocSpace – Collaborative Document Editor

A lightweight, full-stack collaborative document editor inspired by Google Docs. DocSpace allows users to create, edit, manage, and share documents with other users through a simple and responsive web interface.

The application is built using the MERN stack (MongoDB, Express.js, React.js, and Node.js) with TipTap rich-text editing and JWT-based authentication.

## 🚀 Live Demo

- **Frontend:** https://doc-space-umber.vercel.app/
- **Login Page:** https://doc-space-umber.vercel.app/login
- **Dashboard:** https://doc-space-umber.vercel.app/dashboard
- **Backend API:** https://docspace-ckve.onrender.com/
- **Backend Health Check:** https://docspace-ckve.onrender.com/api/health

## 📌 Project Overview

DocSpace is a web-based document management application designed to provide users with a simple environment for creating and editing documents.

Users can register or log in, create documents, update document titles, edit content using rich-text formatting tools, and share documents with collaborators.

Documents are stored in MongoDB, allowing users to access their saved documents again after logging out and logging back in.

## ✨ Features

### 1. Authentication & Authorization
- User authentication using JWT.
- Secure password handling.
- Login and logout functionality.
- Protected routes for authenticated users.
- Token-based API authorization.

### 2. Document Management
- Create new documents.
- Rename existing documents.
- Edit document content.
- Delete documents.
- View previously created documents.
- Reopen saved documents.
- Automatic document saving.

### 3. Rich Text Editor

The editor is powered by TipTap.

Supported editing features include:
- Bold text.
- Italic text.
- Underline text.
- Headings.
- Paragraphs.
- Ordered lists.
- Bullet lists.

### 4. Document Sharing & Collaboration
- Share documents with other registered users using their email addresses.
- Give collaborators access to shared documents.
- Allow authorized collaborators to edit shared documents.
- Remove collaborator access.
- Control document access based on ownership and sharing permissions.

### 5. File Import
- Import `.txt` files.
- Import `.md` files.
- Read imported file content into the editor.
- File size validation.

### 6. Responsive User Interface
- Clean and simple interface.
- Responsive dashboard.
- Easy document navigation.
- User-friendly document editor.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- TipTap Rich Text Editor
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- CORS
- Helmet
- dotenv

### Development & Deployment Tools
- Visual Studio Code
- Git
- GitHub
- MongoDB Atlas
- Render (Backend Hosting)
- Vercel (Frontend Hosting)
- Postman

## 🏗️ Project Architecture

DocSpace follows a client-server architecture.

```text
                 DOCSPACE
                    |
          ---------------------
          |                   |
       Frontend             Backend
       (React.js)          (Node.js)
          |                   |
       Vercel              Express.js
                              |
                     -----------------
                     |               |
                 Auth Routes    Document Routes
                     |               |
                     -----------------
                              |
                           MongoDB
```

### Frontend
The React application provides the login interface, dashboard, document management screens, and rich-text editor.

### Backend
The Express.js server handles authentication, document operations, sharing, access control, and communication with MongoDB.

### Database
MongoDB stores user accounts, document content, ownership information, and collaborator access details.

## 📂 Project Structure

```text
DocSpace/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── seed.js
│   └── package.json
│
├── README.md
├── ARCHITECTURE.md
├── AI_WORKFLOW.md
└── SUBMISSION.md
```

*Note: The folder structure above describes the main project organization. Actual filenames may vary depending on the final repository.*

## ⚙️ Installation & Setup

Follow these steps to run DocSpace locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB database
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd DocSpace
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

Add the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB connection string and JWT secret with your own values.

Start the backend server:

```bash
npm run dev
```

The backend will run at:

http://localhost:5000

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at:

http://localhost:5173

### 4. Database Seeding

To insert the configured demo users and sample data into the database, run:

```bash
cd server
npm run seed
```

The seed script uses the MongoDB connection configured in the server environment.

**Important:** Check the seed script before running it against an existing database, because its behavior determines whether existing records are preserved or reset.

## 🔐 Demo Login Credentials

The following demo accounts are configured in the seed script:

| Role | Email | Password |
|---|---|---|
| Demo User | anurag@docspace.demo | Anurag@123 |
| Collaborator | collaborator@docspace.demo | Collaborator@123 |

Use these credentials to explore the application if the corresponding accounts have been seeded in the deployed database.

## 🌐 Deployment

DocSpace is deployed using Vercel and Render.

### Frontend Deployment – Vercel

1. Import the GitHub repository into Vercel.
2. Set the frontend root directory to `client`.
3. Select Vite as the framework.
4. Configure the build command:

```bash
npm run build
```

5. Set the output directory:

```text
dist
```

6. Add the production environment variable:

```env
VITE_API_URL=https://docspace-ckve.onrender.com/api
```

7. Deploy the application.

### Backend Deployment – Render

1. Create a new Web Service on Render.
2. Connect the GitHub repository.
3. Set the root directory to `server`.
4. Install command:

```bash
npm install
```

5. Start command:

```bash
npm start
```

6. Add the required environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=https://doc-space-umber.vercel.app
```

7. Deploy the backend service.

Make sure the frontend API URL and backend CORS origin are configured correctly.

## 🔗 API Overview

The backend exposes REST API routes for authentication and document management.

Base URL:

```text
https://docspace-ckve.onrender.com/api
```

### Authentication Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Login a user |
| GET | `/auth/me` | Get authenticated user |

### Document Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/documents` | Get accessible documents |
| POST | `/documents` | Create a document |
| GET | `/documents/:id` | Get a specific document |
| PATCH | `/documents/:id` | Update a document |
| DELETE | `/documents/:id` | Delete a document |
| POST | `/documents/:id/share` | Share a document |
| DELETE | `/documents/:id/share/:userId` | Remove collaborator access |

All protected document routes require a valid authentication token.

**Note:** These endpoints describe the intended application API structure. Verify the actual backend route definitions before relying on this table as API documentation.

## 🔒 Security Considerations

- JWT-based authentication.
- Password hashing.
- Protected API routes.
- Authorization checks for document ownership and collaborator access.
- Environment variables for sensitive configuration.
- CORS configuration for frontend-backend communication.
- Helmet middleware for additional HTTP security headers.

Never commit real MongoDB credentials, JWT secrets, or private environment variables to GitHub.

## 🧪 Testing & Verification

The application can be manually verified through the following workflows:

- User login and logout.
- Document creation and renaming.
- Rich-text content editing.
- Document auto-save and reopening.
- Collaborator sharing and access.
- Collaborator editing.
- TXT and Markdown file import.
- Document deletion.
- Protected dashboard access.
- Responsive layout checks.

Automated test coverage should be added and verified separately before claiming that the project has a passing automated test suite.

## 🚀 Future Improvements

- Real-time collaborative editing.
- Live collaborator presence.
- Comments and suggestions.
- Version history.
- Advanced document formatting.
- Export documents as PDF.
- Search and filter documents.
- Notifications for document sharing.
- More file import and export formats.

## 👨‍💻 Developer

**Anurag Chaurasiya**

B.Tech – Computer Science & Engineering

- **GitHub:** https://github.com/anurag91920
- **LinkedIn:** https://www.linkedin.com/in/anurag-chaurasiya-32a2442a5
- **Portfolio:** https://portfolio-ebon-tau-92.vercel.app/

## 📄 Project Documentation

Additional project documentation:

- `ARCHITECTURE.md` – Application architecture and technical design.
- `AI_WORKFLOW.md` – AI tools and development workflow.
- `SUBMISSION.md` – Assessment submission details.

## 📜 License

This project was developed as part of a technical assessment.

Unless a separate license is added to this repository, all rights are reserved by the project author.

---

**DocSpace – Create. Edit. Collaborate.**
