## Project Structure

```text
├── client/               # Frontend React code
│   ├── components/       # Reusable UI components
│   ├── pages/            # Page components
│   └── App.tsx           # Main application entry
├── server/               # Express API backend
│   ├── index.ts          # Main server setup (express config + routes)
│   └── node-build.ts     # Production server entry point
├── shared/               # Shared types and utility functions
└── dist/                 # Production build output
```

### Installation

Install the dependencies:

```bash
npm install
# or
npm i
```

```bash
npm run dev
```

Navigate to `http://localhost:8080/` in your browser.