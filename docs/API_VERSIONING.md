# API Versioning Guide

## URL Structure

```
/api/v1/users
/api/v2/users
/api/v1/products
```

## Directory Structure

```
src/routers/
├── index.ts           # Main router
├── v1/
│   ├── index.ts       # v1 aggregator
│   ├── user.router.ts
│   └── product.router.ts
└── v2/
    ├── index.ts       # v2 aggregator
    └── user.router.ts # Updated user endpoints
```

## Adding a New Version

### Step 1: Create new version directory

```bash
mkdir src/routers/v2
```

### Step 2: Create version index file

```typescript
// src/routers/v2/index.ts
import { Router } from 'express';
import userRouter from './user.router';

const router = Router();
router.use('/users', userRouter);

export default router;
```

### Step 3: Register in main router

```typescript
// src/routers/index.ts
import v1Router from './v1';
import v2Router from './v2';

router.use('/v1', v1Router);
router.use('/v2', v2Router);
```

## Best Practices

### 1. **Never break existing versions**

- Keep v1 running while adding v2
- Deprecated versions should show warnings but still work

### 2. **Version only when needed**

- Breaking changes → New version
- New features → Same version (backward compatible)
- Bug fixes → Same version

### 3. **Share common code**

```typescript
// Same service/controller for both versions if logic is same
import { userService } from '@services/user.service';
```

### 4. **Document changes**

```typescript
// v2/user.router.ts
/**
 * User Router v2
 * Changes from v1:
 * - Added email verification
 * - Password requirements changed
 */
```

## Migration Strategy

### Gradual Migration

```
/api/v1/users      ← Keep for 6 months
/api/v2/users      ← New version
/api/v1/products   ← No changes needed
```

### Deprecation Notice

```typescript
router.get('/', (_req, res) => {
  res.setHeader(
    'X-API-Deprecated',
    'This version will be removed on 2026-12-31',
  );
  // ... rest of code
});
```

## Real-world Examples

**Stripe:**

- `/v1/customers`
- `/v1/charges`

**GitHub:**

- `/api/v3/repos`

**Twitter:**

- `/1.1/statuses`
- `/2/tweets`
