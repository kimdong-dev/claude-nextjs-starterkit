# Quick Start Guide

## 🚀 Get Started in 30 Seconds

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Visit `http://localhost:3000`

---

## 📝 Common Tasks

### Create a New Page
Create a new file in `src/app/`:

```typescript
// src/app/about/page.tsx
export default function About() {
  return <h1>About Us</h1>
}
```

Automatically available at `/about`

### Create a New Component
Create a file in `src/components/`:

```typescript
// src/components/MyComponent.tsx
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function MyComponent() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  )
}
```

### Use an Icon
From lucide-react:

```typescript
import { Heart, Share2, MessageSquare } from "lucide-react"

export function Post() {
  return (
    <div className="flex gap-4">
      <Heart size={20} />
      <Share2 size={20} />
      <MessageSquare size={20} />
    </div>
  )
}
```

### Add a New shadcn/ui Component
```bash
npx shadcn@latest add [component-name]
```

Examples:
```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add modal
```

### Style with TailwindCSS
Use utility classes:

```tsx
<div className="flex items-center gap-4 p-6 rounded-lg bg-slate-50 dark:bg-slate-900">
  <span className="text-lg font-semibold text-slate-900 dark:text-slate-50">
    Hello World
  </span>
</div>
```

### Create an API Route
Create a file in `src/app/api/`:

```typescript
// src/app/api/hello/route.ts
export async function GET(request: Request) {
  return Response.json({ message: 'Hello!' })
}

export async function POST(request: Request) {
  const data = await request.json()
  return Response.json({ received: data })
}
```

Available at `http://localhost:3000/api/hello`

---

## 🎨 Styling Tips

### Dark Mode
```tsx
<div className="bg-white dark:bg-slate-950">
  Works in light and dark modes
</div>
```

### Responsive Design
```tsx
<div className="text-sm sm:text-base md:text-lg lg:text-xl">
  Responsive text
</div>
```

### Using cn() Helper
```typescript
import { cn } from "@/lib/utils"

export function Button({ isActive, className }) {
  return (
    <button className={cn(
      "px-4 py-2 rounded",
      isActive && "bg-blue-500 text-white"
    )}>
      Click
    </button>
  )
}
```

---

## 📦 Useful Commands

```bash
# Development
npm run dev       # Start dev server

# Production
npm run build     # Build for production
npm start         # Start production server

# Code Quality
npm run lint      # Check code with ESLint
```

---

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [lucide Icons](https://lucide.dev)

---

## 💡 Example Component

```typescript
// src/components/ProductCard.tsx
'use client'

import { useState } from 'react'
import { Heart, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function ProductCard() {
  const [liked, setLiked] = useState(false)

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Amazing Product</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          This is an amazing product description
        </p>
        <div className="flex gap-2">
          <Button
            variant={liked ? "default" : "outline"}
            onClick={() => setLiked(!liked)}
          >
            <Heart size={16} className="mr-2" />
            {liked ? 'Liked' : 'Like'}
          </Button>
          <Button variant="outline">
            <Share2 size={16} className="mr-2" />
            Share
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
```

---

## 🚢 Deploy to Vercel

1. Push to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy

That's it! Your site is live.

---

## ❓ Need Help?

1. Check the [full README.md](./README.md)
2. Visit [Next.js Documentation](https://nextjs.org/docs)
3. Check component documentation links in README

Happy coding! 🎉
