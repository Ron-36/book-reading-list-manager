# Readly — Book & Reading List Manager

A responsive Book & Reading List Manager built for the practical assignment.

## Tech stack

- React.js + TypeScript
- Vite
- Tailwind CSS
- Aceternity-inspired Spotlight UI
- Supabase Auth
- Supabase PostgreSQL
- Row Level Security (RLS)
- React Router
- React Hook Form
- Zod
- Lucide React
- Sonner

## Features

### Authentication
- Email/password signup
- Email/password login
- Supabase session persistence
- Protected `/books` and `/reading-list` routes
- Logout

### CRUD
- Add books
- Edit book details
- Update current page
- Change status
- Mark books as finished
- Rate finished books from 1–5
- Delete with confirmation modal

### Search & filtering
- Debounced title/author search
- Status filters:
  - All
  - To Read
  - In Progress
  - Finished

### Progress
The completion rate is calculated with `useMemo`:

`Finished Books / Total Books * 100`

It updates automatically after create, update and delete operations because the local `books` state changes.

### UX
- Responsive mobile-first layout
- Loading skeletons
- Empty states
- Success/error toast notifications
- Persistent dark mode using localStorage
- Accessible buttons and form labels

## Architecture

```text
src/
├── components/
│   ├── ui/
│   │   └── Spotlight.tsx
│   ├── AppShell.tsx
│   ├── BookCard.tsx
│   ├── BookFormModal.tsx
│   ├── ConfirmModal.tsx
│   ├── LoadingSkeleton.tsx
│   └── ProtectedRoute.tsx
├── context/
│   └── AuthContext.tsx
├── hooks/
│   ├── useBooks.ts
│   └── useDebounce.ts
├── lib/
│   ├── supabase.ts
│   └── utils.ts
├── pages/
│   ├── Login.tsx
│   ├── Signup.tsx
│   └── ReadingList.tsx
├── types/
│   └── book.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Compound Components

`BookCard` uses compound component properties:

```tsx
<BookCard.Header />
<BookCard.Progress />
<BookCard.Actions />
```

This keeps the card's presentation concerns modular and demonstrates the requested compound component pattern.

## Supabase setup

1. Create a Supabase project.
2. Enable Email/Password authentication.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase URL and publishable key.
5. Run `supabase/schema.sql` in the Supabase SQL Editor.
6. Start the app.

## Environment variables

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Do not expose service-role keys in a frontend application.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deployment

The project can be deployed to Vercel or another static hosting platform.

Add the same environment variables to the deployment environment.

For client-side routing, configure the host to serve `index.html` for application routes.

## Security

The frontend route guard is for navigation UX.

Database authorization is enforced by Supabase PostgreSQL RLS. Every `books` policy checks:

```sql
auth.uid() = user_id
```

Therefore users cannot read, create, update, or delete another user's books even if they manually alter client-side requests.

## Validation

Zod validates:

- Title is required
- Author is required
- Total pages must be greater than zero
- Current page cannot be negative
- Current page cannot exceed total pages
- Finished books must be at the final page
- Finished books require a 1–5 rating

## Responsive design

The interface is designed mobile-first and adapts across:

- Small phones
- Large phones
- Tablets
- Laptops
- Desktop screens

The book grid uses responsive Tailwind breakpoints and the forms/modal adapt to narrow screens.

## Suggested submission checklist

- [ ] Add Supabase credentials
- [ ] Run `supabase/schema.sql`
- [ ] Test signup/login
- [ ] Test protected routes
- [ ] Test create
- [ ] Test edit
- [ ] Test page progress
- [ ] Test Mark as Finished + rating
- [ ] Test search debounce
- [ ] Test status filters
- [ ] Test delete confirmation
- [ ] Test dark mode persistence
- [ ] Test mobile layout
- [ ] Run `npm run build`
- [ ] Create public GitHub repository
- [ ] Add screenshots to README
- [ ] Deploy to Vercel if desired
