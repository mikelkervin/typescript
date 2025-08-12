# TypeScript Utility Library

Small collection of handy, well-typed utility functions in TypeScript.

## What you'll find
- `formatDate(date: Date): string` – returns `YYYY-MM-DD`
- `capitalize(str: string): string`
- `randomNumber(min, max): number`

## Setup
```bash
npm install
npm run build
```

## Usage
```ts
import { formatDate } from 'your-local-path';
console.log(formatDate(new Date()));
```
