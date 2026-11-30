# KaamMitra – Voice-First Job Matching Platform

## About the Project
KaamMitra is a voice-first job matching platform designed to connect daily-wage workers with employers in India.

It aims to make job searching easier for workers by allowing them to describe their skills, work preferences, and location using simple voice or text input.

## Key Features
- Voice-based worker input
- Worker details and skill extraction
- Job matching based on skills and location
- Worker and employer interfaces
- Multilingual interface support

## Technology Stack
- React
- TypeScript
- Vite
- CSS
- Docker

## Run Using Docker

### Requirements
- Docker Desktop installed

### Steps
1. Clone this repository.
2. Open a terminal in the project folder.
3. Run:

```bash
docker compose up --build -d
```

4. Open your browser and visit:

`http://localhost:3000`

To stop the application, run:

```bash
docker compose down
```

## Run Without Docker

Install Node.js, then run:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Note
This is a hackathon prototype. Any sample job listings or demonstration data should not be treated as verified real job vacancies.
