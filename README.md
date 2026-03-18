# Node.js + Express + TypeScript Template

Production-ready template for building REST APIs with Node.js, Express, and TypeScript.

## Features

- **TypeScript** - Type safety and modern JavaScript features
- **Express** - Fast, minimalist web framework
- **Nodemon** - Auto-reload during development
- **ESLint + Prettier** - Code linting and formatting
- **Winston** - Structured logging
- **Zod** - Schema validation
- **Security** - Helmet, CORS, HPP, Rate limiting
- **Error Handling** - Centralized error handling with custom ApiError class
- **Clean Architecture** - Controllers, Services, Routes separation

## Project Structure

```
src/
├── config/         # Configuration and environment variables
├── controllers/    # Route controllers
├── middlewares/    # Custom middleware
├── routes/         # API routes
├── services/       # Business logic
├── types/          # TypeScript type definitions
├── utils/          # Utility functions and helpers
├── app.ts          # Express app setup
└── server.ts       # Server entry point
```

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run format` | Format code with Prettier |
| `npm run typecheck` | Run TypeScript type checking |

## API Endpoints

### Health Check

- `GET /api/v1/health` - Get service health status
- `GET /api/v1/health/ping` - Simple ping endpoint

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `API_PREFIX` | API route prefix | `/api/v1` |
| `CORS_ORIGIN` | CORS allowed origins | `*` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) | `900000` |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |
| `LOG_LEVEL` | Logging level | `info` |

## Adding New Features

### Creating a new endpoint

1. Create a service in `src/services/`
2. Create a controller in `src/controllers/`
3. Create routes in `src/routes/`
4. Register routes in `src/routes/index.ts`

### Adding validation

```typescript
import { validate, z } from '../middlewares';

const createUserSchema = {
  body: z.object({
    email: z.string().email(),
    name: z.string().min(2),
  }),
};

router.post('/users', validate(createUserSchema), userController.create);
```

## License

MIT
