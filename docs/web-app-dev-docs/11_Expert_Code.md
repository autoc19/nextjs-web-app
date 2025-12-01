---

## **Expert Guidelines: Code Quality & Component Design**

**Role**: Tech Lead & Code Reviewer  
**Sources**: *React Anti-Patterns* (Juntao Qiu) \+ *Modern React Standards*  
**Mandate**: Enforce strict separation of concerns, prevent "prop drilling", and eliminate huge "God Components". Code must be readable, testable, and performant.

---

## **1\. The First Rule: Component Responsibility (SRP)**

**Rule**: A component should do **ONE** thing. If it does data fetching, data transformation, AND rendering, it is a "God Component" and must be refactored.

## **🚫 Anti-Pattern: The "God" Component**

tsx  
*`// ❌ BAD: Everything mixed together`*  
`function UserProfile({ id }) {`  
  `const [user, setUser] = useState(null);`  
  `// 1. Fetching`  
  `useEffect(() => {`  
    ``fetch(`/api/users/${id}`).then(res => res.json()).then(setUser);``  
  `}, [id]);`

  `// 2. Transformation`  
  ``const fullName = user ? `${user.firstName} ${user.lastName}` : '';``

  `// 3. Rendering`  
  `return <div>{fullName}</div>;`  
`}`

## **✅ Modern Standard (Layered Approach)**

Split responsibilities into **Data Layer** (Server Component) and **View Layer** (Client/Shared Component).

tsx  
*`// ✅ GOOD: Separated concerns`*

*`// 1. Data Layer (Server Component) -> app/user/[id]/page.tsx`*  
`export default async function UserProfilePage({ params }) {`  
  `const { id } = await params;`  
  `const user = await db.user.findUnique({ where: { id } }); // Direct DB access`  
  `return <UserProfileView user={user} />;`  
`}`

*`// 2. View Layer (Pure UI) -> components/UserProfileView.tsx`*  
`export function UserProfileView({ user }) {`  
  `// Transformation happens here or via a utility`  
  `const fullName = formatName(user);`   
  `return <div>{fullName}</div>;`  
`}`

---

## **2\. Solving "Prop Drilling" with Composition**

**Rule**: Never pass a prop through a component that doesn't use it. Use **Component Composition** (`children` or Slots) instead of Context for layout issues.

## **🚫 Anti-Pattern: Drilling**

Passing `onSearch` from `Layout` \-\> `Header` \-\> `SearchBar` \-\> `SearchInput`.

## **✅ Modern Standard: Composition**

Lift the state up, but push the component down.

tsx  
*`// ✅ GOOD: Passing the component itself, not the data`*  
`function Layout({ searchSlot, contentSlot }) {`  
  `return (`  
    `<div>`  
      `<header>{searchSlot}</header>`  
      `<main>{contentSlot}</main>`  
    `</div>`  
  `);`  
`}`

*`// Usage (Server or Parent Component)`*  
`<Layout`   
  `searchSlot={<SearchBar onSearch={handleSearch} />}`   
  `contentSlot={<Feed />}`   
`/>`

---

## **3\. Custom Hooks vs. Logic in View**

**Rule**: If a `useEffect` or `useState` logic is complex (\> 5 lines), extract it into a Custom Hook. Keep the View (JSX) clean.

## **🚫 Anti-Pattern: Logic in View**

tsx  
*`// ❌ BAD: Visual noise`*  
`function Toggle() {`  
  `const [on, setOn] = useState(false);`  
  `const toggle = () => setOn(!on);`  
  `// ... more complex logic ...`  
  `return <button onClick={toggle}>{on ? 'ON' : 'OFF'}</button>;`  
`}`

## **✅ Modern Standard: Custom Hooks**

tsx  
*`// ✅ GOOD: Encapsulation`*  
`function useToggle(initial = false) {`  
  `const [on, setOn] = useState(initial);`  
  `const toggle = () => setOn(prev => !prev);`  
  `return [on, toggle];`  
`}`

`function Toggle() {`  
  `const [on, toggle] = useToggle(); // Clean`  
  `return <button onClick={toggle}>{on ? 'ON' : 'OFF'}</button>;`  
`}`

---

## **4\. Render Props vs. Server Components**

**Note**: Render Props (`<List renderItem={...} />`) were popular, but in modern Next.js, **passing Server Components as children** is often better for performance.

* **Legacy**: Use Render Props for client-side list virtualization or highly dynamic UI.  
* **Modern**: Use `children` prop to inject Server Content into Client Wrappers.

tsx  
*`// Client Wrapper (Collapsible)`*  
`'use client';`  
`export function Collapsible({ children }) {`  
  `const [isOpen, setIsOpen] = useState(false);`  
  `return (`  
    `<div>`  
      `<button onClick={() => setIsOpen(!isOpen)}>Toggle</button>`  
      `{isOpen && children}`   
    `</div>`  
  `);`  
`}`

*`// Usage (Server Component)`*  
`<Collapsible>`  
  `{/* This Server Component is only rendered if open, but fetched on server */}`  
  `<HeavyServerDataComponent />`   
`</Collapsible>`

---

## **5\. Conditional Rendering Standards**

**Rule**: Avoid nested ternaries. They are unreadable.

## **🚫 Anti-Pattern**

tsx  
`{isLoading ? <Loading /> : error ? <Error /> : data ? <Data /> : null}`

## **✅ Modern Standard**

Use **Guard Clauses** or distinct return statements.

tsx  
`if (isLoading) return <Loading />;`  
`if (error) return <Error />;`  
`if (!data) return null;`

`return <Data />;`

*For JSX embedded conditionals, use `&&` only for booleans. For conditional classes, use `clsx` or `cn` utility.*

---

## **6\. "Component-First" File Structure (Colocation)**

**Rule**: Do not separate `styles`, `tests`, and `components` into far-away folders. Keep them together.

* `UserProfile/`  
  * `UserProfile.tsx`  
  * `UserProfile.spec.tsx` (Tests)  
  * `UserProfile.module.css` (Styles if needed)  
  * `useUserProfile.ts` (Logic)

---

