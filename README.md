# ChatApp

A full-stack real-time chat application built with **React Native (Expo)** and **Node.js**.

## 🚀 Features

- **User Authentication**: Secure Register and Login functionality using JWT.
- **Real-time Messaging**: Instant message delivery powered by Socket.io.
- **Conversations**: Create new conversations and view existing ones.
- **Profile Management**: View and manage user profiles.
- **Cross-Platform**: Works on Android, iOS, and Web (via Expo).

## 📸 Screenshots

![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.42.23.png>)
![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.42.33.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.42.38.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.49.19.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.52.34.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.52.46.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.52.59.png>)
![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.53.11.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.53.17.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.55.22.png>) ![alt text](<Simulator Screenshot - iPhone 13 mini - 2026-03-03 at 11.55.34.png>)

## 🛠️ Tech Stack

### Frontend

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)
- **State/Communication**: Axios, Socket.io-client

### Backend

- **Server**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **Real-time**: Socket.io
- **Security**: JWT (JSON Web Tokens), Bcrypt.js

## 📂 Project Structure

```text
ChatApp/
├── backend/            # Express server and MongoDB models
│   ├── config/         # DB connection logic
│   ├── controllers/    # Request handlers
│   ├── modals/         # Mongoose schemas (Models)
│   ├── routes/         # API endpoints
│   ├── socket/         # Socket.io event logic
│   └── index.ts        # Server entry point
├── frontend/           # Expo mobile app
│   ├── app/            # Application screens (Expo Router)
│   ├── components/     # Reusable UI components
│   ├── contexts/       # React Context providers
│   ├── services/       # API calling services
│   └── socket/         # Socket.io client initialization
└── README.md           # Project documentation
```

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [npm](https://www.npmjs.com/)
- Expo Go (on your mobile device) or an emulator.

### Setup Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your credentials:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Setup Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npm start
   ```
4. Open the app via Expo Go (QR code) or by pressing `a` (Android) / `i` (iOS).

## 🔑 Environment Variables

The backend requires the following variables in a `.env` file:

- `PORT`: Port number for the server (e.g., `3000`).
- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: Secret key for JWT signing.

---

_Created for the ChatApp project._
