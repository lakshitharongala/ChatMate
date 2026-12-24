
# 💬 ChatMate – Real-Time Chat Application

ChatMate is a full-stack real-time messaging application designed to enable instant communication through global and private conversations. It provides an interactive messaging experience with online user tracking, typing indicators, persistent chat history, personalized profiles, and account management.

The application integrates a React frontend with a Spring Boot backend and MySQL database, utilizing WebSocket and STOMP for real-time communication.

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5.3-green)
![React](https://img.shields.io/badge/React-19-blue)
![MySQL](https://img.shields.io/badge/MySQL-Database-blue)
![WebSocket](https://img.shields.io/badge/WebSocket-STOMP-purple)
![JWT](https://img.shields.io/badge/JWT-Authentication-black)

---

## 📌 Project Overview

ChatMate is an interactive communication platform that allows registered users to connect and communicate in real time.

Users can participate in global conversations, exchange private messages, view online users, access previous conversations, and manage their personal profiles.

The project demonstrates full-stack application development, real-time communication, REST API integration, database persistence, user authentication, and account management.

---

## ✨ Key Features

### 💬 Real-Time Chat

- Global messaging between registered users.
- One-to-one private messaging.
- Instant message delivery using WebSocket and STOMP.
- Real-time typing indicators.
- Online user tracking.
- Interactive emoji picker.
- Message timestamps.
- Persistent global and private chat history.
- Automatic message updates without refreshing the page.

### 🔐 User Authentication

- User registration and login.
- JWT-based authentication.
- BCrypt password hashing.
- Protected application routes.
- User logout.

### 👤 Profile Management

- Personalized profile settings.
- Editable email address.
- Customizable user bio.
- Persistent profile information.
- Public user profile popups.
- Online and offline status indicators.
- Avatar-based profile access.

### 🛡️ Account Security

- Change password functionality.
- Current password verification.
- Password strength indicator.
- Password visibility toggle.
- New password validation.
- Authenticated API endpoints.
- Private message access control.
- Online user email privacy.

### 🗄️ Database Management

- MySQL database integration.
- Persistent user account information.
- Global and private message storage.
- Chat history retrieval.
- Persistent profile updates.
- BCrypt-hashed password storage.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Java 17, Spring Boot 3.5.3 |
| Database | MySQL |
| Security | Spring Security, JWT, BCrypt |
| ORM | Spring Data JPA, Hibernate |
| Real-Time Communication | WebSocket, STOMP, SockJS |
| API Integration | REST APIs, Axios, Fetch API |
| Routing | React Router |
| Build Tools | Maven, Vite, npm |
| Version Control | Git, GitHub |
| Development Tools | VS Code, MySQL Workbench |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B -->|REST APIs| C[Spring Boot Backend]
    B <-->|WebSocket and STOMP| C
    C --> D[Spring Security and JWT]
    C --> E[Spring Data JPA]
    E --> F[(MySQL Database)]
```

### Architecture Overview

- React handles the user interface and client-side interactions.
- Spring Boot manages application logic and REST API endpoints.
- WebSocket and STOMP enable instant bidirectional communication.
- Spring Security and JWT manage authentication and access control.
- MySQL stores user accounts, profiles, and chat messages.
- Spring Data JPA and Hibernate manage database operations.

---

## ⚡ How ChatMate Works

1. Users create an account and log in to the application.
2. The backend authenticates users using JWT.
3. A WebSocket connection is established for real-time communication.
4. Users can participate in global conversations or select another user for private messaging.
5. Messages are processed by the Spring Boot backend and delivered through WebSocket.
6. Chat messages are stored in MySQL for future retrieval.
7. Users can view previous conversations, manage profiles, and update account passwords.

---

## 📂 Project Structure

```text
ChatMate/
├── backend/
│   ├── src/main/java/com/example/realchatapplication/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── jwt/
│   │   ├── listener/
│   │   ├── model/
│   │   ├── repository/
│   │   └── service/
│   ├── src/main/resources/
│   │   └── application.yml
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── ReadMe.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Ensure the following software is installed:

- Java JDK 17
- Node.js 20.19+ or 22.12+
- npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/lakshitharongala/ChatMate.git
cd ChatMate
```

### 2. Configure MySQL Database

Open MySQL Workbench or the MySQL command-line client and execute:

```sql
CREATE DATABASE chatmate;
```

Hibernate automatically creates and updates the required database tables.

### 3. Configure Backend

Open a PowerShell terminal and navigate to the backend directory:

```powershell
cd backend
```

Configure the environment variables:

```powershell
$env:DATABASE_URL="jdbc:mysql://localhost:3306/chatmate"

$env:DATABASE_USER="root"

$env:DATABASE_PASSWORD=Read-Host "Enter MySQL password"

$env:JWT_SECRET=([guid]::NewGuid().ToString("N")+[guid]::NewGuid().ToString("N"))

$env:FRONTEND_URLS="http://localhost:5173"

$env:SERVER_PORT="8086"
```

Start the Spring Boot backend:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8086
```

### 4. Configure Frontend

Open another terminal from the project root:

```bash
cd frontend
npm ci
```

Create a `.env.local` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:8086
VITE_WS_URL=http://localhost:8086/ws
```

Start the React application:

```bash
npm run dev -- --port 5173 --strictPort
```

Open the application in your browser:

```text
http://localhost:5173
```

---

## 🔑 Environment Variables

### Backend Configuration

| Variable | Description |
|---|---|
| DATABASE_URL | MySQL JDBC connection URL |
| DATABASE_USER | Database username |
| DATABASE_PASSWORD | Database password |
| JWT_SECRET | JWT signing secret |
| FRONTEND_URLS | Allowed frontend origins |
| SERVER_PORT | Backend server port |

### Frontend Configuration

| Variable | Description |
|---|---|
| VITE_API_URL | Backend REST API URL |
| VITE_WS_URL | WebSocket connection endpoint |

Sensitive credentials are managed through environment variables and should never be committed to the repository.

---

## 🔗 REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/signup | Register a new user |
| POST | /auth/login | Authenticate user |
| POST | /auth/logout | Logout user |
| GET | /auth/getcurrentuser | Retrieve current user |
| GET | /auth/getonlineusers | Retrieve online users |

### Chat and Messaging

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/messages/global | Retrieve global chat history |
| GET | /api/messages/private | Retrieve private chat history |

### Profile Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profile | Retrieve personal profile |
| PUT | /api/profile | Update email and bio |
| GET | /api/profile/{username} | Retrieve public user profile |

### Account Security

| Method | Endpoint | Description |
|---|---|---|
| PUT | /api/security/change-password | Change account password |

---

## 📡 WebSocket Communication

ChatMate uses WebSocket and STOMP to establish real-time communication between the frontend and backend.

| Destination | Description |
|---|---|
| /ws | WebSocket connection endpoint |
| /app/chat.addUser | Register user presence |
| /app/chat.sendMessage | Send global messages |
| /app/chat.sendPrivateMessage | Send private messages |
| /topic/public | Receive global chat events |
| /user/queue/private | Receive private messages |

This architecture enables users to send and receive messages instantly without repeatedly refreshing the application.

---

## 🗄️ Database Design

### Users Table

Stores registered user account and profile information.

| Field | Description |
|---|---|
| User ID | Unique user identifier |
| Username | Registered username |
| Email | User email address |
| Password | BCrypt-hashed password |
| Bio | Personal profile description |
| Online Status | User presence status |

### Chat Messages Table

Stores global and private chat messages.

| Field | Description |
|---|---|
| Message ID | Unique message identifier |
| Sender | Message sender |
| Recipient | Private message recipient |
| Content | Message content |
| Message Type | Type of chat event |
| Timestamp | Message creation time |
| Color | User display color |

---

## 🧪 Testing and Validation

The following functionality has been manually tested during local development:

- User registration and login.
- Global chat communication.
- One-to-one private messaging.
- Real-time message delivery.
- Online user tracking.
- Persistent chat history.
- Personal profile retrieval.
- Bio updates and persistence.
- Password change functionality.
- Login using an updated password.
- Public user profile popups.
- Frontend and backend integration.
- MySQL database connectivity.

---

## 📚 Learning Outcomes

Through this project, I strengthened my understanding of:

- Full-stack web application development.
- React component-based architecture.
- Java and Spring Boot development.
- REST API design and integration.
- Real-time WebSocket communication.
- STOMP-based messaging.
- Spring Security and JWT authentication.
- MySQL database management.
- Spring Data JPA and Hibernate.
- Application debugging and exception handling.
- Frontend and backend integration.
- Application testing and validation.
- Git and GitHub version control.
- Environment-based configuration.

---

## 🌐 Project Links

### GitHub Repository

https://github.com/lakshitharongala/ChatMate

### Live Demo

Deployment pending.

---

## 👩‍💻 Project Contributor

### Lakshitha Rongala

Modified and Enhanced by Lakshitha Rongala.

Full-Stack Development | Real-Time Communication | Application Integration | Feature Enhancements | Debugging | Testing

**GitHub:** https://github.com/lakshitharongala

---

⭐ If you find this project useful, consider giving it a star!
