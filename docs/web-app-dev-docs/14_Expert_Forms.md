---

## **Expert Guidelines: Forms & Interaction**

**Role**: Interaction Designer & Security Specialist  
**Sources**: *Web Forms with React* (Client Logic) \+ *React 19 Docs* (Server Logic)  
**Mandate**: Ensure forms are robust, accessible, and secure. Validate on BOTH client and server.

---

## **1\. The "Hybrid" Strategy (Decision Tree)**

**Question**: "How complex is this form?"

## **🟢 Scenario A: Simple Mutation (Login, Newsletter, Delete)**

* **Tool**: **React 19 Native** (`useActionState`).  
* **Why**: Zero bundle size. Works without JS.  
* **Implementation**:  
  tsx

*`// app/login/page.tsx`*  
`'use client';`  
`import { useActionState } from 'react';`  
`import { loginAction } from './actions';`

`export default function LoginForm() {`  
  `const [state, formAction, isPending] = useActionState(loginAction, null);`  
    
  `return (`  
    `<form action={formAction}>`  
      `<input name="email" required />`  
      `<button disabled={isPending}>`  
        `{isPending ? 'Logging in...' : 'Login'}`  
      `</button>`  
      `{state?.error && <p className="text-red-500">{state.error}</p>}`  
    `</form>`  
  `);`  
`}`

* 

## **🟡 Scenario B: Complex / Dynamic (Multi-step, Dependent Fields)**

* **Tool**: **React Hook Form (RHF)** \+ **Zod**.  
* **Why**: Better UX for instant validation (onBlur) and watching field values.  
* **Implementation**:  
  tsx

*`// components/ComplexForm.tsx`*  
`'use client';`  
`import { useForm } from 'react-hook-form';`  
`import { zodResolver } from '@hookform/resolvers/zod';`  
`import { schema, type SchemaType } from './schema';`

`export function ComplexForm() {`  
  `const { register, handleSubmit, formState: { errors } } = useForm<SchemaType>({`  
    `resolver: zodResolver(schema),`  
    `mode: 'onBlur' // Validation strategy`  
  `});`

  `// Still call Server Action in background`  
  `const onSubmit = async (data) => {`  
    `await serverAction(data);`   
  `};`

  `return (`  
    `<form onSubmit={handleSubmit(onSubmit)}>`  
      `<input {...register('age', { valueAsNumber: true })} />`  
      `{errors.age && <span>{errors.age.message}</span>}`  
    `</form>`  
  `);`  
`}`

* 

---

## **2\. The Golden Rule: Zod Everywhere**

**Rule**: Never write validation logic twice. Define **ONE** Zod schema and share it.

* **File**: `features/[feature]/schema.ts`  
* **Shared Usage**:  
  1. **Client**: Used by React Hook Form (`zodResolver`).  
  2. **Server**: Used by Server Action (`schema.parse(data)`).

ts  
*`// schema.ts`*  
`import { z } from 'zod';`

`export const signupSchema = z.object({`  
  `email: z.string().email("Invalid email address"),`  
  `password: z.string().min(8, "Password too short"),`  
`});`

---

## **3\. Server Action Validation Pattern**

**Rule**: Never trust the client. Always re-validate on the server.

ts  
*`// actions.ts`*  
`'use server';`  
`import { signupSchema } from './schema';`

`export async function signup(prevState: any, formData: FormData) {`  
  `// 1. Convert FormData to Object`  
  `const rawData = Object.fromEntries(formData);`  
    
  `// 2. Validate`  
  `const result = signupSchema.safeParse(rawData);`  
    
  `if (!result.success) {`  
    `return { error: result.error.flatten().fieldErrors };`  
  `}`

  `// 3. Mutate`  
  `await db.user.create({ data: result.data });`  
`}`

---

## **4\. Accessibility (A11y) Mandates**

**Rule**: A form is useless if screen readers can't read it.

1. **Labels**: Every input MUST have a `<label htmlFor="id">` or `aria-label`.  
2. **Errors**: Error messages MUST be linked via `aria-describedby`.  
   tsx

`<input`   
  `id="email"`   
  `aria-invalid={!!errors.email}`   
  `aria-describedby="email-error"`   
`/>`  
`{errors.email && (`  
  `<p id="email-error" role="alert">{errors.email.message}</p>`  
`)}`

3.   
4. **Focus**: React Hook Form handles focus management automatically (focuses first error). Do not break this.

---

## **5\. AI Implementation Checklist**

When generating a form:

1. **Ask**: "Is this form complex?" \-\> Choose RHF or Native.  
2. **Create Schema**: "Where is the Zod schema?" \-\> Create `schema.ts`.  
3. **Connect A11y**: "Are errors linked?" \-\> Add `aria-describedby`.  
4. **Colocate**: Put `actions.ts`, `schema.ts`, and `Form.tsx` in the same feature folder.

---

