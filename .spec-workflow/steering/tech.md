# Technology Stack

## Project Type

Modern web application – an online education platform MVP built with the Next.js App Router architecture.

## Core Technologies

### Primary Languages
- **Language**: TypeScript (strict mode)
- **Runtime**: Node.js (latest LTS)
- **Package Manager**: pnpm

### Framework & Libraries

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | Next.js (App Router) | Full-stack React framework |
| **UI Library** | React 19 | Modern UI composition |
| **Styling** | Tailwind CSS 4 | Zero-runtime CSS |
| **Form Validation** | Zod | Shared schemas for client and server |
| **Form Handling** | React Hook Form (complex flows) | Client-side form orchestration |

### Application Architecture

**Modular Monolith** – code organized with Feature-Slice boundaries so each module can evolve independently while shipping together.

---

## 🚨 Technical Standards (100% aligned with Expert Guidelines)

### Source: `00_Master_Instruction.md` – Hierarchy of Truth

1. **🥇 Official Documentation First**: whenever Expert Guidelines conflict with official docs, defer to official docs.
2. **🥈 Expert Strategies Second**: follow the strategic concepts, but implement them using the latest APIs.
3. **Version Neutrality**: never hardcode version numbers; describe capabilities instead.

---

### Source: `01_Std_Nextjs.md` – Next.js Standards

#### Routing & Architecture
- ✅ **App Router only** (`app/` directory)
- ❌ **No `pages/` directory**
- ❌ **No `getServerSideProps`, `getStaticProps`, or `getInitialProps`**

#### File Conventions
| File | Purpose |
|------|---------|
| `layout.tsx` | Shared UI and persistent navigation |
| `page.tsx` | Route entry |
| `loading.tsx` | Suspense fallback |
| `error.tsx` | Error boundary (**must be a Client Component**) |
| `not-found.tsx` | 404 page |

#### Async Route Params (modern standard)
```typescript
// ✅ Correct: params arrive as a Promise
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  return <h1>{slug}</h1>;
}
```

#### Navigation Hooks
- ✅ `import { useRouter } from 'next/navigation'`
- ❌ `import { useRouter } from 'next/router'`

#### Data Fetching
- ✅ Use the native `fetch` API
- ✅ Await data directly inside Server Components
- ❌ Do not prime initial data in Client Components via `useEffect` + `fetch`

#### Server Actions
- ✅ All mutations (POST/PUT/DELETE) must run inside `'use server'` actions
- ✅ Route Handlers are reserved for webhooks or externally facing APIs

#### Request APIs (async access)
```typescript
// ✅ Correct: await cookies/headers
const c = (await cookies()).get('name');
const h = (await headers()).get('host');
```

---

### Source: `02_Std_React.md` – React Standards

#### Component Rules
- ✅ **Function components only**
- ❌ **No class components**
- ✅ **Default to Server Components**

#### When to use `'use client'`
Add it only when:
1. Using React hooks (`useState`, `useEffect`, etc.)
2. Wiring event handlers (`onClick`, `onChange`)
3. Touching browser APIs (`window`, `localStorage`)

#### Modern React APIs
| Legacy API | Modern API |
|------------|------------|
| `useContext(Context)` | `use(Context)` (safe inside conditionals)
| `forwardRef((props, ref) => ...)` | `function Input({ ref, ...props })`
| `useFormState` | `useActionState`

#### Form Handling
```typescript
'use client';
import { useActionState } from 'react';
import { useOptimistic } from 'react';
import { useFormStatus } from 'react-dom';
```

---

### Source: `10_Expert_Arch.md` – Architecture Guidance

#### Feature-Slice Directory Structure
```
src/
├── app/                 # Routing shell (thin)
│   ├── (marketing)/     # Marketing pages
│   ├── (platform)/      # Application surfaces
│   └── api/             # Webhooks only
├── features/            # Domain modules
│   ├── auth/            # Authentication module
│   │   ├── components/
│   │   ├── actions/
│   │   ├── hooks/
│   │   ├── api/
│   │   └── index.ts     # Public API barrier
│   └── shared/          # Shared domain core
├── components/          # Design system (pure UI)
│   ├── ui/              # Atomic components
│   └── layouts/         # Layout primitives
└── lib/                 # Infrastructure adapters
```

#### Strict Rules
1. **Public API Barrier**: other features may only import from `index.ts`.
2. **Colocation**: keep code inside the feature that uses it.
3. **Pages Orchestrate**: `page.tsx` files fetch data and compose components only.

---

### Source: `11_Expert_Code.md` – Code Quality

#### Single Responsibility Principle
- ❌ No "God Components" that fetch, transform, and render simultaneously.
- ✅ Separate the data layer (Server Components) from the view layer.

#### Solving Prop Drilling
- ✅ Prefer component composition (`children` or slots).
- ❌ Avoid meaningless prop relays.

