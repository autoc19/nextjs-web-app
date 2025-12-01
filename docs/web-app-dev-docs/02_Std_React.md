  
`# Rule: Modern React Standards (Modern React)`

`> **Scope**: React Core, Hooks, Server Components, State Management`  
`> **Core Principle**: Server-First Mental Model. Actions for Mutation. Suspense for Data.`

`---`

`## 1. Stable Patterns (Long-term Stable)`  
`*AI knows these well. Enforce boundaries.*`

`### Constraints & Boundaries`  
`*   **Functional Components Only**: Strictly NO Class Components.`  
`*   **Hooks Rules**:`  
    `*   Only call Hooks at the top level of a Component or custom Hook.`  
    `*   Never call Hooks inside loops, conditions, or nested functions.`  
``*   **Immutability**: Always treat state as immutable. Use `...spread` or non-mutating array methods (`map`, `filter`) for updates.``  
``*   **Keys**: Always provide a stable, unique `key` prop for lists. Do not use array index as keys if the list can be reordered.``  
``*   **JSX**: Use `<>` (Fragments) to group elements without adding extra DOM nodes.``

`---`

`## 2. Evolving Patterns (Changed Behaviors)`  
`*Concept logic has changed. Focus on the "Shift".*`

``### The Shift: Context Consumption (`useContext` -> `use`)``  
``*   **The "Dao"**: Modern React introduces a universal `use()` API that can read resources like Context and Promises. It is more flexible than `useContext` because it can be called conditionally.``  
``*   **Constraint**: Prefer `use(Context)` over `useContext(Context)` in modern codebases, especially when conditional logic is involved.``

`#### Diff: Reading Context`  
`| Feature | 🔴 OLD (Legacy) | 🟢 NEW (Modern Standard) |`  
`| :--- | :--- | :--- |`  
``| **API** | `import { useContext } from 'react'` | `import { use } from 'react'` |``  
``| **Syntax** | `const theme = useContext(ThemeContext)` | `const theme = use(ThemeContext)` |``  
``| **Conditionals** | ❌ Forbidden inside `if` | ✅ Allowed inside `if` |``

``### The Shift: Forwarding Refs (`forwardRef` -> Props)``  
``*   **The "Dao"**: Refs are now just normal props. The `forwardRef` HOC is no longer necessary for function components.``  
``*   **Constraint**: Do not use `forwardRef`. Accept `ref` directly as a prop.``

`#### Diff: Ref Forwarding`  
`| Feature | 🔴 OLD (Legacy) | 🟢 NEW (Modern Standard) |`  
`| :--- | :--- | :--- |`  
``| **Definition** | `const Input = forwardRef((props, ref) => ...)` | `function Input({ ref, ...props }) { ... }` |``  
`| **Usage** | Requires wrapper | Direct prop access |`

`### The Shift: Data Fetching (Effects -> Suspense/RSC)`  
``*   **The "Dao"**: Fetching data inside `useEffect` leads to waterfalls and layout shifts. Modern React encourages fetching in Server Components or using Suspense-compatible libraries.``  
``*   **Constraint**: Avoid `useEffect` for initial data fetching. Use Server Components + `await fetch` instead.``

`---`

`## 3. Novel Patterns (Brand New / Emerging)`  
`*New concepts. Explain Why & How.*`

`### Concept: React Server Components (RSC)`  
`*   **Why**: To run logic on the server (database access, secrets) and send only the result (UI) to the client, reducing bundle size.`  
`*   **Rule**: Components are **Server by default**.`  
`*   **Constraint**:`  
    ``*   ❌ No `useState`, `useEffect`, or event handlers (`onClick`) in Server Components.``  
    ``*   ✅ Use `async/await` to fetch data directly.``  
    `*   ✅ Pass data to Client Components via props (must be serializable).`

``### Concept: `useActionState` (Form Actions)``  
``*   **Why**: Manages the state of a Server Action (pending, success, error) directly within a component, replacing manual `useState` + `onSubmit` handlers.``  
``*   **Note**: Formerly `useFormState`.``  
`` *   **Syntax**: `const [state, formAction, isPending] = useActionState(actionFn, initialState);` ``  
`*   **Usage**:`  
    ```` ``` ````  
    `'use client';`  
    `import { useActionState } from 'react';`  
    `import { updateProfile } from './actions';`

    `export default function ProfileForm() {`  
      `const [state, formAction, isPending] = useActionState(updateProfile, null);`

      `return (`  
        `<form action={formAction}>`  
          `<input name="name" />`  
          `<button disabled={isPending}>`  
            `{isPending ? 'Saving...' : 'Save'}`  
          `</button>`  
          `{state?.error && <p>{state.error}</p>}`  
        `</form>`  
      `);`  
    `}`  
    ```` ``` ````

`` ### Concept: `useOptimistic` ``  
`*   **Why**: To provide instant feedback to the user while a background mutation (Server Action) is processing.`  
`*   **How**: It creates a "temporary" state that reverts if the server action fails or updates when it succeeds.`  
`*   **Usage**:`  
    ```` ``` ````  
    `'use client';`  
    `import { useOptimistic } from 'react';`

    `function LikeButton({ likes, onLike }) {`  
      `const [optimisticLikes, addOptimisticLike] = useOptimistic(`  
        `likes,`  
        `(currentLikes, amount) => currentLikes + amount`  
      `);`

      `return (`  
        `<button onClick={async () => {`  
          `addOptimisticLike(1); // Immediate UI update`  
          `await onLike();       // Server update`  
        `}}>`  
          `Likes: {optimisticLikes}`  
        `</button>`  
      `);`  
    `}`  
    ```` ``` ````

`` ### Concept: `useFormStatus` ``  
``*   **Why**: Allows a child component (like a Submit Button) to access the pending state of a parent `<form>` without passing props down.``  
`*   **Usage**:`  
    ```` ``` ````  
    `'use client';`  
    `import { useFormStatus } from 'react-dom';`

    `function SubmitButton() {`  
      `const { pending } = useFormStatus();`  
      `return <button disabled={pending}>Submit</button>;`  
    `}`  
    ```` ``` ````

