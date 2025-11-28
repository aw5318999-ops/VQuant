# VQuant Monorepo

Fintech Platform - Monorepo Structure

## 📁 Structure

```
VQuant_System/
├── apps/
│   ├── web/          # Next.js 15 (App Router, TypeScript, Tailwind)
│   └── api/          # NestJS (TypeScript)
├── packages/
│   ├── types/        # @vquant/types - Shared type definitions
│   ├── core/         # @vquant/core - Core business logic
│   └── config/       # @vquant/config - Configuration settings
├── package.json      # Root workspace configuration
└── tsconfig.base.json # Base TypeScript configuration
```

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Development

Run web app (Next.js):
```bash
npm run dev:web
# or
cd apps/web && npm run dev
```

Run API (NestJS):
```bash
npm run dev:api
# or
cd apps/api && npm run start:dev
```

### Build

Build all packages and apps:
```bash
npm run build
```

Build specific app:
```bash
npm run build:web
npm run build:api
```

## 📦 Packages

### @vquant/types
Shared TypeScript type definitions used across the monorepo.

### @vquant/core
Core business logic and utilities for the VQuant platform.

### @vquant/config
Configuration and environment settings.

## 🔗 Path Aliases

Both `apps/web` and `apps/api` are configured to use path aliases:

- `@vquant/types` → `packages/types/src`
- `@vquant/core` → `packages/core/src`
- `@vquant/config` → `packages/config/src`

You can import these packages directly:

```typescript
import { User, Transaction } from '@vquant/types';
import { VQuantCore } from '@vquant/core';
import { getConfig } from '@vquant/config';
```

## 🛠️ Tech Stack

- **Monorepo**: npm workspaces
- **Web**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **API**: NestJS, TypeScript
- **Language**: TypeScript 5.3+