#### Conditional Rendering
```typescript
// ✅ Preferred: guard clauses
if (isLoading) return <Loading />;
if (error) return <Error />;
if (!data) return null;
return <Data />;

// ❌ Avoid: deeply nested ternaries
{isLoading ? <Loading /> : error ? <Error /> : <Data />}
```

---

### Source: `12_Expert_Data.md` – Data Strategy

#### Core Philosophy
> "Server state is not state. It is a cache."

#### Data Fetching Strategy
| Scenario | Implementation |
|----------|----------------|
| Standard data (90%) | React Server Components |
| Real-time or polling data (10%) | TanStack Query v5 |

#### Data Mutations
- ✅ Server Actions with `revalidatePath` / `revalidateTag`
- ✅ Optimistic UI via `useOptimistic`
- ❌ No API Routes for form submissions

#### State Placement Decision Tree
1. From the database? → Server Component (pass via props)
2. UI-only state? → Client Component (`useState`)
3. Global UI state? → Context API
4. Complex server-side mutation? → Server Action + `useActionState`

---

### Source: `13_Expert_UI.md` – Design System Guidance

#### Visual Hierarchy
- ✅ Emphasize primary elements by softening secondary ones.
- ✅ Use shadows to define containers instead of borders.
- ❌ Avoid pure gray; use tinted neutrals.

#### Spacing Scale
- ✅ Use Tailwind spacing steps (4, 8, 12, 16, 24, 32, 48, 64).
- ❌ No magic numbers (e.g., `margin: 13px`).

#### Tailwind Implementation Rules
- Text colors: `text-slate-900` for headings, `text-slate-600` for body copy.
- Borders: `border-slate-200`.
- Border radius: stay consistent (`rounded-lg` for cards, `rounded-md` for buttons).

---

### Source: `14_Expert_Forms.md` – Form Handling

#### Decision Tree
| Complexity | Tool |
|------------|------|
| Simple mutations (sign-in, delete) | React 19 native hooks (`useActionState`) |
| Complex or dynamic (multi-step) | React Hook Form + Zod |

#### Shared Zod Schema
```typescript
// schema.ts – shared between client and server
export const signupSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Too short'),
});
```

#### Accessibility Requirements
- ✅ Every input must have a `<label htmlFor>` or `aria-label`.
- ✅ Error messages must reference inputs via `aria-describedby`.

---

### Source: `15_Expert_Perf.md` – Performance Optimization

#### Rendering Strategy
- ✅ **Streaming with Suspense**: show the layout instantly and stream slower data.
- ❌ No sequential blocking (do not wait for every dataset before rendering).

```typescript
// ✅ Instant Loading Shell
<Suspense fallback={<Skeleton />}>
  <SlowComponent />
</Suspense>
```

#### Image Optimization
- ✅ Use `next/image`.
- ✅ Remote images must define `width` and `height`.
- ✅ Use `fill` + `sizes` when dimensions are unknown.

#### Bundle Management
- ✅ Keep heavy libraries in Server Components when possible.
- ✅ Use `dynamic()` to lazily load heavy Client Components.

#### Font Optimization
- ✅ Use `next/font`.
- ❌ Do not link Google Fonts via CDN.

---

## Data Storage

### MVP Phase
- **Primary Storage**: Mock data (JSON / in-memory collections)
- **Session**: Cookie-based sessions managed via Server Actions

### Future Expansion
- **Database**: PostgreSQL with Prisma or Drizzle
- **Caching**: Redis
- **Auth**: NextAuth.js or Lucia

## Development Environment

### Build & Development Tools
- **Build System**: Next.js built-in toolchain
- **Package Management**: pnpm
- **Workflow**: `next dev` with Fast Refresh

### Code Quality Tooling
- **Static Analysis**: ESLint + TypeScript strict mode
- **Formatting**: Prettier (recommended)
- **Testing Framework**: Vitest + React Testing Library (recommended)

## Technical Decisions & Rationale

### Decision Log

1. **App Router instead of Pages Router**
   - Rationale: supports Server Components, streaming, and Server Actions out of the box.
   - Trade-off: steeper learning curve, but the long-term payoff is higher.

2. **Tailwind CSS instead of CSS-in-JS**
   - Rationale: zero runtime, friendly to Server Components.
   - Trade-off: requires utility-first thinking.

3. **Server Actions instead of API Routes**
   - Rationale: type-safe, less boilerplate, progressive enhancement by default.
   - Trade-off: debugging feels different compared to traditional REST endpoints.

4. **Zod for Validation**
   - Rationale: shared schemas across client and server plus strong TypeScript inference.
   - Trade-off: adds a dependency, but the benefits far outweigh the cost.

## Known Limitations

- **MVP Persistence**: relies on mock data with no real database yet.
- **Authentication Security**: simplified during MVP; production hardening required later.
- **Test Coverage**: potentially incomplete during MVP scope.
