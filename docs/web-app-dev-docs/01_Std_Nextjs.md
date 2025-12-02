`# Rule_Architecture_and_Routing`

`## **Rule_Architecture_and_Routing.md**`

`# Rule: Architecture & Routing Standards (Modern Next.js)`

`> **Scope**: Project Structure, Routing, Navigation, Layouts`  
`> **Core Principle**: App Router Only. Fully Asynchronous.`

`---`

`## 1. Stable Patterns (Long-term Stable)`  
`*AI knows these well. Enforce boundaries.*`

`### Constraints & Boundaries`  
``*   **Directory Structure**: strictly use the **App Router** (`app/` directory). The `pages/` directory is **FORBIDDEN**.``  
`*   **File Conventions**:`  
    ``*   `layout.tsx`: Shared UI (persists on navigation).``  
    ``*   `page.tsx`: Unique UI (routes).``  
    ``*   `loading.tsx`: Loading UI (Suspense fallback).``  
    ``*   `error.tsx`: Error UI (Error Boundary) - **Must be Client Component**.``  
    ``*   `not-found.tsx`: 404 UI.``  
``*   **Colocation**: You MAY colocate components, styles, and tests inside the `app/` directory folders. They are not routable unless named `page.tsx` or `route.ts`.``  
``*   **Root Layout**: Every route group (or root) MUST have a `layout.tsx` containing `<html>` and `<body>`.``

`---`

`## 2. Evolving Patterns (Changed Behaviors)`  
`*Concept logic has changed. Focus on the "Shift".*`

`### The Shift: Asynchronous Dynamic Parameters`  
`*   **The "Dao" (Logic)**: In the modern App Router architecture, the framework prepares for partial prerendering and request-time optimizations. Therefore, route parameters are no longer resolved synchronously. They are Promises that represent data that *will* arrive.`  
`*   **Impact**: Accessing `params` or `searchParams` directly without `await` will break the build or runtime logic. Both MUST be treated as Promises.`

`#### Diff: Dynamic Route Parameters`  
`| Feature | 🔴 OLD (Legacy) | 🟢 NEW (Modern Standard) |`  
`| :--- | :--- | :--- |`  
``| **`page.tsx` Props** | `props.params.slug` | `(await props.params).slug` |``  
``| **`searchParams`** | `props.searchParams.id` | `(await props.searchParams).id` |``  
``| **`layout.tsx` Props** | `props.params.lang` | `(await props.params).lang` |``  
``| **`generateMetadata`** | `params.slug` | `(await params).slug` |``

`#### Code Example (Correct Usage)`  
`// app/blog/[slug]/page.tsx`  
`export default async function Page({`  
  `params,`  
  `searchParams,`  
`}: {`  
  `params: Promise<{ slug: string }>`  
  `searchParams: Promise<{ [key: string]: string | string[] | undefined }>`  
`}) {`  
  `// 1. Await the promises first`  
  `const { slug } = await params;`  
  `const { sort } = await searchParams;`  

  `return <h1>Post: {slug}, Sort: {sort}</h1>;`  
`}`  

`text`  

`### The Shift: Navigation Hooks Location`  
`*   **The "Dao"**: The routing mechanism has moved from the "Page" concept to the "App" concept.`  
``*   **Constraint**: NEVER import from `next/router`.``

`#### Diff: Imports`  
`| Feature | 🔴 OLD (Legacy) | 🟢 NEW (Modern Standard) |`  
`| :--- | :--- | :--- |`  
``| **Hook Source** | `import { useRouter } from 'next/router'` | `import { useRouter } from 'next/navigation'` |``  
`| **Usage Context** | Works anywhere | **Client Components Only** |`

`---`

`## 3. Novel Patterns (Brand New / Emerging)`  
`*New concepts. Explain Why & How.*`

``### Concept: Type-Safe Routes (`typedRoutes`)``  
``*   **Why**: Prevents dead links at compile time. Next.js statically analyzes your `app/` directory to generate types for `Link`.``  
``*   **How**: Enabled via `experimental.typedRoutes: true` in config (if available).``  
`*   **Usage**:`  
    ```` ``` ````  
    `import Link from 'next/link';`

    `// AI Instruction: Always prefer static route strings that match the folder structure.`  
    `// If 'app/about/page.tsx' exists:`  
    `<Link href="/about">About</Link> // ✅ Valid`  
    `<Link href="/abut">About</Link>  // ❌ Type Error (if enabled)`  
    ```` ``` ````

``### Concept: `redirect()` in Server Components``  
`*   **Why**: Redirection is now a specialized Error that interrupts rendering, rather than a response object return.`  
`*   **How**:`  
    ``*   Import from `next/navigation`.``  
    `*   Call it anywhere in a Server Component or Server Action.`  
    ``*   **Important**: Do NOT wrap it in `try/catch` (unless you re-throw it), or the redirect will fail.``  
`*   **Usage**:`  
    ```` ``` ````  
    `import { redirect } from 'next/navigation';`

    `async function fetchProfile(id) {`  
      `const user = await db.user.find(id);`  
      `if (!user) {`  
        `// Stops execution immediately`  
        `redirect('/login');`  
      `}`  
      `return user;`  
    `}`  
    ```` ``` ````

``### Concept: Turbopack (Development Bundler)`  
`*   **Why**: Next.js 15 stabilizes Turbopack for significantly faster local development server startup and HMR updates.`  
`*   **How**: Use the `--turbo` flag in your `package.json` scripts.`  
`*   **Usage**:`  
    ```json
    "scripts": {
      "dev": "next dev --turbo"
    }
    ```

