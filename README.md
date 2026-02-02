# Express TypeScript MongoDB Starter

A production-ready Express.js starter template with TypeScript, MongoDB (Typegoose), and MVC architecture.

## 🚀 Features

- **TypeScript** - Type-safe code with latest TypeScript
- **Express.js** - Fast, minimalist web framework
- **MongoDB** - NoSQL database with Mongoose
- **Typegoose** - Type-safe MongoDB models
- **MVC Architecture** - Organized code structure
- **API Versioning** - URL-based versioning (v1, v2, etc.)
- **Validation** - Request validation with Joi
- **Error Handling** - Centralized error handling
- **Logging** - Winston logger with file support
- **Security** - Helmet, CORS enabled
- **Code Quality** - ESLint configured
- **Hot Reload** - Nodemon for development

## 📁 Project Structure

```
express-startup/
├── src/
│   ├── config/          # Configuration files
│   │   ├── config.ts    # App configuration
│   │   └── database.ts  # Database connection
│   ├── controllers/     # Request handlers
│   │   └── user.controller.ts
│   ├── middlewares/     # Custom middlewares
│   │   ├── error.middleware.ts
│   │   └── validation.middleware.ts
│   ├── models/          # Database models (Typegoose)
│   │   └── user.model.ts
│   ├── routers/         # Route definitions
│   │   ├── index.ts
│   │   └── v1/          # API version 1
│   │       ├── index.ts
│   │       └── user.router.ts
│   ├── schemas/         # Validation schemas (Joi)
│   │   └── user.schema.ts
│   ├── services/        # Business logic
│   │   └── user.service.ts
│   ├── types/           # TypeScript types
│   │   ├── express.types.ts
│   │   └── response.types.ts
│   ├── utils/           # Utility functions
│   │   ├── logger.util.ts
│   │   └── response.util.ts
│   ├── app.ts           # Express app setup
│   └── index.ts         # Application entry point
├── logs/                # Log files (auto-generated)
├── .husky/              # Git hooks (Husky)
│   ├── pre-commit       # Pre-commit hook (lint fix)
│   └── pre-push         # Pre-push hook (build + lint)
├── .env.example         # Environment variables template
├── .gitignore
├── eslint.config.mjs    # ESLint configuration
├── nodemon.json         # Nodemon configuration
├── package.json
├── tsconfig.json        # TypeScript configuration
└── README.md
```

## 🛠️ Setup

### Prerequisites

- Node.js >= 24.0.0 (LTS)
- pnpm >= 9.0.0
- MongoDB (local or Atlas)

### Installation

1. **Clone or use this template**

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Setup environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb://localhost:27017/your_database_name
   # or
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
   ```

4. **Run the application**

   Development mode (with hot reload):

   ```bash
   pnpm dev
   ```

   Production build:

   ```bash
   pnpm build
   pnpm start
   ```

## 📝 API Documentation

### Base URL

```
http://localhost:5000/api
```

### API Versioning

This project uses URL-based versioning. See [API Versioning Guide](docs/API_VERSIONING.md) for details.

```
/api/v1/users      ← Version 1
/api/v2/users      ← Version 2 (when needed)
```

### Endpoints

#### Health Check

```http
GET /api/health
```

#### Users (v1)

**Create User**

```http
POST /api/v1/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "isActive": true
}
```

**Get All Users**

```http
GET /api/v1/users?isActive=true
```

**Get User by ID**

```http
GET /api/v1/users/:id
```

**Update User**

```http
PUT /api/v1/users/:id
Content-Type: application/json

{
  "name": "John Updated"
}
```

**Delete User**

```http
DELETE /api/v1/users/:id
```

## 📦 Response Format

### Success Response

```json
{
  "success": true,
  "message": "Success message",
  "code": 200,
  "data": { ... }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error message",
  "code": 400,
  "data": {
    "messageForUser": "User-friendly message",
    "stack": "...",
    "endpoint": "/api/v1/users",
    "requestMethod": "POST",
    "functionName": "createUser"
  }
}
```

## 🔧 Development Guide

### Adding a New Feature

1. **Create Model** (`src/models/`)

   ```typescript
   import { prop, getModelForClass } from '@typegoose/typegoose';

   export class YourModel {
     @prop({ required: true })
     public field!: string;
   }

   export const YourModelModel = getModelForClass(YourModel);
   ```

2. **Create Validation Schema** (`src/schemas/`)

   ```typescript
   import Joi from 'joi';

   export const createSchema = Joi.object({
     field: Joi.string().required(),
   });
   ```

3. **Create Service** (`src/services/`)

   ```typescript
   export class YourService {
     async create(data: any) {
       return await YourModelModel.create(data);
     }
   }
   ```

4. **Create Controller** (`src/controllers/`)

   ```typescript
   export class YourController {
     async create(req: Request, res: Response) {
       const data = await yourService.create(req.body);
       sendSuccess(res, data, 'Created successfully', 201);
     }
   }
   ```

5. **Create Router** (`src/routers/`)

   ```typescript
   const router = Router();
   router.post('/', validate(createSchema), controller.create);
   export default router;
   ```

6. **Register Router** (in `src/routers/index.ts`)
   ```typescript
   import yourRouter from './your.router';
   router.use('/your-path', yourRouter);
   ```

## 🔐 Environment Variables

```env
# Application
NODE_ENV=development
PORT=5000
APP_NAME=Express Starter

# Database
MONGODB_URI=mongodb://localhost:27017/your_database_name

# API
API_VERSION=v1

# CORS (optional)
CORS_ORIGIN=*
```

## 📜 Scripts

```bash
pnpm dev          # Start development server with hot reload
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm lint:fix     # Fix ESLint errors
```

## 🔧 Code Quality & Git Hooks

### ESLint Configuration

The project uses ESLint v9 with the new flat config format (`eslint.config.mjs`). It includes:

- TypeScript-specific rules
- Code style enforcement (quotes, semicolons, etc.)
- Unused variable detection
- Modern ES2022 standards

### Husky Git Hooks

**Pre-commit Hook** (`.husky/pre-commit`)

- Automatically runs `pnpm lint:fix` before each commit
- Fixes linting errors and stages the changes
- Prevents commits with unfixable errors

**Pre-push Hook** (`.husky/pre-push`)

- Runs TypeScript compilation (`pnpm build`)
- Runs ESLint checks
- Prevents pushing code with type errors or linting issues

To bypass hooks (use sparingly):

```bash
git commit --no-verify  # Skip pre-commit
git push --no-verify    # Skip pre-push
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT

---

**Happy Coding! 🚀**
