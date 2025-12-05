# Grace Community Church - Local Setup Guide

This is the high-fidelity frontend prototype for the Grace Community Church website. It is built with **React**, **Vite**, **Tailwind CSS**, and **TypeScript**.

## Prerequisites

Before running this on your laptop, ensure you have **Node.js** installed.
1. Download Node.js (LTS version recommended) from: https://nodejs.org/
2. Verify installation by opening your terminal (Command Prompt, PowerShell, or Terminal) and typing:
   ```bash
   node -v
   npm -v
   ```

## Installation & Running

1. **Unzip/Open the project** in VSCode.
2. Open the **Integrated Terminal** in VSCode (`Ctrl + ~` or `Terminal > New Terminal`).
3. Run the following commands:

### 1. Install Dependencies
This installs all the necessary libraries (React, Tailwind, Framer Motion, etc.).
```bash
npm install
```

### 2. Start the Development Server
This starts the local server.
```bash
npm run dev
```

4. You will see a URL (usually `http://localhost:5000` or `http://localhost:5173`).
5. **Ctrl + Click** that URL to open the website in your browser.

## Project Structure

- **`client/src/pages`**: Contains the main views (Home, Events, Profile, etc.).
- **`client/src/components`**: Reusable UI blocks (Navbar, Cards, Buttons).
- **`client/src/lib/mockData.ts`**: Contains the sample data (Events, Posts, Users). Edit this file to change the content shown on the site.
- **`client/src/lib/auth.ts`**: Simulates the authentication logic (Login/Register).

## Mock Credentials

To see different user views, use these emails to login (any password works):

- **Admin**: `admin@church.com`
- **Choir Member**: `choir@church.com`
- **Regular Member**: `member@church.com`

## Next Steps (Backend Integration)

Currently, this project runs entirely in the browser using "Mock Data". To make it a fully persistent application (saving data to a real database), you would typically connect this React frontend to a backend API (like Django, Node/Express, or Go).