`# Rule_Data_and_State`

`## **Rule_Data_and_State.md**`

`# Rule: Data Fetching & State Management Standards (Modern Next.js)`

`> **Scope**: Data Fetching, Caching, Mutations, Form Handling, Request APIs`  
`> **Core Principle**: Native Web APIs first. Server Actions for mutations. Directive-based Control.`

`---`

`## 1. Stable Patterns (Long-term Stable)`  
`*AI knows these well. Enforce boundaries.*`

`### Constraints & Boundaries`  
``*   **Fetch API**: Use the native `fetch` API. Do not use `axios` unless specific features (like interceptors) are strictly required and cannot be met by `fetch`.``  
``*   **Async/Await**: Server Components are `async` functions. You can `await` data directly in the component body.``  
``*   **No `useEffect` for Data**: Do **NOT** use `useEffect` + `fetch` for initial data loading in Client Components. Fetch data in Server Components and pass it down as props.``  
``*   **No Legacy Methods**: `getServerSideProps`, `getStaticProps`, and `getInitialProps` are **STRICTLY FORBIDDEN**.``

`---`

`## 2. Evolving Patterns (Changed Behaviors)`  
`*Concept logic has changed. Focus on the "Shift".*`

`### The Shift: Asynchronous Request APIs`  
`*   **The "Dao" (Logic)**: Dynamic request data (Cookies, Headers) is only known at runtime. To support potential future optimizations (like partial pre-rendering), these accessors are now asynchronous to avoid blocking the main thread unnecessarily.`  
`*   **Impact**: Synchronous access will throw warnings or errors in strict mode.`

`#### Diff: Request Accessors`  
`| Feature | 🔴 OLD (Legacy) | 🟢 NEW (Modern Standard) |`  
`| :--- | :--- | :--- |`  
``| **Cookies** | `const c = cookies().get('name')` | `const c = (await cookies()).get('name')` |``  
``| **Headers** | `const h = headers().get('host')` | `const h = (await headers()).get('host')` |``  
``| **Draft Mode** | `const { isEnabled } = draftMode()` | `const { isEnabled } = await draftMode()` |``

`### The Shift: From "API Routes" to "Server Actions"`  
``*   **The "Dao"**: Instead of creating a separate HTTP endpoint (`app/api/route.ts`) just to handle a form submission, define a function that runs on the server and call it directly from your component.``  
``*   **Constraint**: Use Server Actions (`'use server'`) for **ALL** data mutations (POST, PUT, DELETE). Use Route Handlers (`app/api/...`) **ONLY** for webhooks or external public APIs.``

`---`

`## 3. Novel Patterns (Brand New / Emerging)`  
`*New concepts. Explain Why & How.*`

``### Concept: Directive-Based Caching (`'use cache'`)``  
``*   **Why**: Replaces the confusing `revalidate` segment config and `fetch` options (`next: { revalidate: 3600 }`) with a granular, directive-based model. It decouples caching rules from the network layer.``  
``*   **How**: Place `'use cache'` at the top of a file or function.``  
`*   **Syntax**:`  
    ```` ``` ````  
    `// lib/data.ts`  
    `'use cache'; // Caches ALL exports in this file automatically`  
    `import { cacheLife } from 'next/cache';`

    `export async function getProduct(id: string) {`  
      `// Use 'cacheLife' to define durability profiles`  
      `cacheLife('hours');`  
      `return db.product.find(id);`  
    `}`  
    ```` ``` ````  
``*   **Variation: `'use cache: remote'` / `'use cache: private'`**: Use these for dynamic data that needs specialized caching (e.g., user-specific data that shouldn't be shared).``

``### Concept: Form State Hooks (`useActionState`)``  
``*   **Why**: React introduces native hooks to handle form submissions, pending states, and optimistic updates, replacing the need for third-party libraries like `swr` or `react-query` for simple mutations.``  
``*   **Note**: This was formerly known as `useFormState` in earlier Canary versions. **Use `useActionState`**.``  
`*   **Usage**:`  
    ```` ``` ````  
    `'use client';`  
    `import { useActionState } from 'react';`  
    `import { createPost } from './actions'; // Server Action`

    `const initialState = { message: '', errors: {} };`

    `export default function Form() {`  
      `// state: current return value of the action`  
      `// formAction: function to attach to <form>`  
      `// isPending: boolean loading state`  
      `const [state, formAction, isPending] = useActionState(createPost, initialState);`

      `return (`  
        `<form action={formAction}>`  
          `<input name="title" />`  
          `<button disabled={isPending}>Submit</button>`  
          `<p>{state.message}</p>`  
        `</form>`  
      `);`  
    `}`  
    ```` ``` ````

``### Concept: Optimistic UI (`useOptimistic`)``  
`*   **Why**: To show the user the "expected" result immediately while the server action is still processing.`  
`*   **Usage**:`  
    ```` ``` ````  
    `'use client';`  
    `import { useOptimistic } from 'react';`

    `export default function MessageList({ messages }) {`  
      `const [optimisticMessages, addOptimisticMessage] = useOptimistic(`  
        `messages,`  
        `(state, newMessage) => [...state, newMessage]`  
      `);`

      `return (`  
        `// Render optimisticMessages instead of raw messages`  
        `// ...`  
      `);`  
    `}`  
    ```` ``` ````

`# Rule_Components_and_Styling`

