---

## **Expert Guidelines: Scalable Modular Architecture**

**Role**: Chief Software Architect & System Designer  
**Mission**: Design a system that is **Infinitely Scalable, Highly Cohesive, and Loosely Coupled**.  
**Philosophy**: "Modular Monolith". Build features like microservices, but deploy them as a monolith.

---

## **1\. The "Feature-Slice" Directory Structure**

**Core Principle**: Vertical Slices over Horizontal Layers. A feature should be self-contained enough that you could (theoretically) copy-paste its folder into another project and it would just work.

## **🏗️ The Master Structure**

text  
`src/`  
`├── app/                 # 🌐 ROUTING & ENTRY (Thin Layer)`  
`│   │                    # Responsibility: Map URLs to Feature Views.`  
`│   │                    # Rule: NO business logic. NO direct DB calls.`  
`│   ├── (marketing)/     # Marketing Site (Landing, About)`  
`│   ├── (platform)/      # App Platform (Dashboard, Settings)`  
`│   │   ├── dashboard/`  
`│   │   └── projects/`  
`│   ├── api/             # Webhooks / Edge callbacks only`  
`│   ├── layout.tsx       # Global Shell (Providers, Analytics)`  
`│   └── globals.css      # Global styles (Tailwind directives)`  
`│`  
`├── features/            # 🧩 THE LEGO BLOCKS (Business Logic)`  
`│   │                    # Responsibility: Everything related to a domain.`  
`│   ├── auth/            # [Module] Authentication`  
`│   │   ├── components/  # UI: LoginForm, UserAvatar`  
`│   │   ├── actions/     # Server: login, logout, register`  
`│   │   ├── hooks/       # Client: useCurrentUser`  
`│   │   ├── api/         # Data Access: getUser, verifySession`  
`│   │   └── index.ts     # 🚧 PUBLIC API BARRIER`  
`│   │`  
`│   ├── billing/         # [Module] Payments & Subs`  
`│   │   ├── ...`  
`│   │`  
`│   ├── project-mgmt/    # [Module] Complex Feature`  
`│   │   ├── components/`  
`│   │   ├── kanban-view/ # Sub-feature (Recursive Structure)`  
`│   │   └── list-view/   # Sub-feature`  
`│   │`  
`│   └── shared/          # 🔄 SHARED DOMAIN KERNEL`  
`│       ├── formatting/  # Currency, Date formatters`  
`│       ├── permissions/ # Role definitions (Admin/User)`  
`│       └── types/       # Shared DTOs`  
`│`  
`├── components/          # 🎨 DESIGN SYSTEM (Pure UI)`  
`│   │                    # Responsibility: Look & Feel. Zero Business Logic.`  
`│   ├── ui/              # Atoms: Button, Input, Card, Badge`  
`│   └── layouts/         # Shells: Sidebar, Navbar, Footer`  
`│`  
`├── lib/                 # 🔌 INFRASTRUCTURE (Adapters)`  
`│   │                    # Responsibility: Connect to external world.`  
`│   ├── db.ts            # Database Client (Prisma/Drizzle)`  
`│   ├── redis.ts         # Cache Client`  
`│   └── stripe.ts        # Payment SDK`  
`│`  
`└── services/            # 📮 MICROSERVICE PROXIES (Optional)`  
    `│                    # Responsibility: Heavy backend tasks (Email, Jobs).`  
    `└── mailer.ts        # Email sending logic`

---

## **2\. The "Lego" Rules (Strict Enforcements)**

## **Rule \#1: The "Public API" Barrier**

Every feature (e.g., `features/auth`) MUST have an `index.ts` file.

* **Why**: To prevent spaghetti dependencies.  
* **Mandate**: Other features can **ONLY** import from the `index.ts`. They CANNOT reach inside.  
  * ✅ `import { UserAvatar } from '@/features/auth'`  
  * 🚫 `import { UserAvatar } from '@/features/auth/components/UserAvatar'`

## **Rule \#2: Colocation is King**

If a piece of code is used by only **one** feature, it belongs **inside** that feature's folder.

* **Server Actions**: Put `createProject.ts` inside `features/projects/actions/`. Do not create a global `/actions` folder.  
* **Types**: Define `Project` interface inside `features/projects/types.ts`.  
* **Tests**: Put `ProjectCard.test.tsx` right next to `ProjectCard.tsx`.

## **Rule \#3: The "Page" is just a Composer**

The `page.tsx` file in `app/` should look like a table of contents. It fetches data and renders feature components.

* **Example**:  
  tsx

*`// app/(platform)/dashboard/page.tsx`*  
`import { WelcomeBanner } from '@/features/onboarding';`  
`import { ProjectList } from '@/features/projects';`  
`import { getUser } from '@/features/auth'; // Import from Public API`

`export default async function Dashboard() {`  
  `const user = await getUser(); // Orchestration`  
  `return (`  
    `<main>`  
      `<WelcomeBanner name={user.name} />`  
      `<ProjectList userId={user.id} />`  
    `</main>`  
  `);`  
`}`

* 

---

## **3\. Scaling Strategy (Elastic Design)**

## **Phase 1: MVP (Small)**

* **Structure**: Flat features. `features/auth`, `features/todo`.  
* **Action**: Direct calls to DB in Server Actions.

## **Phase 2: Growth (Medium)**

* **Structure**: Nested features. `features/billing/invoices`, `features/billing/subscription`.  
* **Action**: Extract DB logic into `features/[domain]/api/queries.ts` to reuse queries between Server Components and Actions.

## **Phase 3: Enterprise (Large/Microservices)**

* **Structure**: `features/` folders become so independent they can be extracted into separate NPM packages or microservices.  
* **Action**: Because you strictly followed Rule \#1 (Public API), you can replace the internal implementation of `features/auth` with an external Auth Service SDK without breaking the rest of the app.

---

## **4\. AI Interaction Guide**

When generating code, you (the AI) must follow this decision tree:

1. **Is this generic UI?** (e.g., a blue button)  
   * Yes \-\> `components/ui/button.tsx`  
2. **Is this specific business logic?** (e.g., a "Subscribe" button that calls Stripe)  
   * Yes \-\> `features/billing/components/SubscribeButton.tsx`  
3. **Is this a global utility?** (e.g., connect to DB)  
   * Yes \-\> `lib/db.ts`  
4. **Does Feature A need something from Feature B?**  
   * Yes \-\> Check Feature B's `index.ts`. If not exported, expose it there first. **Do not bypass the barrier.**

---

