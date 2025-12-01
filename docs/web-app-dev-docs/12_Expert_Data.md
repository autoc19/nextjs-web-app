---

## **Expert Guidelines: Data Strategy & State Management**

**Role**: Backend-for-Frontend (BFF) Architect  
**Source**: *State Management with React Query* (Philosophy) \+ *Next.js App Router Docs* (Implementation)  
**Mandate**: Distinguish rigorously between Server State and Client State. Prioritize Server Components for fetching. Use Client Hooks only for interactivity.

---

## **1\. The Core Philosophy (From React Query)**

**"Server State is NOT State. It is a Cache."**

* **Wisdom**: Don't put API data in `useState` or Redux/Zustand. It is stale the moment it arrives.  
* **Rule**: Always treat remote data as **Read-Only Snapshots**.  
* **Strategy**: **Stale-While-Revalidate**. Show old data instantly, fetch new data in the background, update seamlessly.

---

## **2\. Implementation: Fetching Data (Read)**

## **🟢 Scenario A: Standard Data Fetching (90% of cases)**

* **Context**: Initial page load, SEO content, Dashboards.  
* **Modern Implementation**: **React Server Components (RSC)**.  
* **Pattern**:  
  tsx

*`// app/dashboard/page.tsx (Server Component)`*  
`import { db } from '@/lib/db';`

`export default async function Dashboard() {`  
  `// Direct DB access. No API route overhead. No client-side waterfalls.`  
  `const data = await db.posts.findMany();`  
  `return <PostList posts={data} />;`  
`}`

*   
* **Why**: It runs on the server. Zero bundle size. Zero latency waterfalls.

## **🟡 Scenario B: Live/Polling Data (10% of cases)**

* **Context**: Stock tickers, Chat apps, "Live" dashboards.  
* **Modern Implementation**: **TanStack Query v5** (Client Side).  
* **Pattern**:  
  tsx

*`// components/LiveTicker.tsx (Client Component)`*  
`'use client';`  
`import { useQuery } from '@tanstack/react-query';`

`export function LiveTicker() {`  
  `const { data } = useQuery({`  
    `queryKey: ['stock', 'AAPL'],`  
    `queryFn: fetchStockPrice,`  
    `refetchInterval: 1000, // Polling`  
  `});`  
  `return <div>{data?.price}</div>;`  
`}`

* 

---

## **3\. Implementation: Mutating Data (Write)**

## **🚫 Legacy Pattern (Don't Do This)**

* Creating `pages/api/create.ts`.  
* Using `fetch('/api/create', { method: 'POST' })` in a client component.  
* Manually updating local `useState`.

## **✅ Modern Standard: Server Actions**

**Philosophy**: "Call a function on the server, like it's a local function."

* **Pattern**:  
  tsx

*`// features/todo/actions/create.ts (Server Action)`*  
`'use server';`  
`import { revalidatePath } from 'next/cache';`  
`import { db } from '@/lib/db';`

`export async function createTodo(formData: FormData) {`  
  `await db.todo.create({ data: { text: formData.get('text') } });`  
  `revalidatePath('/dashboard'); // ⚡ Automatic Cache Invalidation`  
`}`

*   
* **Optimistic UI (The React Query "Magic", now Native)**:  
  tsx

*`// features/todo/components/AddTodo.tsx`*  
`'use client';`  
`import { useOptimistic } from 'react';`  
`import { createTodo } from '../actions/create';`

`export function AddTodo({ todos }) {`  
  `const [optimisticTodos, addOptimisticTodo] = useOptimistic(`  
    `todos,`  
    `(state, newTodo) => [...state, newTodo]`  
  `);`

  `return (`  
    `<form action={async (formData) => {`  
        `addOptimisticTodo({ text: formData.get('text') }); // ⚡ Instant Update`  
        `await createTodo(formData); // Server Sync`  
    `}}>`  
      `{/* Render optimisticTodos */}`  
    `</form>`  
  `);`  
`}`

* 

---

## **4\. Caching & Revalidation Strategy**

**Rule**: Explicitly define how long data stays fresh.

## **🟢 Static Data (Default)**

* **Behavior**: Fetched once at build time (or first request), cached indefinitely.  
* **Use Case**: Blog posts, Footer links.

## **🟡 Dynamic Data (On-Demand)**

* **Behavior**: Fetched on every request.  
* **Syntax**: `export const dynamic = 'force-dynamic'` (Route config) OR `no-store`.

## **🟣 Revalidatable Cache (The Sweet Spot)**

* **Behavior**: Cached until you say otherwise.  
* **Syntax**:  
  tsx

*`// Fetching with a Tag`*  
`fetch('https://api...', { next: { tags: ['products'] } });`

*`// Invalidating the Tag (in a Server Action)`*  
`revalidateTag('products');`

*   
* **Mandate**: Always use **Tags** for granular cache control. Avoid `revalidatePath` if it wipes too much (e.g., the whole layout).

---

## **5\. State Placement Decision Tree**

**Instruction**: When adding a new variable, ask:

1. **Is it from the DB?** \-\> **Server Component** (pass as props).  
2. **Is it UI state (isMenuOpen)?** \-\> **Client Component** (`useState`).  
3. **Is it global UI state (Theme)?** \-\> **Context API** (avoid Redux).  
4. **Is it complex server mutation?** \-\> **Server Action** \+ `useActionState`.

---

