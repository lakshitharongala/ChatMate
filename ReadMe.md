
# 💬 ChatMate – Real-Time Chat Application

ChatMate is a full-stack real-time messaging application that enables users to communicate through global and private conversations. It provides JWT-based authentication, persistent chat history, online user tracking, customizable user profiles, and password management.

## 🌐 Live Deployment

| Service | Link |
|---|---|
| Live Application | [Launch ChatMate](https://chatmate-frontend-byz2.onrender.com) |
| Backend Server | [Render Backend](https://chatmate-backend-d7dl.onrender.com) |
| GitHub Repository | [ChatMate](https://github.com/lakshitharongala/ChatMate) |

> The application uses free Render instances. Initial loading may take longer when the services are inactive. Database availability depends on the Railway hosting plan.

## ✨ Features

### Authentication and Security

- User registration and login
- JWT-based authentication
- Spring Security integration
- BCrypt password hashing
- HTTP-only authentication cookies
- Protected application routes
- Password change functionality
- Password strength indicator
- Password visibility toggle

### Real-Time Messaging

- Global chat room
- Private one-to-one messaging
- Real-time communication using WebSocket
- STOMP messaging protocol
- SockJS integration
- Online user tracking
- Typing indicators
- Emoji support
- Message timestamps
- Persistent global and private chat history

### User Profile Management

- Profile settings page
- Editable email address
- Customizable user bio
- Profile avatar with initials
- Bio character counter
- Public user profile popup
- Online and offline status
- Persistent profile information

### User Interface

- Modern dark-themed interface
- Responsive layout
- Interactive navigation
- Online users sidebar
- User-friendly registration and login forms
- Profile and security settings
- Form validation and feedback messages

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Backend | Java 17, Spring Boot |
| Security | Spring Security, JWT, BCrypt |
| Real-Time Communication | WebSocket, STOMP, SockJS |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| API Communication | REST APIs, Axios |
| Build Management | Maven, npm |
| Deployment | Docker, Nginx, Render, Railway |
| Version Control | Git, GitHub |
| Development Tools | VS Code, Postman |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B --> C[Nginx Reverse Proxy]
    C -->|REST API| D[Spring Boot Backend]
    C <-->|WebSocket / STOMP| D
    D --> E[Spring Security and JWT]
    D --> F[Spring Data JPA]
    F --> G[(MySQL Database)]

    subgraph Render
        B
        C
        D
        E
        F
    end

    subgraph Railway
        G
    end
```

## 📸 Application Screenshots

### Home Page

![Home Page](screenshots/MainPage.png)

### User Registration

![Registration](screenshots/SignUp.png)

### Login Page

![Login Page](screenshots/login-page.png)

### Global Chat

![Global Chat](screenshots/public-chat.png)

### Private Chat

![Private Chat](screenshots/private-chat.png)

### Online Users

![Online Users](screenshots/user-list.png)

### Emoji Picker

![Emoji Picker](screenshots/emoji-picker.png)

### Typing Indicator

![Typing Indicator](screenshots/typing-indicator.png)

## 📂 Project Structure

```text
ChatMate/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/example/realchatapplication/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── jwt/
│   │   │   │       ├── listener/
│   │   │   │       ├── model/
│   │   │   │       ├── repository/
│   │   │   │       └── service/
│   │   │   └── resources/
│   │   │       └── application.yml
│   │   └── test/
│   ├── Dockerfile
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── UserProfilePopup.jsx
│   │   ├── pages/
│   │   │   ├── MainPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── ChatArea.jsx
│   │   │   ├── PrivateChat.jsx
│   │   │   ├── ProfileSettings.jsx
│   │   │   └── SecuritySettings.jsx
│   │   ├── services/
│   │   │   └── authService.js
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── Dockerfile.dev
│   ├── nginx.conf
│   ├── docker-compose.yml
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
├── .gitignore
└── ReadMe.md
```

## ⚙️ Prerequisites

Before running the application locally, install:

- Java Development Kit (JDK) 17
- Node.js 22
- npm
- MySQL Server
- Git
- Maven or the included Maven Wrapper
- VS Code or IntelliJ IDEA

## 🚀 Local Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/lakshitharongala/ChatMate.git
cd ChatMate
```

### 2. Create the MySQL Database

Open MySQL and execute:

```sql
CREATE DATABASE IF NOT EXISTS chatmate;
```

Spring Boot automatically creates the required database tables through Hibernate.

### 3. Configure Backend Environment Variables

Navigate to the backend directory:

```bash
cd backend
```

For Windows PowerShell:

```powershell
$env:DATABASE_URL="jdbc:mysql://localhost:3306/chatmate"
$env:DATABASE_USER="root"
$env:DATABASE_PASSWORD=Read-Host "Enter MySQL password"
$env:JWT_SECRET=([guid]::NewGuid().ToString("N")+[guid]::NewGuid().ToString("N"))
$env:FRONTEND_URLS="http://localhost:5173"
$env:SERVER_PORT="8086"
```

### 4. Start the Backend

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8086
```

### 5. Configure the Frontend

Open a new terminal and navigate to the frontend directory.

```bash
cd frontend
npm ci
```

Create a `.env.local` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:8086
VITE_WS_URL=http://localhost:8086/ws
```

### 6. Start the Frontend

```bash
npm run dev -- --port 5173 --strictPort
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🔐 Environment Variables

### Backend

| Variable | Description |
|---|---|
| DATABASE_URL | MySQL JDBC connection URL |
| DATABASE_USER | Database username |
| DATABASE_PASSWORD | Database password |
| JWT_SECRET | Secret used for JWT signing |
| FRONTEND_URLS | Allowed frontend origins |
| SERVER_PORT | Backend application port |

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Backend REST API base URL |
| VITE_WS_URL | WebSocket connection endpoint |

Never commit database passwords, JWT secrets, or private environment files to GitHub.

## 📡 REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/signup | Register a new user |
| POST | /auth/login | Authenticate a user |
| POST | /auth/logout | Log out the current user |
| GET | /auth/getcurrentuser | Retrieve authenticated user |
| GET | /auth/getonlineusers | Retrieve online users |

### Messaging

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/messages/global | Retrieve global chat history |
| GET | /api/messages/private | Retrieve private chat history |

### Profile Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profile | Retrieve current user profile |
| PUT | /api/profile | Update email and bio |
| GET | /api/profile/{username} | Retrieve public user profile |

### Security

| Method | Endpoint | Description |
|---|---|---|
| PUT | /api/security/change-password | Change account password |

## 🔄 WebSocket Configuration

WebSocket endpoint:

```text
/ws
```

### Application Destinations

| Destination | Purpose |
|---|---|
| /app/chat.addUser | Register user presence |
| /app/chat.sendMessage | Send global messages |
| /app/chat.sendPrivateMessage | Send private messages |

### Subscription Destinations

| Destination | Purpose |
|---|---|
| /topic/public | Receive global messages |
| /user/queue/private | Receive private messages |

## 🗄️ Database Design

The application uses MySQL to store user information and chat messages.

### Users Table

Stores:

- User ID
- Username
- Email address
- Encrypted password hash
- User bio

### Chat Messages Table

Stores:

- Message ID
- Sender
- Recipient
- Message content
- Message type
- Message color
- Message timestamp

## ☁️ Cloud Deployment

ChatMate is deployed using Render and Railway with Docker-based deployment configurations.

### Frontend Deployment – Render

- React production build
- Docker multi-stage build
- Nginx web server
- Reverse proxy for REST APIs
- WebSocket proxy configuration
- Same-origin authentication support
- Client-side routing support

Live frontend:

https://chatmate-frontend-byz2.onrender.com

### Backend Deployment – Render

- Spring Boot application
- Java 17 runtime
- Maven-based build
- Docker container
- Environment-based configuration
- REST API and WebSocket services

Live backend:

https://chatmate-backend-d7dl.onrender.com

### Database Deployment – Railway

- Cloud-hosted MySQL database
- Dedicated ChatMate database
- Database-specific user permissions
- Environment-based database credentials
- Persistent user and message storage
- TLS-required database connection configuration

### Deployment Architecture

```mermaid
flowchart LR
    A[User] -->|HTTPS| B[Render Frontend]
    B --> C[Nginx Reverse Proxy]
    C <-->|HTTPS and WebSocket| D[Render Backend]
    D <-->|JDBC with TLS required| E[(Railway MySQL)]
```

## 🔧 Enhancements and Improvements

The application has been customized and enhanced with the following improvements:

- Profile settings with editable email and bio
- Password management with current password verification
- Password strength and visibility controls
- Public user profile popup
- Persistent global chat history
- Improved private message history retrieval
- Resolution of duplicate message issues
- Authentication error fixes
- WebSocket connection improvements
- User-specific private message delivery
- Restricted private chat history access
- Improved online user data privacy
- Environment-based application configuration
- Docker-based cloud deployment
- Nginx reverse proxy integration

## 🧪 Application Testing

The application has been tested for:

- User registration and login
- Global messaging
- Private messaging
- Online user tracking
- Global chat history
- Profile bio updates
- Password change functionality
- Public profile popup
- Backend compilation
- Frontend production build
- Frontend and backend cloud deployment
- Live registration and authentication
- Live real-time messaging

Local and cloud testing have been performed. Additional production security testing is recommended before unrestricted public use.

## 🎯 Project Highlights

- Full-stack application using React and Spring Boot
- Real-time bidirectional communication
- REST API integration
- JWT-based authentication
- Persistent MySQL database storage
- User profile and password management
- Docker-based deployment
- Cloud-hosted frontend and backend
- Nginx reverse proxy architecture
- Publicly accessible live demonstration

## 🔮 Future Enhancements

- File and image sharing
- Group chat rooms
- Message search
- Message read receipts
- Push notifications
- Profile picture uploads
- Voice and video calling

## 👩‍💻 Maintainer

**Lakshitha Rongala**

GitHub: [lakshitharongala](https://github.com/lakshitharongala)

## 📄 License

This project is based on an existing MIT-licensed ChatMate application.

Original project:
https://github.com/SAdhikary2/ChatMate-A-Real-Time-Chat-Application

The original copyright and MIT permission notice must be retained in accordance with the original license.

---

⭐ If you find this project useful, consider giving the repository a star.
