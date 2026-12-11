DocSpace – Architecture
1. Overview
DocSpace is a browser-based document editor with a React frontend, an Express/Node.js API, and MongoDB persistence. The frontend communicates with the backend through HTTP requests. The editor uses TipTap to provide rich-text editing.
2. High-level architecture
Browser
  |
  | React UI / React Router
  | TipTap editor
  | Axios API client
  v
Express API (Node.js)
  |
  | Authentication and authorization
  | Document routes/controllers
  v
MongoDB (Mongoose)
  |
  +-- Users
  +-- Documents
3. Main components
Frontend
The client/ application is built with React and Vite.

Responsibilities:
- Render login, registration, dashboard, and document editor screens.
- Maintain the authenticated user session in the client.
- Call backend endpoints through the Axios API service.
- Display the user's documents and shared documents.
- Provide document editing and formatting through TipTap.
- Provide the interface for sharing and importing supported files.
Backend
The server/ application uses Node.js and Express.

Responsibilities:
- Expose authentication and document API routes.
- Validate incoming requests.
- Authenticate requests using JWT.
- Enforce document access rules.
- Read and write application data through Mongoose.
Database
MongoDB stores user and document data. Mongoose is used for schema modelling and database access.
4. Authentication flow
1. A user registers or logs in through the frontend.
2. The frontend sends the credentials to the authentication API.
3. The backend validates the credentials.
4. The backend returns an authentication token and user information.
5. The frontend stores the session token and attaches it to subsequent API requests.
6. Protected routes and backend middleware restrict access to authenticated users.
The backend must remain the authority for access control; hiding a button in the frontend is not a security boundary.
5. Document access model
A document has an owner and may have a list of users with whom it is shared.

Conceptually:
Document
├── title
├── content
├── owner
└── sharedWith[]
- The owner has ownership-level access to the document.
- A user listed in sharedWith can access the shared document according to the application's sharing rules.
- Users who are neither the owner nor an authorized collaborator should be denied access.
The backend should check the authenticated user's ID against the document owner and shared-user list for every read or write operation.
6. Editing and persistence flow
1. The editor loads a document using its document ID.
2. TipTap displays the document content.
3. The user edits text or applies formatting.
4. The frontend sends changes to the document API using the configured save behavior.
5. The backend checks access permissions and persists the updated content in MongoDB.
6. Reopening the document retrieves the saved content.
The user reported that autosave and reopen were working in the local application. Verify the deployed version, including refreshing after an edit, before final submission.
7. File import
The application supports importing .txt and .md files. The current described import behavior reads file text and creates editor content. Unless Markdown parsing has separately been implemented, do not describe this as full Markdown-to-rich-text conversion.
8. Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
Production configuration is supplied through hosting environment variables. The frontend API base URL points to the deployed backend API.
9. Important verification points
Before submission, verify:
- Unauthorized users cannot read or modify another user's private document.
- A collaborator can access only documents shared with them.
- Removing collaborator access prevents further access.
- The owner-only operations are enforced on the backend if the product rules require them.
- Autosave completes before navigating away or refreshing.
- Production environment variables contain no development secrets.