`## **Rule_Components_and_Styling.md**`

`# Rule: Components & Styling Standards (Modern Next.js)`

`> **Scope**: Component Architecture, Styling, Images, Fonts, Metadata`  
`> **Core Principle**: Server Components Default. Zero-Runtime CSS.`

`---`

`## 1. Stable Patterns (Long-term Stable)`  
`*AI knows these well. Enforce boundaries.*`

`### Constraints & Boundaries`  
`*   **Component Default**: Always assume a component is a **Server Component**.`  
``*   **`'use client'` Rule**: Add `'use client'` ONLY when:``  
    ``1.  Using React Hooks (`useState`, `useEffect`, etc.).``  
    ``2.  Using Event Listeners (`onClick`, `onChange`).``  
    ``3.  Using Browser APIs (`window`, `localStorage`).``  
``*   **Import Rule**: Server Components can import Client Components. Client Components can **NOT** import Server Components directly (they must be passed as `children` or props).``  
`*   **Styling**: Prefer **Tailwind CSS**. If not applicable, use **CSS Modules**. Avoid CSS-in-JS libraries (styled-components) that require runtime JavaScript, as they hinder Server Component performance.`

`---`

`## 2. Evolving Patterns (Changed Behaviors)`  
`*Concept logic has changed. Focus on the "Shift".*`

``### The Shift: Image Component (`next/image`)``  
`*   **The "Dao"**: Performance enforcement is stricter.`  
``*   **Constraint**: `width` and `height` are strictly required for remote images unless `fill={true}` is used.``  
``*   **Changes**: The `layout` prop (legacy) is removed. Use `style` or Tailwind classes along with `fill`.``

`#### Diff: Image Component`  
`| Feature | 🔴 OLD (Legacy) | 🟢 NEW (Modern Standard) |`  
`| :--- | :--- | :--- |`  
``| **Responsive** | `layout="responsive"` | `width={500} height={300} style={{ width: '100%', height: 'auto' }}` |``  
``| **Fill Container**| `layout="fill"` | `fill={true} style={{ objectFit: 'cover' }}` |``

``### The Shift: Font Optimization (`next/font`)``  
`*   **The "Dao"**: Zero layout shift. Fonts are downloaded at build time and self-hosted.`  
``*   **Constraint**: Do not use Google Fonts CDN links in `layout.tsx`. Use `next/font/google`.``  
`*   **Example**:`  
    ```` ``` ````  
    `import { Inter } from 'next/font/google';`  
    `const inter = Inter({ subsets: ['latin'] });`

    `export default function Layout({ children }) {`  
      `return <body className={inter.className}>{children}</body>;`  
    `}`  
    ```` ``` ````

`---`

`## 3. Novel Patterns (Brand New / Emerging)`  
`*New concepts. Explain Why & How.*`

``### Concept: Metadata API (Replacing `<Head>`)``  
``*   **Why**: `<Head>` was a client-side approach. The Metadata API works on the server, allowing streaming and better SEO extraction.``  
``*   **Syntax**: Export a static `metadata` object or dynamic `generateMetadata` function.``  
`*   **Example**:`  
    ```` ``` ````  
    `// Static`  
    `export const metadata = {`  
      `title: 'My Blog',`  
      `description: '...',`  
    `};`

    `// Dynamic (Remember: params are promises!)`  
    `export async function generateMetadata({ params }) {`  
      `const { slug } = await params; // Await is crucial here`  
      `const post = await getPost(slug);`  
      `return { title: post.title };`  
    `}`  
    ```` ``` ````

``### Concept: Third-Party Scripts Optimization (`@next/third-parties`)``  
`*   **Why**: Loading scripts like Google Analytics or YouTube embeds hurts performance heavily. This library offloads them.`  
``*   **How**: Use specialized components instead of `next/script`.``  
`*   **Usage**:`  
    ```` ``` ````  
    `import { GoogleAnalytics } from '@next/third-parties/google';`

    `export default function Layout({ children }) {`  
      `return (`  
        `<html>`  
          `<body>{children}</body>`  
          `<GoogleAnalytics gaId="G-XYZ..." />`  
        `</html>`  
      `);`  
    `}`  
    ```` ``` ````

