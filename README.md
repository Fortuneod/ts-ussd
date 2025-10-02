# TypeScript USSD Application

This project is a basic USSD application built with Node.js, Express, and TypeScript. It demonstrates a simple USSD menu flow, input handling, and basic session management.

## Features
- USSD menu navigation
- Session management (in-memory)
- TypeScript for type safety

## Getting Started

### Prerequisites
- Node.js (v16 or later recommended)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

### USSD Endpoint
The main endpoint is `/ussd` (POST). You can test it using Postman or any HTTP client, simulating USSD gateway requests.

## Project Structure
- `src/` - TypeScript source files
- `dist/` - Compiled JavaScript output

## Scripts
- `dev` - Start development server with hot reload
- `build` - Compile TypeScript
- `start` - Run compiled app

## Notes
- This is a demo. For production, use a persistent session store (e.g., Redis).
- Replace the menu logic as needed for your use case.
