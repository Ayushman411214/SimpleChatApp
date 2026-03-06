# Simple Chat Application

This is a simple Node.js chat application built with Express and Socket.IO.

## Features

- Real-time chat functionality using Socket.IO.
- In-memory message history (keeps the last 100 messages).
- Simple web interface with basic XSS prevention.
- Users can specify a name or default to "Anonymous".

## Requirements

- Node.js
- npm

## Installation

1. Clone or download the repository.
2. Install the project dependencies:

   ```bash
   npm install
   ```

## Usage

1. Start the application server:

   ```bash
   node server.js
   ```

2. Open your web browser and navigate to `http://localhost:3000` (or the port specified in your environment variables).
3. Enter your name and start chatting!
